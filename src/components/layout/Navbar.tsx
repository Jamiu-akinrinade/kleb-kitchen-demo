
import { useState } from "react";
import { HiOutlineBars3, HiOutlineXMark } from "react-icons/hi2";

import Container from "./Container";
import Button from "../ui/Button";
import ThemeToggle from "../ui/ThemeToggle";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Menu", href: "#menu" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
  { name: "Location", href: "#location" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
      <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-background)]/95 backdrop-blur-md">
      <Container>
        <nav className="flex items-center justify-between py-4">
          {/* Logo */}
          <a
            href="#home"
            onClick={closeMenu}
            className="font-heading text-xl font-bold text-[var(--color-text)]"
          >
         <span className="text-[var(--color-primary)] sm:40px">KLEB'S KITCHEN</span> 
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-primary)]"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 md:flex">
            <ThemeToggle />
            <Button>Order Now</Button>
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="rounded-lg p-2 text-[var(--color-text)]"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? (
                <HiOutlineXMark size={28} />
              ) : (
                <HiOutlineBars3 size={28} />
              )}
            </button>
          </div>
        </nav>
      </Container>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="border-t border-[var(--color-border)] bg-[var(--color-card)] md:hidden">
          <Container>
            <ul className="flex flex-col py-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    className="block rounded-lg px-4 py-3 text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface)] hover:text-[var(--color-primary)]"
                  >
                    {link.name}
                  </a>
                </li>
              ))}

              <li className="mt-4">
                <Button className="w-full">Order Now</Button>
              </li>
            </ul>
          </Container>
        </div>
      )}
    </header>
  );
}

export default Navbar;
