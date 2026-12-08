function createNoise(context) {
  const buffer = context.createBuffer(1, context.sampleRate * 2, context.sampleRate);
  const channel = buffer.getChannelData(0);
  let last = 0;
  for (let index = 0; index < channel.length; index += 1) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.025 * white) / 1.025;
    channel[index] = last * 3.5;
  }
  const source = context.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  return source;
}

function addTone(context, destination, frequency, { wave = "sine", gain = 0.04, detune = 0 } = {}) {
  const oscillator = context.createOscillator();
  const volume = context.createGain();
  oscillator.type = wave;
  oscillator.frequency.value = frequency;
  oscillator.detune.value = detune;
  volume.gain.value = gain;
  oscillator.connect(volume);
  volume.connect(destination);
  oscillator.start();
  return oscillator;
}

function addBirdCalls(context, destination) {
  const timers = [];
  let disposed = false;

  function chirp() {
    if (disposed) return;
    const start = context.currentTime;
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    const filter = context.createBiquadFilter();
    const frequency = 1500 + Math.random() * 1900;
    filter.type = "lowpass";
    filter.frequency.value = 4200;
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, start);
    oscillator.frequency.exponentialRampToValueAtTime(frequency * (1.25 + Math.random() * 0.5), start + 0.12);
    oscillator.frequency.exponentialRampToValueAtTime(frequency * 0.82, start + 0.28);
    envelope.gain.setValueAtTime(0.0001, start);
    envelope.gain.exponentialRampToValueAtTime(0.012, start + 0.035);
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + 0.31);
    oscillator.connect(filter);
    filter.connect(envelope);
    envelope.connect(destination);
    oscillator.start(start);
    oscillator.stop(start + 0.34);
  }

  function schedule() {
    chirp();
    timers.push(window.setTimeout(schedule, 1900 + Math.random() * 2800));
  }

  timers.push(window.setTimeout(schedule, 450));
  return () => {
    disposed = true;
    timers.forEach(window.clearTimeout);
  };
}

export async function createSoundscape(sceneId, initialVolume = 0.55) {
  const AudioContextClass = window.AudioContext ?? window.webkitAudioContext;
  if (!AudioContextClass) throw new Error("Audio playback is not supported by this browser.");

  const context = new AudioContextClass();
  const master = context.createGain();
  master.gain.value = 0;
  master.connect(context.destination);
  const oscillators = [];
  const sources = [];
  const timers = [];

  if (sceneId === "resonance") {
    [130.81, 196, 261.63, 329.63].forEach((frequency, index) => {
      oscillators.push(addTone(context, master, frequency, { gain: index === 0 ? 0.034 : 0.013, detune: index % 2 ? -3 : 3 }));
    });
    const lfo = context.createOscillator();
    const depth = context.createGain();
    lfo.frequency.value = 0.075;
    depth.gain.value = 0.009;
    lfo.connect(depth);
    depth.connect(master.gain);
    lfo.start();
    oscillators.push(lfo);
  } else {
    const noise = createNoise(context);
    const filter = context.createBiquadFilter();
    const volume = context.createGain();
    filter.type = "lowpass";
    filter.frequency.value = sceneId === "ocean" ? 560 : 1500;
    volume.gain.value = sceneId === "ocean" ? 0.21 : 0.085;
    noise.connect(filter);
    filter.connect(volume);
    volume.connect(master);
    noise.start();
    sources.push(noise);

    if (sceneId === "ocean") {
      const swell = context.createOscillator();
      const depth = context.createGain();
      swell.frequency.value = 0.09;
      depth.gain.value = 0.11;
      swell.connect(depth);
      depth.connect(volume.gain);
      swell.start();
      oscillators.push(swell);
    } else {
      const calls = addBirdCalls(context, master);
      timers.push(calls);
      oscillators.push(addTone(context, master, 174.61, { gain: 0.012, detune: 4 }));
    }
  }

  await context.resume();
  master.gain.setTargetAtTime(initialVolume, context.currentTime, 0.8);

  return {
    setVolume(value) {
      master.gain.setTargetAtTime(value, context.currentTime, 0.08);
    },
    async stop() {
      master.gain.setTargetAtTime(0, context.currentTime, 0.2);
      timers.forEach((cleanup) => cleanup());
      await new Promise((resolve) => window.setTimeout(resolve, 750));
      oscillators.forEach((oscillator) => {
        try { oscillator.stop(); } catch (error) {
          if (error.name !== "InvalidStateError") throw error;
        }
      });
      sources.forEach((source) => source.stop());
      await context.close();
    },
  };
}
