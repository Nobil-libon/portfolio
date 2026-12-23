import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="wrap">
      <span>© 2026 Nobil S.</span>
      <a href="#home" className="text-link">Back to top <ArrowUp size={16} /></a>
    </footer>
  );
}
