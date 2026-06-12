import { motion } from 'framer-motion';
import { FiDownload } from 'react-icons/fi';

export default function Resume() {
  const resumeUrl = '/resume.pdf';

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="resume" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#020817]">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
        className="max-w-4xl mx-auto"
      >
        {/* Section Title */}
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Resume
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </motion.div>

        {/* Resume Card */}
        <motion.div
          variants={containerVariants}
          className="flex justify-center"
        >
          {/* Download Card */}
          <motion.a
            variants={itemVariants}
            href={resumeUrl}
            download="Sahil_Ubale_Resume.pdf"
            className="group relative overflow-hidden rounded-lg bg-gradient-to-br from-slate-800 to-slate-900 p-8 border border-slate-700 hover:border-blue-500 transition-all duration-300 w-full md:w-1/2"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative z-10 flex flex-col items-center justify-center text-center">
              <div className="text-5xl mb-4 text-blue-400 group-hover:scale-110 transition-transform duration-300">
                <FiDownload />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Download Resume</h3>
              <p className="text-sm text-slate-400">Get my resume as PDF</p>
            </div>
          </motion.a>
        </motion.div>

      </motion.div>
    </section>
  );
}