import { motion } from 'framer-motion';

const Summary = () => {
  return (
    <motion.section
      id="summary"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="py-8 border-t border-pastel-gray"
    >
      <h3 className="text-2xl font-bold text-gray-800 mb-4">Professional Summary</h3>
      <p className="text-gray-700 leading-relaxed">
        Senior Java Backend Engineer with 14+ years of experience delivering scalable enterprise solutions in Banking, Financial Services, Insurance, and Healthcare sectors. Specialized in Java 8/11, Spring Boot, Spring Security (OAuth2/JWT), Microservices, Hibernate, Kafka, and Redis, with deployments on PCF and cloud environments. Strong expertise in RESTful API design, CI/CD automation, database optimization, test automation, and performance tuning. Experienced in mentoring teams, conducting code reviews, and collaborating with global stakeholders to deliver high-quality, business-driven backend solutions.
      </p>
    </motion.section>
  );
};

export default Summary;
