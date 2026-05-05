'use client';

export default function Portfolio() {
  const projects = [
    {
      id: 1,
      title: 'Portfolio Website',
      description: 'Personal portfolio showcasing my projects and travel adventures',
      tech: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript'],
      link: 'https://github.com/angcograchel-png',
    },
    {
      id: 2,
      title: 'Travel Blog',
      description: 'Full-stack application for documenting and sharing travel experiences',
      tech: ['Node.js', 'Express', 'MongoDB', 'React'],
      link: 'https://github.com/angcograchel-png',
    },
    {
      id: 3,
      title: 'Web Application',
      description: 'Responsive web app built with modern technologies',
      tech: ['React', 'API Integration', 'CSS3', 'JavaScript'],
      link: 'https://github.com/angcograchel-png',
    },
  ];

  return (
    <section id="portfolio" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-12 text-center text-primary">
          Portfolio Projects
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-lg shadow-lg hover:shadow-xl transition overflow-hidden"
            >
              <div className="bg-gradient-to-r from-primary to-secondary h-40"></div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-primary">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="mb-4">
                  <p className="text-sm font-semibold text-secondary mb-2">
                    Technologies:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="bg-accent text-white text-xs px-3 py-1 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-primary text-white px-4 py-2 rounded hover:bg-secondary transition font-semibold"
                >
                  View Project →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
