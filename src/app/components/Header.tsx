import logoImage from "figma:asset/5d4320e1f3f1990cf4c6bd9a757a7d4db3651039.webp";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const menuItems = [
    { label: "Início", href: "#início" },
    { label: "Sobre", href: "#sobre-artemus" },
    { label: "Contato", href: "#contato" },
  ];

  return (
    <header className="w-full" style={{ backgroundColor: "#002130" }}>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-20">
        <div className="flex items-center justify-between py-3 sm:py-4">
          {/* Logo */}
          <div className="flex items-center">
            <img src={logoImage} alt="Artemus Alachev" className="h-10 sm:h-12 lg:h-16" />
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Desktop Navigation - Centered */}
          <nav className="hidden lg:flex items-center flex-1 justify-center">
            <ul className="flex items-center" style={{ gap: "1.545rem" }}>
              {menuItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-white hover:opacity-80 transition-opacity whitespace-nowrap"
                    style={{ 
                      fontFamily: "var(--font-body)",
                      fontSize: "1.03rem",
                      fontWeight: 500,
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          
          {/* Spacer for balance (same width as logo) */}
          <div className="hidden lg:block w-[64px]"></div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden pb-4">
            <ul className="flex flex-col gap-4">
              {menuItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-white text-sm hover:opacity-80 transition-opacity block py-2"
                    style={{ fontFamily: "var(--font-body)" }}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}