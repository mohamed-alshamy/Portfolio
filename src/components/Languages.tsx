import { motion } from "framer-motion";

const languages = [
  {
    name: "Arabic",
    flag: "https://flagcdn.com/eg.svg",
    level: "Native",
    percent: 100,
  },
  {
    name: "English",
    flag: "https://flagcdn.com/gb.svg",
    level: "Fluent",
    percent: 90,
  },
  {
    name: "French",
    flag: "https://flagcdn.com/fr.svg",
    level: "Intermediate",
    percent: 60,
  },
  {
    name: "Russian",
    flag: "https://flagcdn.com/ru.svg",
    level: "Intermediate",
    percent: 60,
  },
];

function Languages() {
  return (
    <section
      id="languages"
      className="py-20 px-6 md:px-10 flex flex-col items-center justify-center"
    >
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold text-center mb-14 text-white"
      >
        <span className="text-cyan-400">Languages</span>
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-6 max-w-4xl w-full">
        {languages.map((lang, index) => (
          <motion.div
            key={lang.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-[#111827] border border-gray-700 hover:border-cyan-400 rounded-3xl p-7 shadow-lg transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <img
                  src={lang.flag}
                  alt={`${lang.name} flag`}
                  className="w-8 h-6 object-cover rounded-sm shadow-sm"
                />
                <h3 className="text-xl font-bold text-white">{lang.name}</h3>
              </div>
              <span className="text-sm font-medium text-cyan-400 bg-cyan-500/10 border border-cyan-500/30 px-3 py-1 rounded-full">
                {lang.level}
              </span>
            </div>

            <div className="w-full h-2.5 bg-gray-800 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${lang.percent}%` }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Languages;
