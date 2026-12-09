import Link from "next/link";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

export default function FooterSection() {
  return (
    <>
      <section className="cta-section">
        <div className="cta-content">
          <span>READY TO GET STARTED?</span>
          <h2>Make every message count.</h2>
          <p>
            Bring your SMS and email campaigns together with
            Blast Hub. Start managing your communication today.
          </p>

          <Link href="/register" className="cta-button">
            Create Your Account
            <ArrowForwardIcon />
          </Link>
        </div>
      </section>

      <footer className="landing-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <Link href="/" className="landing-brand">
              <span className="brand-icon">B</span>
              <span>Blast Hub</span>
            </Link>

            <p>
              One platform for managing your bulk SMS and
              email campaigns.
            </p>
          </div>

          <div className="footer-links">
            <h4>Explore</h4>
            <Link href="#features">Features</Link>
            <Link href="#how-it-works">How it works</Link>
            <Link href="#about">About us</Link>
          </div>

          <div className="footer-links">
            <h4>Account</h4>
            <Link href="/login">Login</Link>
            <Link href="/register">Get Started</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Blast Hub. All rights reserved.</p>
          <p>Built for smarter communication.</p>
        </div>
      </footer>
    </>
  );
}