import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="not-found">
      <div className="eyebrow">A LITTLE DETOUR</div>
      <h1>Choose a path<br /><em>that’s ready for you.</em></h1>
      <p>Your next moment is waiting on the Today page.</p>
      <Link className="button button-dark" to="/"><ArrowLeft size={16} /> Back to your space</Link>
    </div>
  );
}
