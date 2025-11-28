import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-secondary/50 border-t border-border py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Logo */}
          <div className="animate-fade-in-up">
            <h3 className="text-3xl font-bold text-primary mb-2">SARRA+</h3>
            <p className="text-muted-foreground">Let's build something amazing together</p>
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-4 animate-scale-up">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full border-border hover:border-primary hover:bg-primary hover:text-primary-foreground transition-all"
              asChild
            >
              <a href="mailto:ayoub.sarra7@gmail.com" target="_blank" rel="noopener noreferrer">
                <Mail className="h-5 w-5" />
              </a>
            </Button>
            
            <Button
              variant="outline"
              size="icon"
              className="rounded-full border-border hover:border-primary hover:bg-primary hover:text-primary-foreground transition-all"
              asChild
            >
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                <Github className="h-5 w-5" />
              </a>
            </Button>
            
            <Button
              variant="outline"
              size="icon"
              className="rounded-full border-border hover:border-primary hover:bg-primary hover:text-primary-foreground transition-all"
              asChild
            >
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <Linkedin className="h-5 w-5" />
              </a>
            </Button>
            
            <Button
              variant="outline"
              size="icon"
              className="rounded-full border-border hover:border-primary hover:bg-primary hover:text-primary-foreground transition-all"
              asChild
            >
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                <Twitter className="h-5 w-5" />
              </a>
            </Button>
          </div>

          {/* Contact Email */}
          <div className="animate-fade-in-up">
            <a
              href="mailto:ayoub.sarra7@gmail.com"
              className="inline-block text-lg text-foreground hover:text-primary transition-colors font-medium"
            >
              ayoub.sarra7@gmail.com
            </a>
          </div>

          {/* Copyright */}
          <div className="pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground">
              © {currentYear} Sarra Ayoub. All rights reserved. Built with passion and React.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
