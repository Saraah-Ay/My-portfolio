import { MapPin, Mail, Globe, Award, Heart } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Creator Spotlight</h2>
            <p className="text-lg text-muted-foreground">Get to know the person behind the projects</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Profile Image/Avatar */}
            <div className="animate-scale-up">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/50 to-transparent rounded-2xl blur-2xl opacity-50 group-hover:opacity-75 transition-opacity" />
                <div className="relative bg-card border-2 border-primary/20 rounded-2xl p-8 hover:border-primary transition-all duration-300">
                  <div className="aspect-square bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl flex items-center justify-center">
                    <div className="text-9xl font-bold text-primary/30">SA</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bio Content */}
            <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <div>
                <h3 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">Sarra AYOUB</h3>
                <p className="text-xl text-primary font-semibold mb-4">IoT & Web Developer</p>
                
                <div className="flex flex-col gap-3 mb-6">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-5 w-5 text-primary" />
                    <span>Teboulba, Monastir, Tunisia</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Mail className="h-5 w-5 text-primary" />
                    <a href="mailto:ayoub.sarra7@gmail.com" className="hover:text-primary transition-colors">
                      ayoub.sarra7@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Globe className="h-5 w-5 text-primary" />
                    <span>English • French • Arabic</span>
                  </div>
                </div>
              </div>

              <p className="text-base text-muted-foreground leading-relaxed">
                I am a third-year Internet of Things (IoT) student at ISITCOM Hammam Sousse. With a solid foundation 
                in embedded systems, programming, and IoT networks, I am determined to apply my skills to innovative 
                projects and develop intelligent solutions.
              </p>

              <p className="text-base text-muted-foreground leading-relaxed">
                Currently, I am looking for a final-year project opportunity where I can contribute my knowledge and 
                gain practical experience in real-world IoT applications.
              </p>

              {/* Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="bg-card border border-border rounded-lg p-4 hover:border-primary transition-colors">
                  <Award className="h-6 w-6 text-primary mb-2" />
                  <h4 className="font-semibold text-foreground mb-1">Experience</h4>
                  <p className="text-sm text-muted-foreground">Internships at Tunisie Telecom & SYNC</p>
                </div>
                
                <div className="bg-card border border-border rounded-lg p-4 hover:border-primary transition-colors">
                  <Heart className="h-6 w-6 text-primary mb-2" />
                  <h4 className="font-semibold text-foreground mb-1">Interests</h4>
                  <p className="text-sm text-muted-foreground">Sports, Fitness & Innovation</p>
                </div>
              </div>

              {/* Volunteer Work */}
              <div className="pt-4">
                <h4 className="font-semibold text-foreground mb-3">Community Involvement</h4>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">• Member, ARSI ISITCom Club</p>
                  <p className="text-sm text-muted-foreground">• Member, ATAST ISITCom Club</p>
                  <p className="text-sm text-muted-foreground">• Media Officer, JCI Teboulba (2023-2024)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
