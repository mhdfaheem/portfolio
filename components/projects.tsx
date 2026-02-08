import { ExternalLink, Github } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Public Speaking AI',
      description: 'Developed an AI-powered public speaking assistant using Gemini API, capable of analyzing speech transcripts to evaluate clarity, tone, filler words, and confidence levels, improving feedback accuracy. Implemented a responsive web interface with HTML, CSS, and JavaScript, enabling real-time input processing and delivering instant, user-friendly performance metrics, resulting a boost in user engagement.',
      technologies: ['Python', 'HTML', 'CSS', 'JavaScript', 'Gemini API'],
      link: '#',
      github: '#',
      date: "May' 24",
    },
    {
      id: 2,
      title: 'Room Decor AI System',
      description: 'Developed a LiDAR-powered room scanning system that captured accurate 3D spatial measurements and generated real-time room layouts, improving interior mapping precision. Implemented an AI-based decor recommendation engine that analyzed room structure, lighting, and furniture placement to suggest optimized decor/arrangements, increasing design accuracy and user satisfaction.',
      technologies: ['LiDAR', 'AI', '3D Mapping'],
      link: '#',
      github: '#',
      date: "Apr' 24",
    },
  ];

  return (
    <section id="projects" className="min-h-screen flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-primary mb-12">Projects</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.id} className="bg-card border border-border rounded-lg overflow-hidden hover:border-accent transition-colors group">
              <div className="p-6 flex flex-col h-full">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-semibold text-primary group-hover:text-accent transition-colors flex-1">
                    {project.title}
                  </h3>
                  <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded ml-2 whitespace-nowrap">
                    {project.date}
                  </span>
                </div>

                <p className="text-muted-foreground mb-4 flex-grow text-sm">{project.description}</p>

                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs bg-accent/10 text-accent border border-accent/30 rounded font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-4 border-t border-border">
                  <a
                    href={project.link}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded hover:opacity-90 transition-opacity text-sm font-medium"
                  >
                    <ExternalLink size={16} />
                    View
                  </a>
                  <a
                    href={project.github}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-border text-foreground rounded hover:bg-muted transition-colors text-sm font-medium"
                  >
                    <Github size={16} />
                    Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
