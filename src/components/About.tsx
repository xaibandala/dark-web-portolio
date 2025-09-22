import { Award, Briefcase, GraduationCap, Target } from "lucide-react";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";

const About = () => {
  const achievements = [
    {
      icon: <Briefcase className="w-6 h-6" />,
      title: "5+ Years Experience",
      description: "Professional web development",
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "50+ Projects",
      description: "Successfully delivered",
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "100% Client Satisfaction",
      description: "Positive feedback rate",
    },
    {
      icon: <GraduationCap className="w-6 h-6" />,
      title: "CS Degree",
      description: "Bachelor in Computer Science",
    },
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-background to-card/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Passionate developer dedicated to creating innovative solutions
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-card p-8 rounded-2xl" data-aos="fade-right">
              <h3 className="text-2xl font-semibold mb-4">Who I Am</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                I'm a passionate Vibe Coder with over 0 years of experience in building
                scalable web applications. My journey in tech started with a curiosity about how
                things work on the internet, and it has evolved into a career I truly love.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                I specialize in JavaScript ecosystems, particularly React and Node.js, but I'm
                always excited to learn new technologies. I believe in writing clean, maintainable
                code and creating user experiences that make a difference.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                When I'm not coding, you'll find me contributing to open-source projects,
                writing technical blogs, or exploring the latest developments in AI and machine
                learning.
              </p>
            </div>
          </motion.div>

          <motion.div 
            className="grid grid-cols-2 gap-4"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, staggerChildren: 0.1 }}
          >
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, rotate: 2 }}
                whileTap={{ scale: 0.95 }}
                data-aos="flip-left"
                data-aos-delay={index * 100}
              >
                <Card className="glass-card p-6 text-center h-full">
                  <motion.div 
                    className="flex justify-center mb-3 text-primary"
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  >
                    {achievement.icon}
                  </motion.div>
                  <h4 className="font-semibold mb-1">{achievement.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    {achievement.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8 }}
        >
          <div className="glass-card p-8 rounded-2xl max-w-4xl mx-auto" data-aos="zoom-in">
            <h3 className="text-2xl font-semibold mb-6">My Mission</h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              "To leverage technology in creating impactful solutions that solve real-world
              problems while continuously growing as a developer and helping others in their
              journey."
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;