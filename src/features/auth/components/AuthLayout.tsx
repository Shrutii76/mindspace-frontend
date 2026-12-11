import type { ReactNode } from "react";
import { Network, Layers3, Zap } from "lucide-react";
import "../../../styles/auth.css";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main className="auth-page">
      <section className="auth-brand-panel">
        <a href="/" className="auth-logo">
          mindspace<span>.</span>
        </a>

        <div className="auth-brand-content">
          <span className="auth-eyebrow">VISUAL LEARNING PLATFORM</span>

          <h1>
            Connect ideas.
            <br />
            Understand deeper.
          </h1>

          <p>
            Turn complex topics into visual, connected knowledge with
            interactive mind maps.
          </p>

          <div className="auth-benefits">
            <div className="auth-benefit">
              <Network size={23} />
              <span>Visual Learning</span>
            </div>

            <div className="auth-benefit">
              <Layers3 size={23} />
              <span>Connected Concepts</span>
            </div>

            <div className="auth-benefit">
              <Zap size={23} />
              <span>Faster Understanding</span>
            </div>
          </div>
        </div>

        <div className="auth-decoration auth-decoration-top" />
        <div className="auth-decoration auth-decoration-bottom" />
      </section>

      <section className="auth-form-panel">
        <div className="auth-form-container">{children}</div>
      </section>
    </main>
  );
}
