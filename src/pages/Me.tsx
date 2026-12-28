import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import {
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaFacebook,
  FaWhatsapp,
  FaDiscord,
  FaTelegram,
  FaEnvelope,
  FaPhoneAlt,
  FaMedium,
  FaDownload,
  FaExternalLinkAlt,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { SiHuggingface } from "react-icons/si";
import { Link } from "react-router-dom";

const ProfileImg = "/RA-Profile.png";

const PROFILE = {
  name: "Ronnie A Jeffrey",
  title: "AI Engineer & Full-Stack Developer",
  location: "Coimbatore, India",
  email: "ronnieallen2005@gmail.com",
  phone: "+919952860468",
  portfolio: "https://ronnieaj.dev",
} as const;

const SOCIALS = [
  { href: "https://www.linkedin.com/in/ronnie-a-jeffrey/", icon: FaLinkedin, label: "LinkedIn" },
  { href: "https://github.com/ronnie-allen", icon: FaGithub, label: "GitHub" },
  { href: "https://x.com/Ronnie_Allen_J", icon: FaXTwitter, label: "X" },
  { href: "https://huggingface.co/Ronnie-Allen", icon: SiHuggingface, label: "HuggingFace" },
  { href: "https://medium.com/@ronnieallen2005", icon: FaMedium, label: "Medium" },
  { href: "https://www.instagram.com/ronnie_allen_jeffrey?igsh=MWd1aHY3amk4YmxpMg==", icon: FaInstagram, label: "Instagram" },
  { href: "https://facebook.com/ronnie-allen", icon: FaFacebook, label: "Facebook" },
  { href: "https://wa.me/919952860468", icon: FaWhatsapp, label: "WhatsApp" },
  { href: "https://discord.gg/ronnieallen6456", icon: FaDiscord, label: "Discord" },
  { href: "https://t.me/jeffronall", icon: FaTelegram, label: "Telegram" },
];

function generateVCard(): string {
  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${PROFILE.name}`,
    `N:Jeffrey;Ronnie A;;;`,
    `TITLE:${PROFILE.title}`,
    `TEL;TYPE=CELL:${PROFILE.phone}`,
    `EMAIL:${PROFILE.email}`,
    `URL:${PROFILE.portfolio}`,
    `ADR;TYPE=WORK:;;Coimbatore;;;;India`,
    "END:VCARD",
  ].join("\r\n");
}

function downloadVCard() {
  const blob = new Blob([generateVCard()], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Ronnie_A_Jeffrey.vcf";
  a.click();
  URL.revokeObjectURL(url);
}

export const Me = () => {
  return (
    <div className="min-h-screen bg-obsidian deck-grid-bg text-ice flex flex-col items-center font-sans relative overflow-x-hidden">
      <Helmet>
        <title>Ronnie A Jeffrey | Contact Card</title>
        <meta
          name="description"
          content="Connect with Ronnie A Jeffrey — AI Engineer & Full-Stack Developer. Quick access to phone, email, WhatsApp, and social links."
        />
        <meta name="robots" content="noindex, nofollow" />
        <meta name="theme-color" content="#07090E" />
      </Helmet>

      <div className="w-full max-w-md mx-auto px-5 py-10 flex flex-col items-center gap-7">
        <div className="w-full flex justify-start">
          <Link to="/" className="text-xs text-mist hover:text-ice transition-colors">
            ← Portfolio
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="w-24 h-24 rounded-full overflow-hidden border border-white/20">
            <img src={ProfileImg} alt={PROFILE.name} className="w-full h-full object-cover" />
          </div>
          <div className="text-center">
            <h1 className="text-2xl font-semibold tracking-tight text-ice">{PROFILE.name}</h1>
            <p className="text-sm text-mist mt-1">{PROFILE.title}</p>
            <p className="text-xs text-mist/70 mt-0.5">{PROFILE.location}</p>
          </div>
        </motion.div>

        <div className="w-full grid grid-cols-2 gap-3">
          <a
            href={`tel:${PROFILE.phone}`}
            className="bg-panel border hairline hover:border-white/25 flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-medium text-ice transition"
          >
            <FaPhoneAlt className="text-mint text-xs" />
            <span>Call</span>
          </a>
          <a
            href="https://wa.me/919952860468?text=Hi%20Ronnie!"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-panel border hairline hover:border-white/25 flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-medium text-ice transition"
          >
            <FaWhatsapp className="text-mint" />
            <span>WhatsApp</span>
          </a>
          <a
            href={`mailto:${PROFILE.email}?subject=Nice%20to%20meet%20you!&body=Hi%20Ronnie,`}
            className="bg-panel border hairline hover:border-white/25 flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-medium text-ice transition"
          >
            <FaEnvelope className="text-electric" />
            <span>Email</span>
          </a>
          <button
            type="button"
            onClick={downloadVCard}
            className="bg-cobalt hover:bg-electric text-ice flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-medium transition cursor-pointer"
          >
            <FaDownload className="text-xs" />
            <span>Save Contact</span>
          </button>
        </div>

        <div className="w-full bg-panel border hairline rounded-2xl p-5">
          <h2 className="text-xs font-label text-mist text-center mb-4">[Socials]</h2>
          <div className="grid grid-cols-5 gap-2.5">
            {SOCIALS.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex items-center justify-center p-3 bg-obsidian border hairline rounded-lg text-mist hover:text-mint hover:border-white/25 transition"
              >
                <Icon className="text-base" />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center gap-3">
          <a
            href={PROFILE.portfolio}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white p-3 rounded-xl"
          >
            <QRCodeSVG
              value={PROFILE.portfolio}
              size={136}
              bgColor="#ffffff"
              fgColor="#07090E"
              level="M"
              includeMargin={false}
            />
          </a>
          <a
            href={PROFILE.portfolio}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-mist hover:text-ice transition"
          >
            {PROFILE.portfolio.replace("https://", "")}
            <FaExternalLinkAlt className="text-[10px]" />
          </a>
        </div>
      </div>
    </div>
  );
};
