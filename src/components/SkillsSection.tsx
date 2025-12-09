import { Code, Smartphone, Cpu, Wrench } from "lucide-react";

const SkillsSection = () => {
  const skillCategories = [
    {
      title: "Web Development",
      icon: Code,
      skills: ["React", "JavaScript", "HTML", "CSS", "PHP", "Node.js"],
      color: "from-blue-500/20 to-cyan-500/20",
    },
    {
      title: "Mobile Development",
      icon: Smartphone,
      skills: ["Flutter", "Dart", "Java", "XML", "Android"],
      color: "from-green-500/20 to-emerald-500/20",
    },
    {
      title: "IoT & Embedded",
      icon: Cpu,
      skills: ["Arduino", "ESP32", "MQTT", "C", "C++", "Python"],
      color: "from-purple-500/20 to-pink-500/20",
    },
    {
      title: "Tools & Platforms",
      icon: Wrench,
      skills: ["Git", "GitHub", "MySQL", "MongoDB", "Ubuntu", "Agile"],
      color: "from-orange-500/20 to-red-500/20",
    },
  ];

  return (
    <section id="featured-skills" className="py-20 bg-secondary/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Featured Skills</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit for building innovative solutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="group animate-scale-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="bg-card border border-border rounded-lg p-6 hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 h-full">
                <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <category.icon className="h-8 w-8 text-primary" />
                </div>
                
                <h3 className="text-xl font-bold text-foreground mb-4">{category.title}</h3>
                
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-full hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills Bar */}
        <div className="mt-12 text-center animate-fade-in-up">
          <p className="text-muted-foreground mb-4">Also experienced with:</p>
          <div className="flex flex-wrap justify-center gap-3">
            {["NumPy", "Pandas", "Matplotlib", "Scikit-Learn", "Cisco Networking"].map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 bg-card border border-border text-foreground rounded-lg hover:border-primary hover:text-primary transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
