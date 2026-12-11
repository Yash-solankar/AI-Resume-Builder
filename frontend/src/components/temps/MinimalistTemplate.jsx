export default function MinimalistTemplate({ data }) {
    const { personalInfo, summary, experience, education, skills } = data;
  
    return (
      <div className="bg-white text-gray-700 p-10 font-light tracking-wide shadow-lg border">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-thin uppercase tracking-widest text-gray-800">
            {personalInfo.fullName || "Alex Johnson"}
          </h1>
          <p className="text-md mt-3 text-gray-500">
            {personalInfo.email || "alex.johnson@email.com"}
            <span className="mx-2">·</span>
            {personalInfo.phoneNumber || "(123) 456-7890"}
          </p>
        </div>
  
        {/* Section Divider */}
        <div className="border-t border-gray-200 my-8"></div>
  
        {/* Experience */}
        <div className="mb-8">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-4">
            Experience
          </h2>
          {(experience?.length > 0 ? experience : [
            { title: "Product Designer", company: "Simple Designs", dates: "2020 - Present", description: "Designed user-centric interfaces for mobile and web applications. Focused on simplicity and usability to enhance user engagement." },
            { title: "Junior Designer", company: "Creative Firm", dates: "2018 - 2020", description: "Assisted in the creation of branding materials and digital assets for various clients." }
          ]).map((exp, index) => (
            <div key={index} className="mb-4 grid grid-cols-4 gap-4">
              <div className="col-span-1 text-sm text-gray-500">{exp.dates}</div>
              <div className="col-span-3">
                <h3 className="text-md font-medium text-gray-800">{exp.title}</h3>
                <p className="text-sm text-gray-600">{exp.company}</p>
              </div>
            </div>
          ))}
        </div>
        
        {/* Education */}
        <div className="mb-8">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-4">
            Education
          </h2>
          {(education?.length > 0 ? education : [
            { degree: "Bachelor of Arts, Visual Communication", institution: "State University", year: "2018" }
          ]).map((edu, index) => (
             <div key={index} className="grid grid-cols-4 gap-4">
              <div className="col-span-1 text-sm text-gray-500">{edu.year}</div>
              <div className="col-span-3">
                <h3 className="text-md font-medium text-gray-800">{edu.degree}</h3>
                <p className="text-sm text-gray-600">{edu.institution}</p>
              </div>
            </div>
          ))}
        </div>
  
         {/* Skills */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-4">
            Skills
          </h2>
          <p className="text-sm leading-relaxed">
            {skills || "User Interface Design, Prototyping, Wireframing, User Research, Figma, Sketch"}
          </p>
        </div>
      </div>
    );
  }
  