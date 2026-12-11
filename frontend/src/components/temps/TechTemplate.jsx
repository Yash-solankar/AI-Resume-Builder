export default function TechTemplate({ data }) {
    const { personalInfo, summary, experience, education, skills, projects } = data;
  
    return (
      <div className="bg-gray-900 text-gray-200 p-8 font-mono shadow-lg border border-gray-700">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-green-400">
              {personalInfo.fullName || "Maria Garcia"}
            </h1>
            <p className="text-lg text-gray-400 mt-1">{personalInfo.title || "Full Stack Developer"}</p>
          </div>
          <div className="text-right text-xs">
            <p>{personalInfo.email || "maria.garcia@email.dev"}</p>
            <p>{personalInfo.phoneNumber || "(123) 456-7890"}</p>
            <p>{personalInfo.link || "github.com/mariag"}</p>
          </div>
        </div>
  
        {/* Summary */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-green-400">// Professional Summary</h2>
          <p className="text-sm leading-relaxed mt-2 text-gray-300">
            {summary || "Innovative Full Stack Developer with 5+ years of experience in building and maintaining scalable web applications. Proficient in JavaScript frameworks and cloud technologies. Eager to tackle complex problems and contribute to a high-performing team."}
          </p>
        </div>
        
        {/* Skills */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-green-400">// Core Technologies</h2>
          <div className="flex flex-wrap gap-2 mt-2">
            {(skills || "React, Node.js, Python, AWS, Docker, PostgreSQL, TypeScript").split(',').map((skill, i) => (
              <span key={i} className="bg-gray-700 text-green-300 text-xs font-medium px-3 py-1 rounded-full">{skill.trim()}</span>
            ))}
          </div>
        </div>
  
        {/* Experience */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-green-400">// Work Experience</h2>
          {(experience?.length > 0 ? experience : [
            { title: "Senior Software Engineer", company: "Data Systems", dates: "2021 - Present", description: "Architected and implemented a microservices-based backend that improved API response times by 50%. Mentored junior developers on best practices." }
          ]).map((exp, index) => (
            <div key={index} className="mt-3">
              <h3 className="text-md font-semibold text-white">{exp.title} @ {exp.company}</h3>
              <p className="text-xs text-gray-500">{exp.dates}</p>
              <p className="text-sm mt-1 text-gray-300">{exp.description}</p>
            </div>
          ))}
        </div>
        
        {/* Projects */}
         <div className="mb-6">
          <h2 className="text-lg font-bold text-green-400">// Projects</h2>
          {(projects?.length > 0 ? projects : [
            { name: "CodeStream", technologies: "React, GraphQL, Go", description: "A real-time collaborative coding platform. Implemented the live-sharing feature using WebSockets." }
          ]).map((proj, index) => (
             <div key={index} className="mt-3">
              <h3 className="text-md font-semibold text-white">{proj.name} <span className="text-xs text-gray-500">({proj.technologies})</span></h3>
              <p className="text-sm mt-1 text-gray-300">{proj.description}</p>
            </div>
          ))}
        </div>
  
        {/* Education */}
        <div>
          <h2 className="text-lg font-bold text-green-400">// Education</h2>
          {(education?.length > 0 ? education : [
            { degree: "B.S. in Software Engineering", institution: "State Institute of Technology", year: "2018" }
          ]).map((edu, index) => (
            <div key={index} className="mt-2">
              <h3 className="text-md font-semibold text-white">{edu.degree}</h3>
              <p className="text-sm text-gray-400">{edu.institution} - {edu.year}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }
  