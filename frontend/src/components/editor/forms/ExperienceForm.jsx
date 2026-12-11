'use client';
import { v4 as uuidv4 } from 'uuid';
import { Plus, Trash2, Eye, EyeOff } from 'lucide-react'; // Import Eye icons
import RichTextInput from '@/components/ui/RichTextInput'; // Import the Quill editor

export default function ExperienceForm({ content, updateListContent }) {
  // content is the array of experience entries
  const experiences = Array.isArray(content) ? content : [];

  // Generic handler for text inputs and toggles
  const handleChange = (index, field, value) => {
    const newList = experiences.map((item, i) =>
      i === index ? { ...item, [field]: value } : item
    );
    updateListContent(newList);
  };

  // Specific handler for the Rich Text Editor
  const handleDescriptionChange = (index, htmlContent) => {
    handleChange(index, 'description', htmlContent);
  };

  // Toggle the hidden state
  const toggleHidden = (index) => {
    handleChange(index, 'hidden', !experiences[index].hidden);
  };

  const addExperience = () => {
    const newItem = {
      id: uuidv4(),
      title: '',
      company: '',
      location: '',
      dates: '',
      description: '',
      hidden: false // Default to visible
    };
    // Add the new item *at the beginning* for chronological order editing
    updateListContent([newItem, ...experiences]); 
  };

  const removeExperience = (index) => {
    const newList = experiences.filter((_, i) => i !== index);
    updateListContent(newList);
  };

  return (
    <div className="space-y-6">
      {/* Button to add new experience goes first now */}
      <button
        onClick={addExperience}
        className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 hover:bg-blue-100 font-medium rounded-lg transition-all border border-blue-200"
      >
        <Plus size={18} /> Add Experience
      </button>

      {/* Map through existing experiences */}
      {experiences.map((exp, index) => (
        <div 
          key={exp.id} 
          className={`p-4 rounded-lg border space-y-4 ${
            exp.hidden 
              ? 'bg-slate-100 border-slate-300 opacity-70' // Style hidden items differently
              : 'bg-slate-50 border-slate-200'
          }`}
        >
          {/* Header with controls */}
          <div className="flex justify-between items-center">
            <h4 className={`text-sm font-semibold ${exp.hidden ? 'text-slate-500' : 'text-slate-600'}`}>
              Entry {index + 1} {exp.hidden ? '(Hidden)' : ''}
            </h4>
            <div className="flex gap-1">
              {/* Hide/Show Button */}
              <button
                onClick={() => toggleHidden(index)}
                className={`p-1 rounded-md ${
                  exp.hidden 
                    ? 'text-slate-500 hover:bg-slate-200' 
                    : 'text-blue-600 hover:bg-blue-100'
                }`}
                title={exp.hidden ? 'Show this entry' : 'Hide this entry'}
              >
                {exp.hidden ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
              {/* Delete Button */}
              <button
                onClick={() => removeExperience(index)}
                className="p-1 text-red-500 hover:bg-red-100 rounded-md"
                title="Delete this entry"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
          
          {/* Form Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormInput label="Job Title" name="title" value={exp.title} onChange={(e) => handleChange(index, 'title', e.target.value)} />
            <FormInput label="Company" name="company" value={exp.company} onChange={(e) => handleChange(index, 'company', e.target.value)} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormInput label="Location" name="location" value={exp.location} onChange={(e) => handleChange(index, 'location', e.target.value)} placeholder="e.g., San Francisco, CA" />
            <FormInput label="Dates" name="dates" value={exp.dates} onChange={(e) => handleChange(index, 'dates', e.target.value)} placeholder="e.g., Jan 2020 - Present" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
            {/* Use RichTextInput for description */}
            <RichTextInput
              value={exp.description}
              onChange={(htmlContent) => handleDescriptionChange(index, htmlContent)}
              placeholder="• Describe your responsibilities and achievements..."
            />
          </div>
        </div>
      ))}
    </div>
  );
}

// Reusable input component (can be moved to a shared UI file later)
const FormInput = ({ label, name, value, onChange, placeholder, type = 'text' }) => (
  <div>
    <label className="block text-sm font-medium text-slate-700 mb-1">
      {label}
    </label>
    <input
      type={type}
      name={name}
      value={value || ''}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full px-4 py-2 bg-white text-slate-900 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>
);