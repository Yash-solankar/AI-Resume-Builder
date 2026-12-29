import PersonalInfoSection from './sections/PersonalInfoSection';
import SummarySection from './sections/SummarySection';
import ExperienceSection from './sections/ExperienceSection';
import EducationSection from './sections/EducationSection';
import SkillsSection from './sections/SkillsSection';
import CertificationsSection from './sections/CertificationsSection';
import ProjectsSection from './sections/ProjectsSection';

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
  isPreviewMode,
}) {

  const Component = componentMap[section.type];

  const compactMode =
    globalSettings.compactMode === true;

  if (!Component) {
    return (
      <div className="border border-dashed border-red-500 text-red-500 p-2">
        Unknown section: {section.type}
      </div>
    );
  }

  let wrapperClasses =
    'flow-root transition-all rounded-md w-full min-w-0 max-w-full';

  if (compactMode) {
    wrapperClasses += `
      my-1
      [&_.mb-3]:!mb-1
      [&_.mb-4]:!mb-1
      [&_.mb-6]:!mb-2
      [&_.mt-3]:!mt-1
      [&_.mt-4]:!mt-1
      [&_p]:!leading-[1.2]
      [&_li]:!leading-[1.2]
      [&_h2]:!text-[11pt]
    `;
  } else {
    wrapperClasses += ' my-4';
  }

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