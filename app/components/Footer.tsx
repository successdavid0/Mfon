import Link from "next/link";
import { FaXTwitter, FaTelegram, FaLinkedin, FaDiscord } from "react-icons/fa6";

const socials = [
  { icon: FaXTwitter, href: "https://x.com/mfonusoro", label: "X / Twitter" },
  { icon: FaTelegram, href: "https://t.me/mfonusoro", label: "Telegram" },
  { icon: FaLinkedin, href: "https://linkedin.com/in/mfonusoro", label: "LinkedIn" },
  { icon: FaDiscord, href: "https://discord.com/users/mfonusoro", label: "Discord" },
];

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/services", label: "Services" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2 mb-4">
              <span className="font-bold text-2xl">
                <span className="text-white">Mfon Usoro</span>
                <span className="text-[#0A84FF]">.</span>
              </span>
            </Link>
            <p className="text-[#888] text-sm leading-relaxed max-w-xs">
              Web3 Growth Contributor building communities, crafting content, and driving ecosystem growth.
            </p>
            {/* Socials */}
            <div className="flex items-center gap-3 mt-6">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center bg-white/5 hover:bg-[#0A84FF]/20 hover:text-[#0A84FF] text-[#888] transition-all duration-200 hover:scale-110"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-semibold text-[#555] uppercase tracking-widest mb-4">Navigation</h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#888] hover:text-[#0A84FF] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold text-[#555] uppercase tracking-widest mb-4">Get in touch</h3>
            <p className="text-sm text-[#888] mb-3">Open to new projects, roles, and collaborations.</p>
            <a
              href="mailto:successdavidpraise99@gmail.com"
              className="text-sm text-[#0A84FF] hover:text-white transition-colors duration-200 break-all"
            >
              successdavidpraise99@gmail.com
            </a>
            <div className="mt-6">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#0A84FF] text-white hover:bg-[#0066CC] transition-all duration-200"
              >
                Let&apos;s Work Together
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="neon-line mt-12 mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#555]">
          <p>© {new Date().getFullYear()} Mfon Usoro. All rights reserved.</p>
          <p>Built with passion · Web3 native</p>
        </div>
      </div>
    </footer>
  );
}
