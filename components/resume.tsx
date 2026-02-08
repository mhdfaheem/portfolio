import { Download } from 'lucide-react';

export default function Resume() {
  const experience = [
    {
      id: 1,
      title: 'Object Oriented Programming using C++',
      company: 'Certificate',
      period: "May' 25 – Jun' 25",
      description: 'Designed and implemented real-world problem-solving programs in C++ using structured class architecture and exception handling, achieving a 25% reduction in runtime errors and smoother program execution. Applied core Object-Oriented Programming concepts (classes, inheritance, polymorphism, and file handling) to build modular C++ applications.',
    },
  ];

  const education = [
    {
      id: 1,
      degree: 'B.Tech. CSE',
      institution: 'Lovely Professional University',
      year: "Aug' 21 – Present",
      details: 'Phagwara, Punjab | CGPA: 6.5',
    },
    {
      id: 2,
      degree: 'Intermediate- PCM',
      institution: 'G.M.H.S School',
      year: "Mar' 20 – May' 21",
      details: 'Perinthalmanna, Kerala | Percentage: 89%',
    },
    {
      id: 3,
      degree: 'Matriculation',
      institution: 'A.M.H.S School',
      year: "Mar' 18 – May' 19",
      details: 'Thirurkad, Kerala | Percentage: 90%',
    },
  ];

  return (
    <section id="resume" className="min-h-screen flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12">
          <h2 className="text-4xl font-bold text-primary">Resume</h2>
          <a
            href="/Faheem_CV.pdf"
            download
            className="mt-4 sm:mt-0 flex items-center gap-2 px-6 py-2 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition-opacity font-medium"
          >
            <Download size={18} />
            Download PDF
          </a>
        </div>

        {/* Experience Section */}
        <div className="mb-12">
          <h3 className="text-2xl font-semibold text-primary mb-6">Training</h3>
          <div className="space-y-6">
            {experience.map((job) => (
              <div key={job.id} className="bg-card p-6 rounded-lg border border-border">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                  <div>
                    <h4 className="text-lg font-semibold text-foreground">{job.title}</h4>
                    <p className="text-accent font-medium">{job.company}</p>
                  </div>
                  <span className="text-sm text-muted-foreground mt-2 sm:mt-0">{job.period}</span>
                </div>
                <p className="text-foreground text-sm">{job.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Education Section */}
        <div>
          <h3 className="text-2xl font-semibold text-primary mb-6">Education</h3>
          <div className="space-y-6">
            {education.map((edu) => (
              <div key={edu.id} className="bg-card p-6 rounded-lg border border-border">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                  <div>
                    <h4 className="text-lg font-semibold text-foreground">{edu.degree}</h4>
                    <p className="text-accent font-medium">{edu.institution}</p>
                  </div>
                  <span className="text-sm text-muted-foreground mt-2 sm:mt-0">{edu.year}</span>
                </div>
                <p className="text-foreground text-sm">{edu.details}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
