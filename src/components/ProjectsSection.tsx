import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import ProjectCard from "./ProjectCard";
import { Code2, Lightbulb, Rocket } from "lucide-react";

const ProjectsSection = () => {
  const projects = {
    trending: [
      {
        title: "LingeConnect",
        description: "Automated smart clothesline IoT system using Arduino with environmental sensors and servo motor. Detects rain and temperature to protect clothes automatically.",
        tags: ["Arduino", "IoT", "DHT22", "C++"],
      },
      {
        title: "Memora",
        description: "Web-based flashcard app designed to help students learn efficiently with organized decks, editing tools, and self-testing features to boost retention.",
        tags: ["HTML", "CSS", "JavaScript", "PHP", "SQL"],
      },
      {
        title: "Personal Portfolio",
        description: "Dynamic personal portfolio showcasing projects, skills, and contact info in a modern, user-friendly design reflecting passion for smart technologies.",
        tags: ["HTML", "CSS", "JavaScript", "PHP"],
      },
    ],
    skills: [
      {
        title: "IoT Development",
        description: "Expertise in embedded systems, Arduino, ESP32, MQTT protocols, and sensor integration for smart solutions.",
        tags: ["Arduino", "ESP32", "MQTT", "Sensors"],
      },
      {
        title: "Web Development",
        description: "Full-stack web development using modern technologies including React, PHP, and database management.",
        tags: ["React", "JavaScript", "PHP", "MySQL"],
      },
      {
        title: "Mobile Development",
        description: "Cross-platform mobile application development using Flutter and Dart for Android and iOS.",
        tags: ["Flutter", "Dart", "Java", "XML"],
      },
    ],
    recent: [
      {
        title: "AI & Machine Learning",
        description: "Experience with NumPy, Pandas, Matplotlib, and Scikit-Learn for data analysis and machine learning projects.",
        tags: ["Python", "NumPy", "Scikit-Learn"],
      },
      {
        title: "Database Systems",
        description: "Proficient in both SQL and NoSQL databases including MySQL and MongoDB for efficient data management.",
        tags: ["MySQL", "MongoDB", "SQL"],
      },
      {
        title: "Project Management",
        description: "Agile Scrum methodology expertise for efficient project planning and team collaboration.",
        tags: ["Agile", "Scrum", "Git", "GitHub"],
      },
    ],
  };

  const categories = [
    { title: "Trending Projects", icon: Rocket, data: projects.trending },
    { title: "My Skills Originals", icon: Lightbulb, data: projects.skills },
    { title: "Recently Added", icon: Code2, data: projects.recent },
  ];

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-16">
          {categories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="animate-fade-in-up" style={{ animationDelay: `${categoryIndex * 0.1}s` }}>
              <div className="flex items-center gap-3 mb-8">
                <category.icon className="h-8 w-8 text-primary" />
                <h2 className="text-3xl sm:text-4xl font-bold text-foreground">{category.title}</h2>
              </div>

              <Carousel
                opts={{
                  align: "start",
                  loop: true,
                }}
                className="w-full"
              >
                <CarouselContent className="-ml-4">
                  {category.data.map((project, index) => (
                    <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                      <ProjectCard {...project} />
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="hidden md:flex -left-12 bg-background/80 border-border hover:bg-primary hover:text-primary-foreground" />
                <CarouselNext className="hidden md:flex -right-12 bg-background/80 border-border hover:bg-primary hover:text-primary-foreground" />
              </Carousel>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
