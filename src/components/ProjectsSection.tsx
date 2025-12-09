import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import ProjectCard from "./ProjectCard";
import { Code2, Briefcase, Rocket } from "lucide-react";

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
        link: "https://memora.kesug.com/",
      },
      {
        title: "Simple Car Game",
        description: "Mobile game in Java using Android Studio, includes obstacles and scoring system.",
        tags: ["Java", "Android Studio", "Mobile"],
      },
    ],
  };

  const workExperience = [
    {
      company: "Tunisie Telecom",
      position: "Summer Internship",
      period: "June 2025 – July 2025",
      location: "Regional Directorate of Monastir, Tunisia",
      description: "Assisted the technical team with field operations, including cable replacement, component handling, and basic maintenance tasks.",
    },
    {
      company: "SYNC",
      position: "Summer Internship",
      period: "July 2025 – August 2025",
      location: "Monastir, Tunisia",
      description: "Participated in developing and maintaining mobile applications using Flutter.",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-16">
          {/* Projects Section */}
          <div className="animate-fade-in-up">
            <div className="flex items-center gap-3 mb-8">
              <Rocket className="h-8 w-8 text-primary" />
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Projects</h2>
            </div>

            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-4">
                {projects.trending.map((project, index) => (
                  <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                    <ProjectCard {...project} alwaysShowText={true} />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden md:flex -left-12 bg-background/80 border-border hover:bg-primary hover:text-primary-foreground" />
              <CarouselNext className="hidden md:flex -right-12 bg-background/80 border-border hover:bg-primary hover:text-primary-foreground" />
            </Carousel>
          </div>

          {/* Work Experience Section */}
          <div className="animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            <div className="flex items-center gap-3 mb-8">
              <Briefcase className="h-8 w-8 text-primary" />
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Work Experience</h2>
            </div>

            <div className="grid gap-6">
              {workExperience.map((job, index) => (
                <div
                  key={index}
                  className="bg-card border border-border rounded-lg p-6 hover:border-primary transition-colors animate-fade-in-up"
                  style={{ animationDelay: `${(index + 2) * 0.1}s` }}
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white">{job.company}</h3>
                      <p className="text-lg text-primary font-semibold">{job.position}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-400">{job.period}</p>
                      <p className="text-sm text-gray-500">{job.location}</p>
                    </div>
                  </div>
                  <p className="text-base text-gray-300 leading-relaxed">{job.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
