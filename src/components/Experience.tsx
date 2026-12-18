import { motion } from "framer-motion";

const experiences = [
  {
    role: "AI and Intelligent Systems Engineer",
    company: "AGC Auto Company",
    type: "Full-time · On Site",
    period: "Nov 2026 – Present",
    points: [
      "Build automation workflows with n8n, integrating REST APIs, Telegram bots, social media platforms, and Odoo ERP & CRM.",
      "Develop computer vision solutions for object detection, tracking, and OCR, extracting text from images and delivering the data automatically to downstream systems.",
      "Deploy local LLMs with Ollama and build RAG systems for internal use.",
      "Administer the internal Issabel (Asterisk) PBX and call center, and maintain servers, switches, and secure remote access with Tailscale VPN.",
      "Manage end-to-end surveillance systems (installation, configuration, and troubleshooting of multi-brand IP cameras and NVRs) and perform hardware maintenance and fault diagnosis.",
    ],
  },
  {
    role: "Computer Vision Engineer",
    company: "Eagle Vision",
    type: "Full-time · Remote",
    period: "Jan 2026 – Oct 2026",
    points: [
      "Developed real-time computer vision solutions for live video analysis across restaurants, cafés, corporate sites, construction sites, and security applications on existing CCTV cameras.",
      "Built a dining-room occupancy system that detects free and occupied tables, counts guests per table, and tracks occupancy duration with zero false alarms on test footage.",
      "Used posture analysis (hip and knee angles), behavior-based staff/guest separation, and multi-frame temporal confirmation with an explainability overlay.",
      "Built FastAPI services with databases to store and analyze detection data; processed live camera streams with multi-threading and deployed with Docker.",
    ],
  },
];

function Experience() {
  return (
    <section
      id="experience"
      className="py-24 px-6 md:px-10 flex flex-col items-center justify-center"
    >
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold text-center mb-20 text-white"
      >
        Work <span className="text-cyan-400">Experience</span>
      </motion.h2>

      <div className="max-w-5xl w-full space-y-8 relative before:absolute before:inset-y-0 before:left-4 md:before:left-1/2 before:w-0.5 before:bg-cyan-500/20">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`relative flex flex-col md:flex-row ${
              index % 2 === 0 ? "md:flex-row-reverse" : ""
            } items-start md:items-center`}
          >
            {/* Timeline Dot */}
            <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.8)] border-2 border-[#0a0f1c] z-10 mt-6 md:mt-0" />

            {/* Card */}
            <div className="w-full md:w-[calc(50%-2rem)] pl-12 md:pl-0">
              <div className="bg-[#111827] border border-gray-700 hover:border-cyan-400 rounded-3xl p-7 shadow-lg transition-all duration-300">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                    {exp.period}
                  </span>
                  <span className="text-xs text-gray-400">{exp.type}</span>
                </div>

                <h3 className="text-xl font-bold text-white mb-1">
                  {exp.role}
                </h3>
                <p className="text-cyan-400 font-medium mb-5">{exp.company}</p>

                <ul className="space-y-3 text-gray-300 text-sm leading-6 list-disc pl-5">
                  {exp.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
