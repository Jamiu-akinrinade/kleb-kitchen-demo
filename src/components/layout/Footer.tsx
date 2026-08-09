import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa";

import Container from "./Container";

const footerLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Menu", href: "#menu" },
  { name: "Location", href: "#location" },
  { name: "Contact", href: "#contact" },
];

function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-background)] py-12 sm:py-16">
      <Container>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a
              href="#home"
              className="font-heading text-2xl font-bold text-[var(--color-text)]"
            >
              KLEB'S KITCHEN
            </a>

            <p className="mt-4 max-w-sm text-sm leading-6 text-[var(--color-text-secondary)]">
              Authentic Nigerian cuisine crafted with fresh ingredients,
              passion, and love. Good food, memorable moments.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.facebook.com/klebskitchen/"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                <FaFacebookF size={16} />
              </a>

              <a
                href="https://www.instagram.com/klebskitchen_restaurantinbenin/" target="_blank" rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                <FaInstagram size={16} />
              </a>

              <a
                href="https://twitter.com/klebskitchen"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                <FaTwitter size={16} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-heading text-lg font-semibold text-[var(--color-text)]">
              Quick Links
            </h3>

            <ul className="mt-4 space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-primary)]"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="font-heading text-lg font-semibold text-[var(--color-text)]">
              Opening Hours
            </h3>

            <div className="mt-4 space-y-2 text-sm text-[var(--color-text-secondary)]">
              <p>Monday – Sunday</p>
              <p>10:00 AM – 10:00 PM</p>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-lg font-semibold text-[var(--color-text)]">
              Contact
            </h3>

            <div className="mt-4 space-y-3 text-sm text-[var(--color-text-secondary)]">
              <p>JB Junction, Ekosodin </p>
              <p>Benin City, Nigeria</p>
              <a
                href="tel:+2349034347347"
                className="block transition-colors hover:text-[var(--color-primary)]"
              >
                +234 903 434 7347
              </a>
              <a
                href="mailto:hello@klebskitchen.com"
                className="block break-words transition-colors hover:text-[var(--color-primary)]"
              >
                hello@klebskitchen.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 border-t border-[var(--color-border)] pt-6 text-center">
          <p className="text-sm text-[var(--color-text-secondary)]">
            © {new Date().getFullYear()} KLEB'S KITCHEN. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;