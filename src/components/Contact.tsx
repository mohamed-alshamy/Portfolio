import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaFacebook,
  FaInstagram,
  FaTelegram,
  FaDiscord,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const contacts = [
  {
    name: "Email",
    href: "mailto:mohamed.elsayed.alshamy@gmail.com",
    icon: <FaEnvelope size={28} />,
  },
  {
    name: "Phone",
    href: "tel:+201001902838",
    icon: <FaPhoneAlt size={26} />,
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/201001902838",
    icon: <FaWhatsapp size={30} />,
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/mohamed-alshamy",
    icon: <FaLinkedin size={28} />,
  },
  {
    name: "GitHub",
    href: "https://github.com/Mohamed-Alshamy",
    icon: <FaGithub size={28} />,
  },
  {
    name: "Telegram",
    href: "https://t.me/mo7amed_alshamy",
    icon: <FaTelegram size={28} />,
  },
  {
    name: "X (Twitter)",
    href: "https://x.com/mo7amed_alshamy",
    icon: <FaXTwitter size={26} />,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/Mo7amed.Alshamy",
    icon: <FaFacebook size={28} />,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/mo7amed_alshamy",
    icon: <FaInstagram size={28} />,
  },
  {
    name: "Discord",
    href: "https://discord.com/channels/@mo7amed_alshamy",
    icon: <FaDiscord size={28} />,
  },
];

function Contact() {
  return (
    <section
      id="contact"
      className="py-24 px-6 md:px-10 flex flex-col items-center justify-center"
    >
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold text-center mb-6 text-white"
      >
        Get In <span className="text-cyan-400">Touch</span>
      </motion.h2>

      <p className="text-gray-400 text-center max-w-2xl mb-14 text-lg">
        Open to AI, Computer Vision, Automation, and Robotics collaborations,
        projects, and opportunities.
      </p>

      <div className="flex flex-wrap justify-center gap-5 max-w-4xl w-full">
        {contacts.map((item, index) => (
          <motion.a
            key={item.name}
            href={item.href}
            aria-label={item.name}
            title={item.name}
            target={item.href.startsWith("http") ? "_blank" : undefined}
            rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.04 }}
            whileHover={{ y: -6, scale: 1.1 }}
            className="w-16 h-16 flex items-center justify-center rounded-2xl bg-[#111827] border border-gray-700 text-cyan-400 hover:bg-cyan-500 hover:text-black hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/30 transition-all duration-300"
          >
            {item.icon}
          </motion.a>
        ))}
      </div>

      <footer className="mt-20 pt-8 border-t border-gray-800 w-full max-w-7xl text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Mohamed Elsayed Alshamy — NEURONIX Intelligence. All rights reserved.
      </footer>
    </section>
  );
}

export default Contact;
