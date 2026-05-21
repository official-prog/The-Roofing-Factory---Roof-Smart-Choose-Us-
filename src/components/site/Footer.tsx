import { Facebook, Instagram, Phone, Mail } from "lucide-react";
import logo from "@/assets/logo.jpg";

export function Footer() {
  return (
    <footer className="border-t border-border py-16 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <img src={logo} alt="The Roofing Factory" className="h-16 w-auto object-contain mb-4" />
            <p className="text-sm text-muted-foreground max-w-xs">
              Roof Smart, Choose Us. Orlando's trusted roofing specialists for residential, commercial, and storm damage repair across Central Florida.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-[var(--pink)] mb-4">Quick Links</div>
            <div className="flex flex-col gap-3 text-sm text-muted-foreground">
              <a href="#services" className="hover:text-[var(--pink)] cubic-cinema transition-colors">Services</a>
              <a href="#portfolio" className="hover:text-[var(--pink)] cubic-cinema transition-colors">Portfolio</a>
              <a href="#story" className="hover:text-[var(--pink)] cubic-cinema transition-colors">About Us</a>
              <a href="#area" className="hover:text-[var(--pink)] cubic-cinema transition-colors">Service Area</a>
              <a href="#contact" className="hover:text-[var(--pink)] cubic-cinema transition-colors">Contact</a>
            </div>
          </div>

          {/* Contact & Social */}
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-[var(--pink)] mb-4">Contact Us</div>
            <div className="space-y-3 text-sm text-muted-foreground">
              <a href="tel:4079234523" className="flex items-center gap-3 hover:text-[var(--pink)] cubic-cinema transition-colors">
                <Phone className="w-4 h-4 text-[var(--pink)]" />
                407-923-4523
              </a>
              <a href="mailto:gggh1010@hotmail.com" className="flex items-center gap-3 hover:text-[var(--pink)] cubic-cinema transition-colors">
                <Mail className="w-4 h-4 text-[var(--pink)]" />
                gggh1010@hotmail.com
              </a>
              <div className="text-muted-foreground">Orlando, FL 32807</div>
            </div>

            <div className="mt-6 flex gap-4">
              <a
                href="https://www.facebook.com/GabrielGGH10/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-[var(--pink)] hover:text-[var(--pink)] cubic-cinema transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/theroofingfactoryfl/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-[var(--pink)] hover:text-[var(--pink)] cubic-cinema transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} The Roofing Factory. Licensed · Insured · Florida Building Code Certified.</div>
          <div className="italic text-[var(--pink)]">Roof Smart, Choose Us.</div>
        </div>
      </div>
    </footer>
  );
}
