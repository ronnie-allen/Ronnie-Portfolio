import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import {
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaFacebook,
  FaWhatsapp,
  FaDiscord,
  FaTelegram,
  FaEnvelope,
  FaPhone,
  FaMedium,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { SiHuggingface } from "react-icons/si";
import CV from "../assets/Ronnie_A_Jeffrey_Jul_26.pdf";

interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

export const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>();

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          message: data.message,
        }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || "Failed to send message");
      }

      toast.success("Message sent successfully!");
      reset();
    } catch (error) {
      console.error("Contact error:", error);
      toast.error("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="w-full grid grid-cols-1 lg:grid-cols-12">
      {/* Left: Aurora Contact Info */}
      <div className="lg:col-span-5 aurora-sidebar p-6 sm:p-10 lg:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r hairline space-y-8">
        <div className="space-y-4">
          <span className="text-xs font-label text-ice/80">[Contact]</span>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ice">
            Let&apos;s Work Together
          </h2>
          <p className="text-sm text-ice/80 leading-relaxed">
            Open to AI engineering roles, full-stack builds, and technical collaborations.
          </p>

          <div className="space-y-2.5 pt-2">
            <a
              href="mailto:ronnieallen2005@gmail.com"
              className="flex items-center gap-3 text-sm text-ice hover:text-mint transition-colors"
            >
              <FaEnvelope className="shrink-0" />
              <span className="break-all">ronnieallen2005@gmail.com</span>
            </a>
            <a
              href="tel:+919952860468"
              className="flex items-center gap-3 text-sm text-ice hover:text-mint transition-colors"
            >
              <FaPhone className="shrink-0" />
              <span>+91 99528 60468</span>
            </a>
          </div>

          <div className="pt-3">
            <a
              href={CV}
              download
              className="inline-flex items-center px-5 py-2.5 rounded-full bg-obsidian/75 hover:bg-obsidian border hairline text-xs font-medium text-ice transition-colors"
            >
              Download Resume (PDF)
            </a>
          </div>
        </div>

        <div className="pt-6 border-t hairline">
          <div className="grid grid-cols-5 gap-2.5 text-lg text-ice/80">
            <SocialLink href="https://www.linkedin.com/in/ronnie-a-jeffrey/" icon={<FaLinkedin />} label="LinkedIn" />
            <SocialLink href="https://github.com/ronnie-allen" icon={<FaGithub />} label="GitHub" />
            <SocialLink href="https://x.com/Ronnie_Allen_J" icon={<FaXTwitter />} label="X" />
            <SocialLink href="https://huggingface.co/Ronnie-Allen" icon={<SiHuggingface />} label="HuggingFace" />
            <SocialLink href="https://medium.com/@ronnieallen2005" icon={<FaMedium />} label="Medium" />
            <SocialLink href="https://www.instagram.com/ronnie_allen_jeffrey?igsh=MWd1aHY3amk4YmxpMg==" icon={<FaInstagram />} label="Instagram" />
            <SocialLink href="https://facebook.com/ronnie-allen" icon={<FaFacebook />} label="Facebook" />
            <SocialLink href="https://wa.me/919952860468" icon={<FaWhatsapp />} label="WhatsApp" />
            <SocialLink href="https://discord.gg/ronnieallen6456" icon={<FaDiscord />} label="Discord" />
            <SocialLink href="https://t.me/jeffronall" icon={<FaTelegram />} label="Telegram" />
          </div>
        </div>
      </div>

      {/* Right: Message Form */}
      <div className="lg:col-span-7 bg-panel p-6 sm:p-10 lg:p-12">
        <h3 className="text-xl font-semibold text-ice mb-6">Send a Message</h3>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5 max-w-2xl">
          <div>
            <label className="block text-xs font-medium text-mist mb-2">Name</label>
            <input
              {...register("name", { required: "Name is required" })}
              placeholder="Your Name"
              className={`w-full bg-obsidian border p-3.5 rounded-lg text-sm text-ice placeholder-mist/50 focus:outline-none focus:ring-1 transition ${
                errors.name
                  ? "border-amber-400 focus:ring-amber-400"
                  : "hairline focus:ring-cobalt focus:border-cobalt"
              }`}
            />
            {errors.name && (
              <p className="text-amber-300 text-xs mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-mist mb-2">Email</label>
            <input
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Invalid email format",
                },
              })}
              placeholder="you@example.com"
              className={`w-full bg-obsidian border p-3.5 rounded-lg text-sm text-ice placeholder-mist/50 focus:outline-none focus:ring-1 transition ${
                errors.email
                  ? "border-amber-400 focus:ring-amber-400"
                  : "hairline focus:ring-cobalt focus:border-cobalt"
              }`}
            />
            {errors.email && (
              <p className="text-amber-300 text-xs mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-mist mb-2">Message</label>
            <textarea
              {...register("message", {
                required: "Message is required",
                minLength: { value: 10, message: "Message must be at least 10 characters" },
              })}
              placeholder="Tell me about your project or role..."
              className={`w-full bg-obsidian border p-3.5 rounded-lg h-32 text-sm text-ice placeholder-mist/50 focus:outline-none focus:ring-1 transition resize-none ${
                errors.message
                  ? "border-amber-400 focus:ring-amber-400"
                  : "hairline focus:ring-cobalt focus:border-cobalt"
              }`}
            />
            {errors.message && (
              <p className="text-amber-300 text-xs mt-1">{errors.message.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="self-start px-7 py-3 rounded-full bg-cobalt hover:bg-electric disabled:opacity-60 disabled:cursor-not-allowed transition text-sm font-medium text-ice"
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
};

const SocialLink = ({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="p-2.5 bg-obsidian/50 border hairline rounded-lg flex items-center justify-center hover:text-mint hover:border-white/25 transition-colors"
  >
    {icon}
  </a>
);
