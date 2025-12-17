import { Waves } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          {/* Logo */}
          <div className="flex items-center gap-2 text-primary-foreground mb-4">
            <Waves className="h-6 w-6" />
            <span className="font-display text-xl font-semibold">
              Balatasan Beach Resort
            </span>
          </div>

          {/* Tagline */}
          <p className="text-primary-foreground/70 text-sm max-w-md mb-6">
            Your tropical escape in Bulalacao, Oriental Mindoro. Experience the
            beauty of floating cottages and crystal-clear waters.
          </p>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            {["Home", "About", "Cottages", "Rentals", "Contact"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-primary-foreground/60 hover:text-primary-foreground text-sm transition-colors"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Divider */}
          <div className="w-full max-w-xs h-px bg-primary-foreground/20 mb-6" />

          {/* Copyright */}
          <p className="text-primary-foreground/50 text-xs">
            © {currentYear} Balatasan Beach Resort. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;