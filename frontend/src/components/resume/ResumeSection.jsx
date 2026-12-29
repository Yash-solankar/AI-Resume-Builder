import PersonalInfoSection from './sections/PersonalInfoSection';
import SummarySection from './sections/SummarySection';
import ExperienceSection from './sections/ExperienceSection';
import EducationSection from './sections/EducationSection';
import SkillsSection from './sections/SkillsSection';
import CertificationsSection from './sections/CertificationsSection';
import ProjectsSection from './sections/ProjectsSection';


// Map section types to their respective components
const componentMap = {
  personalInfo: PersonalInfoSection,
  summary: SummarySection,
  experience: ExperienceSection,
  education: EducationSection,
  skills: SkillsSection,
  certifications: CertificationsSection,
  projects: ProjectsSection,
};


export default function ResumeSection({
  section,
  globalSettings,
  onClick,
  isSelected,
  isPreviewMode
}) {

  const Component = componentMap[section.type];

  if (!Component) {

    return (

      <div className="border border-dashed border-red-500 p-4 my-2 text-red-500">

        Error: Unknown section type: {section.type}

      </div>

    );

  }


  // Constrain section width within resume
  let wrapperClasses =
    'my-4 transition-all rounded-md w-full min-w-0 max-w-full';

  if (!isPreviewMode) {

    wrapperClasses += isSelected

      ? ' outline-2 outline-dashed outline-blue-500 outline-offset-4 ring-2 ring-blue-500'

      : ' cursor-pointer hover:outline-2 hover:outline-dashed hover:outline-gray-300';

  }


  return (

    <div
      className={wrapperClasses}
      style={{
        minWidth: 0,
        maxWidth: '100%',
        overflowWrap: 'anywhere',
        boxSizing: 'border-box',
      }}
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