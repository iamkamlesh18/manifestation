import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="not-found">
      <div className="eyebrow">A LITTLE DETOUR</div>
      <h1>That path isn’t<br /><em>here just yet.</em></h1>
      <p>Every journey has a turn or two. Let’s find our way back.</p>
      <Link className="button button-dark" to="/"><ArrowLeft size={16} /> Back to your space</Link>
    </div>
  );
}
