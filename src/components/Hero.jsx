import { Download, ArrowRight } from 'lucide-react';
import { GitHubIcon, XIcon, LinkedInIcon } from './SocialIcons';
import Terminal from './Terminal';

export default function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="hero__container container">
        <div className="hero__content">
          {/* Greeting */}
          <p className="hero__greeting">
            <span>Hi, I'm </span>
            <span className="hero__greeting-name">Priyanshu Suyal</span>
            <span className="hero__greeting-cursor" aria-hidden="true">_</span>
          </p>

          {/* Main title */}
          <h1 className="hero__title">
            <span className="hero__title-line">FULL STACK</span>{' '}
            <span className="hero__title-line hero__title-accent">DEVELOPER</span>
          </h1>

          <p className="hero__description">
            Building modern full-stack applications and backend systems, with a focus on practical AI integrations.
          </p>

          {/* CTA Buttons */}
          <div className="hero__buttons">
            <a href="#projects" className="btn btn--primary">
              <span>View Projects</span>
              <ArrowRight size={18} />
            </a>
            <a
              href="https://drive.google.com/drive/folders/1DP1ovY8CbLc8TlqwrJqB-wwx6JzftZz9"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline hero__resume-button"
            >
              <Download size={18} />
              <span>Download Resume</span>
            </a>
          </div>

          {/* Availability badge */}
          <div className="hero__availability">
            <span className="hero__avail-dot"></span>
            <span>Open to Software Development Opportunities</span>
          </div>

          {/* Social links */}
          <div className="hero__social">
            <span className="hero__social-title">Connect:</span>
            <div className="hero__social-links">
              <a
                href="https://www.linkedin.com/in/priyanshu-suyal-5732b224a/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="LinkedIn Profile"
              >
                <LinkedInIcon size={24} color="#0A66C2" />
              </a>
              <a
                href="https://github.com/Priyanshu12334"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon social-icon--monochrome"
                aria-label="GitHub Profile"
              >
                <GitHubIcon size={24} color="currentColor" />
              </a>
              <a
                href="https://x.com/PriyanshuSuyal8"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon social-icon--monochrome"
                aria-label="X (Twitter)"
              >
                <XIcon size={24} color="currentColor" />
              </a>
            </div>
          </div>
        </div>

        {/* Right column: Photo + Interactive Terminal */}
        <div className="hero__right">
          {/* Profile photo */}
          <div className="hero__image-wrapper">
            <div className="hero__image-container">
              <img
                src="/my-profile.webp"
                alt="Priyanshu Suyal"
                className="hero__img hero__img--dark"
                width={480}
                height={480}
                fetchPriority="high"
                loading="eager"
                decoding="async"
              />
              <img
                src="/profile-light.png"
                alt=""
                aria-hidden="true"
                className="hero__img hero__img--light"
                width={1254}
                height={1254}
                loading="eager"
                decoding="async"
              />
            </div>
          </div>

          {/* Interactive Terminal */}
          <Terminal />
        </div>
      </div>
    </section>
  );
}
