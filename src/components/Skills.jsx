import { motion } from 'framer-motion';

const skills = [
  "Java (8/11/17)", "Spring Boot", "Spring Security (OAuth2/JWT)", "Hibernate", "Microservices",
  "RESTful API Design", "Kafka", "Redis", "PCF", "CI/CD", "Jenkins", "Gradle", "Maven",
  "Oracle", "MySQL", "JUnit", "Mockito", "Test Automation", "Python", "Agile (Scrum)"
];

const Skills = () => {
  return (
    <motion.section
      id="skills"
      className="py-8 border-t border-pastel-gray"
    >
      <h3 className="text-2xl font-bold text-gray-800 mb-6">Core Competencies</h3>
      <div className="flex flex-wrap gap-3">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="bg-pastel-teal text-gray-800 px-4 py-2 rounded-full text-sm font-medium shadow-sm"
          >
            {skill}
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Skills;
