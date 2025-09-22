import { Progress } from "@/components/ui/progress";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      skills: [
        { name: "React/Next.js", level: 95 },
        { name: "TypeScript", level: 90 },
        { name: "Vue.js", level: 85 },
        { name: "Tailwind CSS", level: 92 },
        { name: "Redux/Zustand", level: 88 },
      ],
    },
    {
      title: "Backend Development",
      skills: [
        { name: "Node.js/Express", level: 90 },
        { name: "Python/FastAPI", level: 85 },
        { name: "PostgreSQL", level: 88 },
        { name: "MongoDB", level: 86 },
        { name: "GraphQL", level: 82 },
      ],
    },
    {
      title: "DevOps & Tools",
      skills: [
        { name: "Docker/Kubernetes", level: 80 },
        { name: "AWS/GCP", level: 85 },
        { name: "CI/CD", level: 88 },
        { name: "Git/GitHub", level: 95 },
        { name: "Testing (Jest/Cypress)", level: 86 },
      ],
    },
  ];

  const technologies = [
    "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Express",
    "PostgreSQL", "MongoDB", "Redis", "Docker", "AWS", "GraphQL",
    "REST API", "Git", "Webpack", "Vite", "Tailwind CSS", "Material-UI",
    "Jest", "Cypress", "Python", "FastAPI", "Prisma", "Socket.io",
  ];

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            My technical expertise and proficiency levels
          </p>
        </div>

        <motion.div 
          className="grid lg:grid-cols-3 gap-8 mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false }}
          transition={{ staggerChildren: 0.2 }}
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ delay: categoryIndex * 0.2 }}
              data-aos="fade-up"
              data-aos-delay={categoryIndex * 100}
            >
              <Card className="glass-card p-6 h-full">
                <h3 className="text-xl font-semibold mb-6 text-center">
                  {category.title}
                </h3>
                <div className="space-y-4">
                  {category.skills.map((skill, index) => (
                    <motion.div 
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: false }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium">{skill.name}</span>
                        <motion.span 
                          className="text-sm text-muted-foreground"
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          transition={{ delay: index * 0.1 + 0.3 }}
                        >
                          {skill.level}%
                        </motion.span>
                      </div>
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: false }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        style={{ transformOrigin: "left" }}
                      >
                        <Progress value={skill.level} className="h-2" />
                      </motion.div>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          data-aos="zoom-in"
        >
          <Card className="glass-card p-8">
            <h3 className="text-2xl font-semibold mb-6 text-center">
              Technology Stack
            </h3>
            <motion.div 
              className="flex flex-wrap gap-3 justify-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: false }}
              transition={{ staggerChildren: 0.03 }}
            >
              {technologies.map((tech, index) => (
                <motion.span
                  key={tech}
                  className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: false }}
                  transition={{ delay: index * 0.03, type: "spring", stiffness: 200 }}
                  whileHover={{ scale: 1.1, rotate: [-5, 5, 0] }}
                  whileTap={{ scale: 0.95 }}
                >
                  {tech}
                </motion.span>
              ))}
            </motion.div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;