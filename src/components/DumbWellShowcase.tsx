import Link from "next/link";
import {
  Bell, BookOpen, Dumbbell, Ellipsis, FileText, LayoutDashboard,
  QrCode, Send, Settings, Sparkles, Upload, UserRound, Users,
} from "lucide-react";
import "./DumbWellShowcase.css";

const exampleDocuments = ["Membership Policy.pdf", "Gym Rules.pdf", "Trainer Guidelines.pdf"];

export default function DumbWellShowcase() {
  return (
    <figure className="dw-showcase">
      <div
        className="dw-scene"
        role="img"
        aria-label="Illustration of DumbWell’s Knowledge Base with sample gym documents and an AI Assistant question about membership freezes."
      >
        <div className="dw-workspace" aria-hidden="true">
          <div className="dw-toolbar">
            <span className="dw-logo"><Dumbbell /></span>
            DumbWell
            <Bell />
            <span className="dw-account"><UserRound /></span>
          </div>
          <div className="dw-rail">
            <LayoutDashboard />
            <Users />
            <QrCode />
            <span><BookOpen /></span>
            <Sparkles />
            <Settings />
          </div>
          <div className="dw-library">
            <div className="dw-heading">
              Knowledge Base
              <span><Upload /> Upload</span>
            </div>
            <div className="dw-documents">
              {exampleDocuments.map((name) => (
                <div key={name}>
                  <FileText />
                  {name}
                  <span>Active</span>
                  <Ellipsis />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="dw-assistant" aria-hidden="true">
          <div><Sparkles /> AI Assistant</div>
          <div className="dw-question">
            How do we handle member freeze requests?
            <span><Send /></span>
          </div>
        </div>
      </div>
      <figcaption className="dw-caption">
        <span>Featured project</span>
        <Link href="/projects/dumbwell">
          <strong>DumbWell</strong> Gym Management Platform
        </Link>
      </figcaption>
    </figure>
  );
}
