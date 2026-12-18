import wheelchair from "../assets/projects/Autonomous Wheelchair.jpeg";
import vehicle from "../assets/projects/Autonomous Vehicle.jpg";
import rov from "../assets/projects/ROV IMAGE.jpg";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Autonomous Wheelchair",
    description:
      "AI-powered autonomous wheelchair featuring object detection, face recognition, drowsiness detection, obstacle avoidance, ESP32 motor control, and a real-time monitoring dashboard built with React and FastAPI.",
    image: wheelchair,
    tech: [
      "ROS2",
      "YOLO",
      "OpenCV",
      "ESP32",
      "Jetson Orin Nano",
      "FastAPI",
      "FaceNet",
      "Dlib",
      "Docker",
    ],
    github: "https://github.com/mohamed-alshamy/Autonomous-Wheelchair",
  },
  {
    title: "Autonomous Vehicle",
    description:
      "AI-powered autonomous vehicle developed using ROS 2, integrating the Nav2 navigation stack, ZED2 stereo camera, Ublox GPS, and Map Server to achieve real-time perception, localization, path planning, and autonomous navigation.",
    image: vehicle,
    tech: [
      "ROS2",
      "Jetson",
      "Nav2 stack",
      "Map Server",
      "Ublox GPS",
      "ZED2 stereo camera",
      "CUDA",
    ],
    github: "https://github.com/mohamed-alshamy/Autonomous-Vehicle",
  },
  {
    title: "Remotely Operated Vehicle (ROV)",
    description:
      "AI-powered underwater robot developed for the ERU MATE ROV competition (2023–2025), progressing from 8th to 4th place using sonar, cameras, and computer vision.",
    image: rov,
    tech: ["TensorFlow", "Raspberry Pi", "OpenCV"],
    github: "https://github.com/mohamed-alshamy/HYDROTRON-ROV-",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen py-24 px-6 md:px-10"
    >
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold text-center mb-20 text-white"
      >
        Featured <span className="text-cyan-400">Projects</span>
      </motion.h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">

        {projects.map((project, index) => (

          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -10 }}
            className="flex flex-col h-full bg-[#111827] rounded-3xl overflow-hidden border border-gray-700 hover:border-cyan-400 transition-all duration-300 shadow-lg"
          >

            <img
              src={project.image}
              alt={project.title}
              className="w-full h-56 object-cover shrink-0"
            />

            <div className="p-6 flex flex-col flex-grow">

              <h3 className="text-2xl font-bold mb-4 text-white">
                {project.title}
              </h3>

              <p className="text-gray-400 mb-5 leading-7">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">

                {project.tech.map((item) => (

                  <span
                    key={item}
                    className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-gray-200 text-sm"
                  >
                    {item}
                  </span>

                ))}

              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-block w-fit bg-cyan-500 hover:bg-cyan-400 transition duration-300 px-5 py-3 rounded-xl font-semibold text-black shadow-lg shadow-cyan-500/20"
              >
                View Project
              </a>

            </div>

          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default Projects;
