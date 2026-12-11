import PersonalInfoSection from './sections/PersonalInfoSection';
import SummarySection from './sections/SummarySection';
import ExperienceSection from './sections/ExperienceSection';
import EducationSection from './sections/EducationSection';
import SkillsSection from './sections/SkillsSection';
import CertificationsSection from './sections/CertificationsSection';
import ProjectsSection from './sections/ProjectsSection'
// ... import other section components as you create them

// Map section types to their rendering component
const componentMap = {
  personalInfo: PersonalInfoSection,
  summary: SummarySection,
  experience: ExperienceSection,
  education: EducationSection,
  skills: SkillsSection,
  certifications: CertificationsSection,
  projects: ProjectsSection,
  // projects: ProjectsSection,
  // ... etc.
};

export default function ResumeSection({ section, globalSettings, onClick, isSelected, isPreviewMode }) {
  const Component = componentMap[section.type];

  if (!Component) {
    return (
      <div className="border border-dashed border-red-500 p-4 my-2 text-red-500">
        Error: Unknown section type: {section.type}
      </div>
    );
  }

  // Add a wrapper to handle clicks and show a selection outline
  let wrapperClasses = 'my-4 transition-all rounded-md'; 
  if (!isPreviewMode) {
    // Apply interactive styles only if NOT in preview mode
    wrapperClasses += isSelected 
      ? ' outline-2 outline-dashed outline-blue-500 outline-offset-4 ring-2 ring-blue-500' 
      : ' cursor-pointer hover:outline-2 hover:outline-dashed hover:outline-gray-300';
  }

  return (
    <div 
      className={wrapperClasses} 
      // --- UPDATE: Conditionally apply onClick ---
      onClick={!isPreviewMode ? onClick : undefined} 
    >
      <Component 
        content={section.content} 
        settings={section.settings} 
        globalSettings={globalSettings} 
      />
    </div>
  );
}