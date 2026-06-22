import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-8xl text-deep">404</h1>
        <h2 className="mt-4 text-xl font-display text-foreground">Lost at sea</h2>
        <p className="mt-2 text-sm text-muted-foreground">This page seems to have drifted away with the tide.</p>
        <div className="mt-6">
          <Link to="/" className="btn-primary">Return Home</Link>
        </div>
      </div>
    </div>
  );
}
