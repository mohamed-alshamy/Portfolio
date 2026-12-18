import { motion } from "framer-motion";

const skills = [
  {
    title: "👁 Computer Vision & Video AI",
    items: [
      "YOLO (Ultralytics)",
      "OpenCV",
      "Object Detection",
      "Object Tracking",
      "OCR",
      "Pose Estimation",
      "Face Recognition",
      "Lane Detection",
      "Image Processing",
      "RTSP Streams",
      "GStreamer",
      "DeepStream",
    ],
  },
  {
    title: "🧠 AI, LLMs & Automation",
    items: [
      "PyTorch",
      "TensorFlow",
      "Keras",
      "CNNs",
      "LLMs",
      "RAG Systems",
      "Ollama",
      "AI Agents",
      "Prompt Engineering",
      "Model Quantization",
      "n8n",
      "REST APIs",
      "Telegram Bots",
      "Odoo ERP & CRM",
    ],
  },
  {
    title: "🤖 Robotics & Embedded AI",
    items: [
      "ROS 2",
      "ROS",
      "CARLA",
      "NVIDIA Jetson",
      "Raspberry Pi",
      "ESP32",
      "Arduino",
      "CUDA",
      "Autonomous Navigation",
      "Motion Planning",
      "Sensor Fusion",
      "LiDAR",
    ],
  },
  {
    title: "⚙️ Backend, Data & Cloud",
    items: [
      "FastAPI",
      "Docker",
      "Kafka",
      "Multi-threading",
      "Microservices",
      "SQL / NoSQL",
      "Supabase",
      "AWS",
      "Google Cloud",
      "Microsoft Azure",
    ],
  },
  {
    title: "🖧 Infrastructure & Networking",
    items: [
      "CCTV / NVR Systems",
      "Issabel (Asterisk) PBX",
      "Tailscale VPN",
      "Servers & Switches",
      "Hardware Maintenance",
      "Real-Time Deployment",
    ],
  },
  {
    title: "💻 Programming & Tools",
    items: [
      "Python",
      "C",
      "C++",
      "Java",
      "MATLAB",
      "OOP",
      "Git",
      "GitHub",
      "Linux",
      "Windows",
      "Jupyter",
      "Google Colab",
      "VS Code",
    ],
  },
  {
    title: "🤝 Soft Skills",
    fullWidth: true,
    items: [
      "Team Leadership",
      "Problem Solving",
      "Critical Thinking",
      "Public Speaking",
      "Time Management",
      "Self-Motivation",
    ],
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="min-h-screen px-6 md:px-8 py-24 flex flex-col justify-center"
    >
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold text-center mb-20 text-white"
      >
        My <span className="text-cyan-400">Skills</span>
      </motion.h2>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 max-w-7xl mx-auto w-full">

        {skills.map((skill, index) => (

          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: index * 0.08,
            }}
            whileHover={{
              scale: 1.02,
              y: -6,
            }}
            className={`bg-[#111827] border border-gray-700 rounded-3xl p-8 shadow-lg hover:border-cyan-400 transition-all duration-300 ${
              skill.fullWidth ? "md:col-span-2 xl:col-span-3" : ""
            }`}
          >

            <h3
              className={`text-2xl font-bold text-cyan-400 mb-6 ${
                skill.fullWidth ? "text-center" : ""
              }`}
            >
              {skill.title}
            </h3>

            <div
              className={`flex flex-wrap gap-3 ${
                skill.fullWidth ? "justify-center" : ""
              }`}
            >

              {skill.items.map((item) => (

                <span
                  key={item}
                  className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-gray-200 text-sm hover:bg-cyan-400 hover:text-black transition duration-300 cursor-default"
                >
                  {item}
                </span>

              ))}

            </div>

          </motion.div>

        ))}

      </div>
    </section>
  );
}

export default Skills;
