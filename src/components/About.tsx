import { motion } from "framer-motion";

function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center px-6 md:px-10 py-20"
    >
      <div className="max-w-6xl w-full">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-white"
        >
          About <span className="text-cyan-400">Me</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="bg-[#111827] rounded-3xl p-8 md:p-10 border border-cyan-500/20 shadow-lg shadow-cyan-500/5"
        >

          <div className="text-gray-300 leading-9 text-lg space-y-6">

            <p>
              I am an{" "}
              <span className="text-cyan-400 font-medium">
                AI &amp; Intelligent Systems Engineer
              </span>{" "}
              specializing in{" "}
              <span className="text-cyan-400">Computer Vision</span>,{" "}
              <span className="text-cyan-400">AI Automation</span>,{" "}
              <span className="text-cyan-400">Local LLMs &amp; RAG</span>, and{" "}
              <span className="text-cyan-400">Autonomous Systems</span>. I hold
              a Bachelor&apos;s Degree in Artificial Intelligence from the
              Egyptian Russian University (ERU).
            </p>

            <p>
              Currently, I work at{" "}
              <span className="text-white font-medium">AGC Auto</span>, where I
              build <span className="text-cyan-400">n8n</span> automation
              workflows integrating REST APIs, Telegram bots, and Odoo ERP &amp;
              CRM, develop object detection, tracking, and OCR pipelines, deploy
              local LLMs with <span className="text-cyan-400">Ollama</span> and
              RAG systems, and manage IP surveillance,{" "}
              <span className="text-cyan-400">Issabel (Asterisk) PBX</span>, and{" "}
              <span className="text-cyan-400">Tailscale VPN</span>{" "}
              infrastructure.
            </p>

            <p>
              Previously, as a Computer Vision Engineer at{" "}
              <span className="text-white font-medium">Eagle Vision</span>, I
              built real-time video analytics on existing CCTV cameras using
              multi-threaded RTSP streams, FastAPI, and Docker — including a
              dining-room occupancy system using posture and behavior analysis
              with zero false alarms on test footage.
            </p>

            <p>
              I am also the Founder &amp; CEO of{" "}
              <span className="text-cyan-400 font-medium">
                NEURONIX Intelligence
              </span>
              , and have led multiple robotics and embedded AI projects,
              including an AI-powered Autonomous Wheelchair, a ROS 2 Autonomous
              Vehicle, and underwater ROVs for the MATE ROV competition.
            </p>

          </div>

        </motion.div>

      </div>
    </section>
  );
}

export default About;
