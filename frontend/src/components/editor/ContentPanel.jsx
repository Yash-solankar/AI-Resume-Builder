'use client';
import { Plus } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid'; // Import uuid

// Import all the forms we just created
import PersonalInfoForm from './forms/PersonalInfoForm';
import SummaryForm from './forms/SummaryForm';
import ExperienceForm from './forms/ExperienceForm';
import EducationForm from './forms/EducationForm';
import SkillsForm from './forms/SkillsForm';
import  CertificationsForm from './forms/CertificationsForm'
import ProjectsForm from './forms/ProjectsForm';

export default function ContentPanel({ section, updateContent, updateListContent, onAddSectionClick }) {
  if (!section) {
    return (
      <div className="p-6 text-center">
        <p className="text-slate-500">Select a section to edit its content.</p>
        <button
          onClick={onAddSectionClick}
          className="mt-4 flex items-center justify-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 hover:bg-blue-200 font-medium rounded-lg transition-all"
        >
          <Plus size={18} /> Add New Section
        </button>
      </div>
    );
  }

  // This router renders the correct form based on section.type
  const renderContentForm = () => {
    // We pass the *content* and the *update function* to the form.
    
    // For single-object content (like personalInfo, summary)
    if (section.type === 'personalInfo' || section.type === 'summary') {
      const FormComponent = {
        personalInfo: PersonalInfoForm,
        summary: SummaryForm,
      }[section.type];
      
      // We pass a helper function that knows the section ID
      const handleUpdate = (newContent) => {
        updateContent(section.id, newContent);
      };
      
      return <FormComponent content={section.content} updateContent={handleUpdate} />;
    }
    
    // For array-based content (like experience, education)
    if (Array.isArray(section.content)) {
      const FormComponent = {
        experience: ExperienceForm,
        education: EducationForm,
        skills: SkillsForm,
        certifications: CertificationsForm,
        projects: ProjectsForm,
        // ...etc
      }[section.type];

      if (!FormComponent) {
        return <p className="p-6 text-red-500">No content editor for this list section type yet.</p>;
      }
      
      // We pass a helper function that knows the section ID
      const handleListUpdate = (newList) => {
        updateListContent(section.id, newList);
      };
      
      return <FormComponent content={section.content} updateListContent={handleListUpdate} />;
    }

    return <p className="p-6">No content editor for this section type yet.</p>;
  };

  return (
    <div className="h-full">
      <div className="p-6 border-b border-slate-200">
        <h3 className="text-xl font-bold text-slate-900">{section.name} Content</h3>
        <p className="text-sm text-slate-500">Edit the details for this section.</p>
      </div>
      <div className="p-6">
        {renderContentForm()}
      </div>
      <div className="p-6 border-t border-slate-200 bg-slate-50">
        <button
          onClick={onAddSectionClick}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-100 text-blue-700 hover:bg-blue-200 font-medium rounded-lg transition-all"
        >
          <Plus size={18} /> Add New Section
        </button>
      </div>
    </div>
  );
}