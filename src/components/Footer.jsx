import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-pastel-gray py-6">
      <div className="max-w-4xl mx-auto text-center text-gray-600">
        <div className="flex justify-center space-x-6 text-2xl mb-4">
          <a href="https://linkedin.com/in/karthickrajkumarn" target="_blank" rel="noopener noreferrer" className="hover:text-pastel-blue"><FaLinkedin /></a>
          <a href="https://github.com/karthikrajkumarn" target="_blank" rel="noopener noreferrer" className="hover:text-pastel-blue"><FaGithub /></a>
          <a href="mailto:nk.karthick@gmail.com" className="hover:text-pastel-blue"><FaEnvelope /></a>
        </div>
        <p>&copy; {new Date().getFullYear()} Karthick Raj Kumar. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
