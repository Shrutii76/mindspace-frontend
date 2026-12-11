import { useState } from "react";
import { ArrowRight, Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "../../contexts/ThemeContext";

const navLinks = [
  { label: "How it Works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "For Students", href: "#students" },
  { label: "For Teachers", href: "#teachers" },
  { label: "About", href: "#about" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const ThemeButton = () => (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      className="group flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[var(--text-secondary)] transition-all duration-200 hover:bg-[var(--surface-muted)] hover:text-[var(--primary)]"
    >
      {theme === "light" ? (
        <Moon
          size={19}
          strokeWidth={1.8}
          className="transition-transform duration-300 group-hover:-rotate-15"
        />
      ) : (
        <Sun
          size={19}
          strokeWidth={1.8}
          className="transition-transform duration-300 group-hover:rotate-45"
        />
      )}
    </button>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur-md">
      <nav className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-6 lg:px-12">
        {/* Logo */}
        <a
          href="/"
          className="shrink-0 text-[27px] font-extrabold tracking-[-1.5px] text-[var(--primary)]"
        >
          mindspace<span className="text-[#83A98A]">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 xl:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[14px] font-semibold text-[var(--text-secondary)] transition-colors hover:text-[var(--primary)]"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden shrink-0 items-center gap-6 lg:flex">
          <ThemeButton />

          <a
            href="/login"
            className="text-sm font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--primary)]"
          >
            Log in
          </a>

          <a
            href="/signup"
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-6 py-3 text-sm font-semibold !text-white transition-all hover:bg-[var(--primary-hover)]"
          >
            Get started
            <ArrowRight size={17} />
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeButton />

          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="rounded-lg p-2 text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-muted)]"
          >
            {mobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-[var(--border)] bg-[var(--background)] px-6 py-5 lg:hidden">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:text-[var(--primary)]"
              >
                {link.label}
              </a>
            ))}

            <div className="flex items-center gap-5 border-t border-[var(--border)] pt-5">
              <a
                href="/login"
                className="text-sm font-semibold text-[var(--text-primary)]"
              >
                Log in
              </a>

              <a
                href="/signup"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white"
              >
                Get started
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
