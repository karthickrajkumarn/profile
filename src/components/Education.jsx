import { motion } from 'framer-motion';

const Education = () => {
  return (
    <motion.section
      id="education"
      className="py-8 border-t border-pastel-gray"
    >
      <h3 className="text-2xl font-bold text-gray-800 mb-4">Education</h3>
      <div className="space-y-4">
        <div>
          <h4 className="text-lg font-semibold text-gray-800">MCA (Master of Computer Applications)</h4>
          <p className="text-gray-600">S.V.N College, Madurai</p>
        </div>
        <div>
          <h4 className="text-lg font-semibold text-gray-800">B.Sc. Physics</h4>
          <p className="text-gray-600">Arun Anandar College, Madurai</p>
        </div>
      </div>
    </motion.section>
  );
};

export default Education;
