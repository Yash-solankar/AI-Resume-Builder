export default function ModernTemplate({ data = {} }) {
  const { 
    personalInfo = {}, 
    summary = '', 
    experience = [], 
    education = [], 
    skills = '',
    achievements = [],
    certifications = [],
    projects = []
  } = data;

  const renderDescription = (description) => {
    const descString = String(description || '');
    if (!descString) return null;

    const lines = descString.split('\n').filter(line => line.trim());
    
    return (
      <ul className="mt-2 space-y-1.5">
        {lines.map((line, index) => (
          <li key={index} className="text-xs leading-relaxed flex items-start">
            <span className="mr-2 mt-1.5 flex-shrink-0 w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
            <span className="flex-1">{line.replace(/^[•\-]\s*/, '').trim()}</span>
          </li>
        ))}
      </ul>
    );
  };
  
  const renderSkills = () => {
    let skillsArray = [];
    const defaultSkills = "React, Node.js, Python, MongoDB, Docker, AWS, TypeScript, GraphQL";

    if (Array.isArray(skills) && skills.length > 0) {
      skillsArray = skills;
    } else if (typeof skills === 'string' && skills) {
      skillsArray = skills.split(',');
    } else {
      skillsArray = defaultSkills.split(',');
    }

    return (
      <div className="flex flex-wrap gap-2">
        {skillsArray.map((skill, index) => (
          skill.trim() && (
            <span key={index} className="px-3 py-1.5 bg-blue-50 text-blue-700 text-xs font-medium rounded-full border border-blue-200">
              {skill.trim()}
            </span>
          )
        ))}
      </div>
    );
  };

  const defaultExperience = [
    { 
      title: "Senior Software Engineer", 
      company: "Tech Innovations Inc.", 
      dates: "2021 - Present",
      location: "San Francisco, CA",
      description: "• Architected and deployed microservices infrastructure serving 5M+ daily users\n• Led cross-functional team of 8 engineers in delivering cloud-native solutions\n• Reduced system latency by 60% through performance optimization initiatives"
    },
    {
      title: "Full Stack Developer",
      company: "Digital Solutions Co.",
      dates: "2019 - 2021",
      location: "Seattle, WA",
      description: "• Developed responsive web applications using React and Node.js\n• Implemented CI/CD pipeline reducing deployment time by 75%\n• Mentored 3 junior developers in best practices and code review"
    }
  ];

  const defaultEducation = [
    { 
      degree: "Bachelor of Science in Computer Science", 
      institution: "Stanford University", 
      year: "2015 - 2019",
      location: "Stanford, CA"
    }
  ];

  return (
    <div className="bg-white text-slate-900 w-full h-full overflow-hidden" style={{ 
      width: '210mm',
      height: '297mm',
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      padding: '18mm 20mm'
    }}>
      {/* Header with accent color */}
      <header className="mb-6 pb-5 border-b-4 border-blue-600">
        <h1 className="text-4xl font-extrabold tracking-tight mb-2 text-slate-900">
          {personalInfo.fullName || "Alex Morgan"}
        </h1>
        <p className="text-base font-semibold text-blue-600 mb-3">
          {personalInfo.title || "Senior Software Engineer"}
        </p>
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
          {(personalInfo.phoneNumber || "555-987-6543") && (
            <span className="flex items-center gap-1.5">
              <span className="w-4 h-4 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-[10px]">📱</span>
              {personalInfo.phoneNumber || "555-987-6543"}
            </span>
          )}
          {(personalInfo.email || "alex.morgan@email.com") && (
            <span className="flex items-center gap-1.5">
              <span className="w-4 h-4 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-[10px]">✉️</span>
              {personalInfo.email || "alex.morgan@email.com"}
            </span>
          )}
          {(personalInfo.address || "San Francisco, CA") && (
            <span className="flex items-center gap-1.5">
              <span className="w-4 h-4 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-[10px]">📍</span>
              {personalInfo.address || "San Francisco, CA"}
            </span>
          )}
        </div>
      </header>

      {/* Summary */}
      {(summary || true) && (
        <section className="mb-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-blue-600 mb-2.5 flex items-center gap-2">
            <span className="w-1 h-4 bg-blue-600 rounded"></span>
            About
          </h2>
          <p className="text-xs leading-relaxed text-slate-700 pl-3">
            {summary || "Innovative software engineer with 5+ years of experience building scalable web applications and cloud infrastructure. Passionate about clean code, system design, and mentoring junior developers. Proven track record of delivering high-impact projects in fast-paced startup environments."}
          </p>
        </section>
      )}

      {/* Skills */}
      <section className="mb-5">
        <h2 className="text-sm font-bold uppercase tracking-wider text-blue-600 mb-2.5 flex items-center gap-2">
          <span className="w-1 h-4 bg-blue-600 rounded"></span>
          Skills
        </h2>
        <div className="pl-3">
          {renderSkills()}
        </div>
      </section>

      {/* Experience */}
      <section className="mb-5">
        <h2 className="text-sm font-bold uppercase tracking-wider text-blue-600 mb-2.5 flex items-center gap-2">
          <span className="w-1 h-4 bg-blue-600 rounded"></span>
          Experience
        </h2>
        <div className="space-y-4 pl-3">
          {(experience?.length > 0 ? experience : defaultExperience).map((exp, index) => (
            <div key={index} className="relative">
              <div className="flex justify-between items-start mb-0.5">
                <h3 className="text-sm font-bold text-slate-900">{exp.title}</h3>
                <span className="text-xs text-slate-600 font-medium bg-slate-100 px-2 py-0.5 rounded">
                  {exp.dates}
                </span>
              </div>
              <div className="flex justify-between items-center mb-1.5">
                <p className="text-xs font-semibold text-blue-600">{exp.company}</p>
                {exp.location && (
                  <p className="text-xs text-slate-500">{exp.location}</p>
                )}
              </div>
              {renderDescription(exp.description)}
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      {projects && projects.length > 0 && (
        <section className="mb-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-blue-600 mb-2.5 flex items-center gap-2">
            <span className="w-1 h-4 bg-blue-600 rounded"></span>
            Projects
          </h2>
          <div className="space-y-3 pl-3">
            {projects.map((project, index) => (
              <div key={index}>
                <h3 className="text-sm font-bold text-slate-900">{project.name}</h3>
                {project.technologies && (
                  <p className="text-xs text-blue-600 italic mb-1">{project.technologies}</p>
                )}
                {renderDescription(project.description)}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      <section className="mb-5">
        <h2 className="text-sm font-bold uppercase tracking-wider text-blue-600 mb-2.5 flex items-center gap-2">
          <span className="w-1 h-4 bg-blue-600 rounded"></span>
          Education
        </h2>
        <div className="space-y-3 pl-3">
          {(education?.length > 0 ? education : defaultEducation).map((edu, index) => (
            <div key={index}>
              <div className="flex justify-between items-start">
                <h3 className="text-sm font-bold text-slate-900">{edu.degree}</h3>
                <span className="text-xs text-slate-600 font-medium bg-slate-100 px-2 py-0.5 rounded">
                  {edu.year}
                </span>
              </div>
              <div className="flex justify-between items-center mt-0.5">
                <p className="text-xs font-semibold text-blue-600">{edu.institution}</p>
                {edu.location && <p className="text-xs text-slate-500">{edu.location}</p>}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      {certifications && certifications.length > 0 && (
        <section className="mb-5">
          <h2 className="text-sm font-bold uppercase tracking-wider text-blue-600 mb-2.5 flex items-center gap-2">
            <span className="w-1 h-4 bg-blue-600 rounded"></span>
            Certifications
          </h2>
          <div className="space-y-2 pl-3">
            {certifications.map((cert, index) => (
              <div key={index} className="flex items-start gap-2">
                <span className="mt-1 w-1.5 h-1.5 bg-blue-600 rounded-full flex-shrink-0"></span>
                <div>
                  <p className="text-xs font-semibold text-slate-900">{cert.name}</p>
                  {cert.issuer && <p className="text-xs text-slate-600">{cert.issuer}</p>}
                  {cert.year && <p className="text-xs text-slate-500">{cert.year}</p>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Achievements */}
      {achievements && achievements.length > 0 && (
        <section>
          <h2 className="text-sm font-bold uppercase tracking-wider text-blue-600 mb-2.5 flex items-center gap-2">
            <span className="w-1 h-4 bg-blue-600 rounded"></span>
            Achievements
          </h2>
          <div className="space-y-2.5 pl-3">
            {achievements.map((achievement, index) => (
              <div key={index}>
                <h3 className="text-xs font-bold text-slate-900 mb-0.5">{achievement.title}</h3>
                <p className="text-xs leading-relaxed text-slate-700">{achievement.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}