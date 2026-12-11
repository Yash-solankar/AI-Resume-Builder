export default function ClassicTemplate({ data = {} }) {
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
            <span className="mr-2 mt-1 flex-shrink-0 w-1 h-1 bg-slate-700 rounded-full"></span>
            <span className="flex-1">{line.replace(/^[•\-]\s*/, '').trim()}</span>
          </li>
        ))}
      </ul>
    );
  };
  
  const renderSkills = () => {
    let skillsArray = [];
    const defaultSkills = "Project Management, Agile/Scrum, SQL, Tableau, JIRA, Python, Stakeholder Management, Team Leadership";

    if (Array.isArray(skills) && skills.length > 0) {
      skillsArray = skills;
    } else if (typeof skills === 'string' && skills) {
      skillsArray = skills.split(',');
    } else {
      skillsArray = defaultSkills.split(',');
    }

    return (
      <div className="grid grid-cols-2 gap-x-4 gap-y-2">
        {skillsArray.map((skill, index) => (
          skill.trim() && (
            <div key={index} className="text-xs font-medium text-slate-700 flex items-center">
              <span className="mr-2 w-1.5 h-1.5 bg-slate-400 rounded-full"></span>
              {skill.trim()}
            </div>
          )
        ))}
      </div>
    );
  };

  const defaultExperience = [
    { 
      title: "Senior IT Project Manager", 
      company: "Rover Games", 
      dates: "2019 - Present",
      location: "San Francisco, CA",
      description: "• Accelerated outbound sales cycle by 330% by designing and implementing customer acquisition platform\n• Established strategic partnerships with 6 out of 10 top state manufacturing companies resulting in $20M additional annual revenue\n• Led re-architect effort of a core SaaS product to reduce platform deployment time by 2 months"
    },
    {
      title: "Project Manager",
      company: "Tesla",
      dates: "2017 - 2019",
      location: "Los Angeles, CA",
      description: "• Led a team of developers to build proprietary CRM system, optimizing sales process and increasing revenue by 24%\n• Curated a $2M business implementation project that saved $3.5M on operational inefficiencies"
    }
  ];

  const defaultEducation = [
    { 
      degree: "Bachelor of Science in Industrial Engineering", 
      institution: "University of California, Berkeley", 
      year: "2011 - 2015",
      location: "Berkeley, CA"
    }
  ];

  const defaultAchievements = [
    {
      title: "Cost Saving Of $100M",
      description: "Through efficient project management and teamwork, achieved division savings of over $100 Million in the engine assembly department"
    },
    {
      title: "Exceeded Throughput Target by 90%",
      description: "Cut loading time and fixed key security issues by successfully moving remote workers online at scale"
    }
  ];

  return (
    <div className="bg-white text-slate-900 w-full h-full overflow-hidden" style={{ 
      width: '210mm',
      height: '297mm',
      fontFamily: '"Segoe UI", -apple-system, BlinkMacSystemFont, sans-serif',
      padding: '20mm 22mm'
    }}>
      {/* Header Section */}
      <header className="border-b-3 border-slate-900 pb-4 mb-6">
        <h1 className="text-3xl font-bold tracking-tight mb-1 text-slate-900">
          {personalInfo.fullName || "Taylor Foster"}
        </h1>
        <p className="text-sm font-semibold text-slate-700 mb-2">
          {personalInfo.title || "Certified Project Management Professional"}
        </p>
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
          {(personalInfo.phoneNumber || "555-123-4567") && (
            <span className="flex items-center gap-1">
              📱 {personalInfo.phoneNumber || "555-123-4567"}
            </span>
          )}
          {(personalInfo.email || "taylor.foster@email.com") && (
            <span className="flex items-center gap-1">
              ✉️ {personalInfo.email || "taylor.foster@email.com"}
            </span>
          )}
          {(personalInfo.address || "San Francisco, CA") && (
            <span className="flex items-center gap-1">
              📍 {personalInfo.address || "San Francisco, CA"}
            </span>
          )}
        </div>
      </header>

      {/* Two-Column Layout */}
      <div className="grid grid-cols-3 gap-8">
        
        {/* Left Column (Main Content) */}
        <div className="col-span-2 space-y-5">
          {/* Summary */}
          <section>
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3 pb-1 border-b-2 border-slate-300">
              Professional Summary
            </h2>
            <p className="text-xs leading-relaxed text-slate-700">
              {summary || "Results-oriented project team leader with 5+ years of experience in project and product management, including developing, implementing and supporting complex infrastructures for fast-growing startups. Detail-oriented professional who adapts quickly to changing project requirements to meet business goals."}
            </p>
          </section>

          {/* Experience */}
          <section>
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3 pb-1 border-b-2 border-slate-300">
              Professional Experience
            </h2>
            <div className="space-y-4">
              {(experience?.length > 0 ? experience : defaultExperience).map((exp, index) => (
                <div key={index}>
                  <div className="flex justify-between items-start mb-0.5">
                    <h3 className="text-sm font-bold text-slate-900">{exp.title}</h3>
                    <p className="text-xs text-slate-600 whitespace-nowrap ml-4 font-medium">{exp.dates}</p>
                  </div>
                  <div className="flex justify-between items-start mb-1">
                    <p className="text-xs font-semibold text-slate-700">{exp.company}</p>
                    {exp.location && <p className="text-xs text-slate-600">{exp.location}</p>}
                  </div>
                  {renderDescription(exp.description)}
                </div>
              ))}
            </div>
          </section>

          {/* Projects (if any) */}
          {projects && projects.length > 0 && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3 pb-1 border-b-2 border-slate-300">
                Key Projects
              </h2>
              <div className="space-y-3">
                {projects.map((project, index) => (
                  <div key={index}>
                    <h3 className="text-sm font-bold text-slate-900">{project.name}</h3>
                    {project.technologies && (
                      <p className="text-xs text-slate-600 italic mb-1">{project.technologies}</p>
                    )}
                    {renderDescription(project.description)}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          <section>
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3 pb-1 border-b-2 border-slate-300">
              Education
            </h2>
            <div className="space-y-3">
              {(education?.length > 0 ? education : defaultEducation).map((edu, index) => (
                <div key={index}>
                  <div className="flex justify-between items-start">
                    <h3 className="text-sm font-bold text-slate-900">{edu.degree}</h3>
                    <p className="text-xs text-slate-600 whitespace-nowrap ml-4 font-medium">{edu.year}</p>
                  </div>
                  <div className="flex justify-between items-start">
                    <p className="text-xs font-semibold text-slate-700">{edu.institution}</p>
                    {edu.location && <p className="text-xs text-slate-600">{edu.location}</p>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column (Sidebar) */}
        <div className="col-span-1 space-y-5">
          {/* Skills */}
          <section>
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3 pb-1 border-b-2 border-slate-300">
              Technical Skills
            </h2>
            {renderSkills()}
          </section>

          {/* Key Achievements */}
          <section>
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3 pb-1 border-b-2 border-slate-300">
              Key Achievements
            </h2>
            <div className="space-y-3">
              {(achievements?.length > 0 ? achievements : defaultAchievements).map((achievement, index) => (
                <div key={index}>
                  <h3 className="text-xs font-bold mb-1 text-slate-900">{achievement.title}</h3>
                  <p className="text-xs leading-relaxed text-slate-700">{achievement.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Certifications */}
          {certifications && certifications.length > 0 && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3 pb-1 border-b-2 border-slate-300">
                Certifications
              </h2>
              <div className="space-y-2">
                {certifications.map((cert, index) => (
                  <div key={index}>
                    <p className="text-xs font-semibold text-slate-900">{cert.name}</p>
                    {cert.issuer && <p className="text-xs text-slate-600">{cert.issuer}</p>}
                    {cert.year && <p className="text-xs text-slate-600">{cert.year}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}