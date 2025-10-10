import { motion } from 'framer-motion';
import { FaAward } from 'react-icons/fa';

const achievements = [
  "Modernized legacy applications into microservices-based cloud-native systems.",
  "Improved system performance and release agility by 30-40% through CI/CD.",
  "Delivered scalable backend solutions handling millions of transactions daily.",
  "Mentored junior developers and enforced best practices, improving team productivity.",
  "Recognized as Best Team Player in Supplier Performance Rating Team.",
  "Transitioned from consultant to a direct hire by Ford Motor Company based on performance."
];

const Achievements = () => {
  return (
    <motion.section
      id="achievements"
      className="py-8 border-t border-pastel-gray"
    >
      <h3 className="text-2xl font-bold text-gray-800 mb-6">Key Achievements</h3>
      <ul className="space-y-4">
        {achievements.map((achievement, index) => (
          <motion.li
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="flex items-start"
          >
            <FaAward className="text-pastel-blue mt-1 mr-3 flex-shrink-0" />
            <span className="text-gray-700">{achievement}</span>
          </motion.li>
        ))}
      </ul>
    </motion.section>
  );
};

export default Achievements;
