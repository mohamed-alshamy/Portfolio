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
    value: "mohamed.elsayed.alshamy@gmail.com",
    href: "mailto:mohamed.elsayed.alshamy@gmail.com",
    icon: <FaEnvelope size={26} />,
  },
  {
    name: "Phone",
    value: "+20 100 190 2838",
    href: "tel:+201001902838",
    icon: <FaPhoneAlt size={24} />,
  },
  {
    name: "WhatsApp",
    value: "+20 100 190 2838",
    href: "https://wa.me/201001902838",
    icon: <FaWhatsapp size={28} />,
  },
  {
    name: "LinkedIn",
    value: "mohamed-alshamy",
    href: "https://linkedin.com/in/mohamed-alshamy",
    icon: <FaLinkedin size={26} />,
  },
  {
    name: "GitHub",
    value: "Mohamed-Alshamy",
    href: "https://github.com/Mohamed-Alshamy",
    icon: <FaGithub size={26} />,
  },
  {
    name: "Telegram",
    value: "@mo7amed_alshamy",
    href: "https://t.me/mo7amed_alshamy",
    icon: <FaTelegram size={26} />,
  },
  {
    name: "X (Twitter)",
    value: "@mo7amed_alshamy",
    href: "https://x.com/mo7amed_alshamy",
    icon: <FaXTwitter size={24} />,
  },
  {
    name: "Facebook",
    value: "Mo7amed.Alshamy",
    href: "https://www.facebook.com/Mo7amed.Alshamy",
    icon: <FaFacebook size={26} />,
  },
  {
    name: "Instagram",
    value: "@mo7amed_alshamy",
    href: "https://www.instagram.com/mo7amed_alshamy",
    icon: <FaInstagram size={26} />,
  },
  {
    name: "Discord",
    value: "@mo7amed_alshamy",
    href: "https://discord.com/channels/@mo7amed_alshamy",
    icon: <FaDiscord size={26} />,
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
        projects, and opportunities. Feel free to reach out directly.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5 max-w-7xl w-full">
        {contacts.map((item, index) => (
          <motion.a
            key={item.name}
            href={item.href}
            target={item.href.startsWith("http") ? "_blank" : undefined}
            rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            whileHover={{ y: -6, scale: 1.02 }}
            className="flex flex-col items-center text-center gap-3 p-6 bg-[#111827] border border-gray-700 rounded-2xl hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/10 transition-all duration-300 group"
          >
            <div className="text-cyan-400 group-hover:scale-110 transition-transform duration-300">
              {item.icon}
            </div>
            <h3 className="text-white font-semibold text-base">{item.name}</h3>
            <p className="text-gray-400 text-xs break-all">{item.value}</p>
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
