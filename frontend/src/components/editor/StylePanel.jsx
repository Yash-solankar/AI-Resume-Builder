'use client';
// Import the new style form
import PersonalInfoSettings from './styles/PersonalInfoSettings';
import ExperienceSettings from './styles/ExperienceSettings';
import EducationSettings from './styles/EducationSettings';
import CertificationsSettings from './styles/CertificationsSettings';
import ProjectsSettings from './styles/ProjectsSettings';
import SkillsSettings from './styles/SkillsSettings'; // <-- Import SkillsSettings

// Import the new control
import { SliderControl } from './styles/StyleControls';

// A component for Global settings (fonts, margins, etc.)
// We'll wrap this in the new card style too.
const GlobalStyleSettings = ({ settings, onChange }) => {
  
  const handleChange = (e) => {
    onChange({ ...settings, [e.target.name]: e.target.value });
  };
  
  // Handle slider change which passes value directly
  const handleSliderChange = (value) => {
    onChange({ ...settings, fontSize: value });
  };

  return (
    // The content no longer needs wrappers, as the card provides padding
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Font Family</label>
        <select
          name="fontFamily"
          value={settings.fontFamily}
          onChange={handleChange}
          className="w-full px-4 py-2 bg-slate-50 text-slate-900 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value='"Segoe UI", -apple-system, BlinkMacSystemFont, sans-serif'>Segoe UI (Default)</option>
          <option value='"Inter", -apple-system, BlinkMacSystemFont, sans-serif'>Inter</option>
          <option value='"Roboto", "Helvetica Neue", Arial, sans-serif'>Roboto</option>
          <option value='"Times New Roman", Times, serif'>Times New Roman</option>
          <option value='"Georgia", serif'>Georgia</option>
        </select>
      </div>
      
      <div className="bg-white p-3 rounded-lg border border-slate-200/75">
        <SliderControl
          label="Base Font Size"
          value={settings.fontSize || '10pt'}
          unit="pt"
          onChange={handleSliderChange}
          min={8} max={14} step={1}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Page Margins</label>
        <input
          type="text"
          name="pageMargins"
          value={settings.pageMargins}
          onChange={handleChange}
          placeholder="e.g., 20mm"
          className="w-full px-4 py-2 bg-slate-50 text-slate-900 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      {/* We can add Colors, etc. here */}
    </div>
  );
};


export default function StylePanel({ section, globalSettings, onSectionSettingsChange, onGlobalSettingsChange }) {
  
  // This router renders the correct style form for the selected section
  const renderStyleForm = () => {
    if (!section) return (
      <div className="p-6 text-center text-slate-500">
        Click a section in the preview to see its style options.
      </div>
    );

    let FormComponent;
    switch (section.type) {
      case 'personalInfo':
        FormComponent = PersonalInfoSettings;
        break;
      case 'experience':
        FormComponent = ExperienceSettings;
        break;
      case 'education': // <-- Added missing Education case from previous steps
         FormComponent = EducationSettings;
         break;
      case 'certifications':
        FormComponent = CertificationsSettings;
        break;
      case 'projects': 
        FormComponent = ProjectsSettings;
        break;
      case 'skills': // <-- ADD THIS CASE
        FormComponent = SkillsSettings;
        break;
      // ... rest of the switch statement (Summary needs settings too eventually)
      default:
        return (
          <div className="bg-white rounded-2xl shadow border border-slate-200 p-6">
            <p className="text-slate-500">No style editor for this section.</p>
          </div>
        );
    }

    return (
      // This is the new wrapper from image_31b0c7.png
      <div className="bg-white rounded-2xl shadow border border-slate-200 overflow-hidden">
        {/* Highlighted main heading */}
        <h3 className="text-lg font-bold text-slate-800 p-6">
          {section.name} Settings
        </h3>
        {/* Form content with padding and a top border */}
        <div className="p-6 border-t border-slate-200">
          <FormComponent
            settings={section.settings}
            onSettingsChange={onSectionSettingsChange}
            sectionId={section.id}
          />
        </div>
      </div>
    );
  };

  return (
    // Add padding to the whole panel to create space *between* the cards
    <div className="h-full p-4 space-y-4 overflow-y-auto bg-slate-50/50"> 
      
      {/* --- Global Settings (Always visible) --- */}
      {/* Wrap this in the new card style */}
      <div className="bg-white rounded-2xl shadow border border-slate-200 overflow-hidden">
        {/* Highlighted main heading */}
        <h3 className="text-lg font-bold text-slate-800 p-6">
          Global Styles
        </h3>
        {/* Form content with padding and a top border */}
        <div className="p-6 border-t border-slate-200">
          <GlobalStyleSettings 
            settings={globalSettings} 
            onChange={onGlobalSettingsChange} 
          />
        </div>
      </div>
      
      {/* --- Section-Specific Settings (Dynamic) --- */}
      {/* This will now render a full card with a title */}
      {renderStyleForm()}
    </div>
  );
}
