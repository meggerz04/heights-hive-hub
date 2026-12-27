import { Heart } from "lucide-react";
import InstagramIcon from "@/components/InstagramIcon";
import { Link } from "@/lib/router-compat";
import logo from "@/assets/logo-transparent.png";
import hewsBadge from "@/assets/hews-badge.png";

const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground py-10">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12">
          <div>
            <img src={logo} alt="Shop The Heights" className="h-32 w-auto mb-4 brightness-0 invert" />
            <p className="font-body text-sm opacity-80 leading-relaxed">
              Supporting the local small businesses that make up the community fabric of Jersey City Heights.
            </p>
          </div>
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Explore</h4>
            <div className="flex flex-col gap-2">
              <Link to="/" className="font-body text-sm opacity-80 hover:opacity-100 transition-opacity">Home</Link>
              <Link to="/about" className="font-body text-sm opacity-80 hover:opacity-100 transition-opacity">About</Link>
              <Link to="/best-of-jc-heights-2026" className="font-body text-sm opacity-80 hover:opacity-100 transition-opacity">Best of The Heights 2026</Link>
            </div>
          </div>
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Solutions</h4>
            <div className="flex flex-col gap-2">
              <Link to="/vendorpath" className="font-body text-sm opacity-80 hover:opacity-100 transition-opacity">VendorPath</Link>
              <a
                href="https://getopenshop.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-sm opacity-80 hover:opacity-100 transition-opacity"
              >
                OpenShop
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Connect</h4>
            <a
              href="https://www.instagram.com/shoptheheightsjc"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-body text-sm opacity-80 hover:opacity-100 transition-opacity"
            >
              <InstagramIcon className="w-5 h-5" /> @shoptheheightsjc
            </a>
            <a
              href="https://www.hewsofjc.com"
              target="_blank"
              rel="noopener noreferrer"
              className="block mt-6 w-28 hover:opacity-90 transition-opacity"
              aria-label="Proud member of the Heights Entrepreneurial Women's Society"
            >
              <img src={hewsBadge} alt="Proud member of HEWS — Heights Entrepreneurial Women's Society" className="w-full h-auto" loading="lazy" />
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/20 text-center">
          <p className="font-body text-xs opacity-60 flex items-center justify-center gap-1">
            Made with <Heart className="w-3 h-3 text-primary" /> in Jersey City Heights
          </p>
          <p className="font-body text-xs opacity-60 mt-2">
            © 2026 Shop The Heights. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
