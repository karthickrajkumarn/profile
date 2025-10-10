import { motion } from 'framer-motion';

const Header = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white shadow-md sticky top-0 z-50"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="flex justify-between items-center py-4">
          <h1 className="text-2xl font-bold text-gray-800">Karthick Raj Kumar</h1>
          <nav className="hidden md:flex space-x-6">
            <button onClick={() => scrollToSection('summary')} className="text-gray-600 hover:text-pastel-blue transition">Summary</button>
            <button onClick={() => scrollToSection('skills')} className="text-gray-600 hover:text-pastel-blue transition">Skills</button>
            <button onClick={() => scrollToSection('experience')} className="text-gray-600 hover:text-pastel-blue transition">Experience</button>
            <button onClick={() => scrollToSection('education')} className="text-gray-600 hover:text-pastel-blue transition">Education</button>
          </nav>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
