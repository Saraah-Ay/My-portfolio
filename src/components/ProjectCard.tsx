import { Card } from "@/components/ui/card";

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  image?: string;
  alwaysShowText?: boolean;
  onClick?: () => void;
}

const ProjectCard = ({ title, description, tags, image, alwaysShowText = false, onClick }: ProjectCardProps) => {
  return (
    <Card 
      className="group relative overflow-hidden bg-card border-border hover:border-primary transition-all duration-300 cursor-pointer h-[400px] rounded-lg"
      onClick={onClick}
    >
      {/* Poster Image */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
        {image ? (
          <img src={image} alt={title} className="w-full h-full object-cover" />
        ) : (
          <div className="text-6xl font-bold text-primary/20">{title.charAt(0)}</div>
        )}
      </div>

      {/* Overlay - Always visible if alwaysShowText is true */}
      <div className={`absolute inset-0 bg-gradient-to-t from-background via-background/90 to-transparent ${alwaysShowText ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} transition-opacity duration-300 flex flex-col justify-end p-6`}>
        <h3 className="text-2xl font-bold text-foreground mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{description}</p>
        
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-primary/20 text-primary text-xs font-medium rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Zoom Effect */}
      <div className="absolute inset-0 transition-transform duration-300 group-hover:scale-105" />
    </Card>
  );
};

export default ProjectCard;
