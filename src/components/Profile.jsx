import { motion } from 'framer-motion';
import { FaEnvelope, FaGithub, FaLinkedin, FaPhone } from 'react-icons/fa';

const Profile = () => {
  return (
    <motion.section
      id="profile"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="text-center py-12"
    >
      <img
        src="https://via.placeholder.com/150" // Replace with your photo path
        alt="Karthick Raj Kumar"
        className="w-32 h-32 rounded-full mx-auto mb-4 shadow-lg"
      />
      <h2 className="text-4xl font-bold text-gray-800">Karthick Raj Kumar</h2>
      <p className="text-xl text-gray-600 mt-2">Senior Java Backend Engineer</p>
      <p className="text-md text-gray-500 mt-1">Sun Certified Java Developer (SCJD)</p>
      <div className="flex justify-center space-x-6 mt-6 text-2xl text-gray-600">
        <a href="mailto:nk.karthick@gmail.com" className="hover:text-pastel-blue"><FaEnvelope /></a>
        <a href="tel:+6581930917" className="hover:text-pastel-blue"><FaPhone /></a>
        <a href="https://linkedin.com/in/karthickrajkumarn" target="_blank" rel="noopener noreferrer" className="hover:text-pastel-blue"><FaLinkedin /></a>
        <a href="https://github.com/karthikrajkumarn" target="_blank" rel="noopener noreferrer" className="hover:text-pastel-blue"><FaGithub /></a>
      </div>
    </motion.section>
  );
};

export default Profile;
