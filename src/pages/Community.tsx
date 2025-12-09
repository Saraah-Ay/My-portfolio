import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Users, Award, Heart, Trophy } from "lucide-react";

const Community = () => {
  const activities = [
    {
      icon: Users,
      title: "ARSI ISITCom Club",
      description: "Active member of the ARSI (Association of Robotics and Smart Innovation) club at ISITCOM, contributing to robotics projects and IoT initiatives.",
      year: "2022 - Present",
    },
    {
      icon: Trophy,
      title: "ATAST ISITCom Club",
      description: "Member of ATAST club focused on advanced technologies and smart systems, participating in tech talks and hands-on workshops.",
      year: "2023 - Present",
    },
    {
      icon: Heart,
      title: "Media Officer - JCI Teboulba",
      description: "Served as Media Officer for JCI (Junior Chamber International) Teboulba, managing communications and promoting community initiatives.",
      year: "2023 - 2024",
    },
    {
      icon: Award,
      title: "Securinets ISITCOM Club",
      description: "Securinets ISITCOM Club – Focused on cybersecurity, CTFs, and ethical hacking training.",
      year: "2025 – Present",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section for Community Page */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20">
        {/* Netflix-Style Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-slate-950 to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-red-950/30 via-transparent to-transparent" />
        
        {/* Subtle Animated Gradient Orbs */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-10 w-96 h-96 bg-red-600 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-20 w-80 h-80 bg-red-700 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-6xl sm:text-7xl md:text-8xl font-black text-white mb-6 tracking-tight animate-fade-in-up">
            Community & Activities
          </h1>
          <p className="text-xl sm:text-2xl text-gray-300 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            My involvement in clubs, organizations, and community initiatives
          </p>
        </div>
      </section>

      {/* Community Activities Section */}
      <section className="py-20 bg-gradient-to-b from-slate-950 to-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            {/* Section Title */}
            <div className="text-center mb-16 animate-fade-in-up">
              <h2 className="text-4xl sm:text-5xl font-black text-white mb-4 tracking-tight">
                My Involvement
              </h2>
              <p className="text-lg text-gray-400">
                Passionate about contributing to the tech community and fostering innovation
              </p>
            </div>

            {/* Activities Grid */}
            <div className="grid md:grid-cols-2 gap-8">
              {activities.map((activity, index) => {
                const Icon = activity.icon;
                return (
                  <div
                    key={index}
                    className="group relative animate-fade-in-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {/* Card Background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Card Content */}
                    <div className="relative bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-lg p-8 hover:border-primary/50 transition-all duration-300 h-full">
                      {/* Icon */}
                      <div className="flex items-center justify-center w-14 h-14 bg-gradient-to-br from-primary to-red-700 rounded-lg mb-6">
                        <Icon className="w-7 h-7 text-white" />
                      </div>

                      {/* Title */}
                      <h3 className="text-2xl font-bold text-white mb-3">{activity.title}</h3>

                      {/* Year */}
                      <p className="text-sm text-primary font-semibold mb-4">{activity.year}</p>

                      {/* Description */}
                      <p className="text-gray-400 leading-relaxed">{activity.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Additional Info Section */}
      <section className="py-20 bg-black relative">
        {/* Subtle Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-red-950/10 via-transparent to-transparent pointer-events-none" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              {/* Stat 1 */}
              <div className="animate-fade-in-up">
                <div className="text-4xl font-black text-primary mb-2">3+</div>
                <p className="text-gray-400">Organizations</p>
              </div>

              {/* Stat 2 */}
              <div className="animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
                <div className="text-4xl font-black text-primary mb-2">2+</div>
                <p className="text-gray-400">Years Active</p>
              </div>

              {/* Stat 3 */}
              <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                <div className="text-4xl font-black text-primary mb-2">100%</div>
                <p className="text-gray-400">Committed</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Community;
