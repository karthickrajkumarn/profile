import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { FaMinus, FaPlus } from 'react-icons/fa';

const experiences = [
  {
    company: "NTT Data Global",
    role: "Senior Software Engineer",
    period: "Sep 2022 – Present",
    location: "Singapore",
    tech: "Java 11, Spring Boot, Spring Security (OAuth2/JWT), Hibernate, REST, Kafka, Redis, Gradle, Jenkins, PCF, SonarQube",
    details: [
      "Developed cloud-native microservices on PCF, reducing operational overhead by 35%.",
      "Built REST APIs with Spring Boot & Security; integrated OpenAPI/Swagger documentation.",
      "Leveraged Redis caching to improve response time by 20%.",
      "Established CI/CD pipelines with Jenkins & Gradle, improving deployment frequency by 40%.",
      "Designed & implemented a Gamification Engine for DBS PayLah!, to increase retention by 15%.",
      "Scaled transaction processing with Kafka, handling millions of transactions daily.",
    ]
  },
  {
    company: "Ford Motor Private Limited",
    role: "Senior Software Engineer",
    period: "Feb 2017 – Aug 2022",
    location: "Chennai, India",
    tech: "Java, Spring Boot, Struts 1.x, Hibernate, Gradle, Jenkins, PCF, Splunk, Dynatrace",
    details: [
        "Developed a centralized role-based access control system.",
        "Modernized legacy Struts applications to a Spring Boot microservices architecture.",
        "Automated deployment processes using Jenkins and PCF, reducing manual effort."
    ]
  },
  {
    company: "Cognizant Technology Solutions",
    role: "Associate",
    period: "Jan 2011 – Feb 2017",
    location: "Chennai, India",
    tech: "Core Java, Spring, Hibernate, SOAP Web Services, JSF, Tapestry, Spring Security",
    details: [
        "Refactored monolithic applications into Spring Boot microservices for scalability.",
        "Implemented CI/CD pipelines to automate builds and deployments.",
        "Developed features, fixed defects, production releases & data migrations."
    ]
  },
  {
    company: "FSS (Financial Software & Systems)",
    role: "Software Engineer",
    period: "Jan 2010 – Feb 2011",
    location: "Chennai, India",
    tech: "Core Java, Spring, Hibernate, SOAP Web Services, JSF",
    details: [
        "Prepared design documents and collaborated with team for business logic implementation.",
        "Contributed to modules for merchant enrolment, transaction tracking, and settlements."
    ]
  },
  {
    company: "Chain-Sys India Private Limited",
    role: "Software Engineer",
    period: "Jan 2007 – Feb 2010",
    location: "Trichy, India",
    tech: "Core Java, Spring, Hibernate, SOAP Web Services",
    details: [
        "Designed system flows and business logic with architects for ERP modules.",
        "Contributed to feature development and bug fixes in enterprise applications."
    ]
  }
];

const ExperienceCard = ({ exp, isOpen, onToggle }) => (
  <motion.div
    layout
    initial={{ borderRadius: 10 }}
    className="bg-white shadow-md rounded-lg mb-6 overflow-hidden border border-pastel-gray"
  >
    <motion.div layout className="p-6 cursor-pointer" onClick={onToggle}>
      <div className="flex justify-between items-center">
        <div>
          <h4 className="text-xl font-bold text-gray-800">{exp.role}</h4>
          <p className="text-md font-semibold text-gray-600">{exp.company}</p>
          <p className="text-sm text-gray-500">{exp.period} | {exp.location}</p>
        </div>
        {isOpen ? <FaMinus /> : <FaPlus />}
      </div>
    </motion.div>
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="px-6 pb-6"
        >
          <p className="text-sm text-gray-600 mb-3"><strong>Tech Stack:</strong> {exp.tech}</p>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            {exp.details.map((detail, i) => <li key={i}>{detail}</li>)}
          </ul>
        </motion.div>
      )}
    </AnimatePresence>
  </motion.div>
);

const Experience = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <motion.section
      id="experience"
      className="py-8 border-t border-pastel-gray"
    >
      <h3 className="text-2xl font-bold text-gray-800 mb-6">Professional Experience</h3>
      <div>
        {experiences.map((exp, index) => (
          <ExperienceCard
            key={index}
            exp={exp}
            isOpen={openIndex === index}
            onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
          />
        ))}
      </div>
    </motion.section>
  );
};

export default Experience;