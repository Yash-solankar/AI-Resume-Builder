'use client';
import { v4 as uuidv4 } from 'uuid';
import { Plus, Trash2, Eye, EyeOff } from 'lucide-react';
// We won't use RichTextInput here unless you add a description field later

export default function EducationForm({ content, updateListContent }) {
  const educationEntries = Array.isArray(content) ? content : [];

  // Generic handler for text inputs and toggles
  const handleChange = (index, field, value) => {
    const newList = educationEntries.map((item, i) =>
      i === index ? { ...item, [field]: value } : item
    );
    updateListContent(newList);
  };

  // Toggle the hidden state
  const toggleHidden = (index) => {
    handleChange(index, 'hidden', !educationEntries[index].hidden);
  };

  const addEducation = () => {
    const newItem = {
      id: uuidv4(),
      degree: '',
      institution: '',
      location: '',
      date: '',
      gpa: '',
      hidden: false
    };
    // Add new item at the beginning
    updateListContent([newItem, ...educationEntries]);
  };

  const removeEducation = (index) => {
    const newList = educationEntries.filter((_, i) => i !== index);
    updateListContent(newList);
  };

  return (
    <div className="space-y-6">
      <button
        onClick={addEducation}
        className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 hover:bg-blue-100 font-medium rounded-lg transition-all border border-blue-200"
      >
        <Plus size={18} /> Add Education
      </button>

      {educationEntries.map((edu, index) => (
        <div
          key={edu.id}
          className={`p-4 rounded-lg border space-y-4 ${
            edu.hidden
              ? 'bg-slate-100 border-slate-300 opacity-70'
              : 'bg-slate-50 border-slate-200'
          }`}
        >
          {/* Header with controls */}
          <div className="flex justify-between items-center">
            <h4 className={`text-sm font-semibold ${edu.hidden ? 'text-slate-500' : 'text-slate-600'}`}>
              Entry {index + 1} {edu.hidden ? '(Hidden)' : ''}
            </h4>
            <div className="flex gap-1">
              <button
                onClick={() => toggleHidden(index)}
                className={`p-1 rounded-md ${
                  edu.hidden
                    ? 'text-slate-500 hover:bg-slate-200'
                    : 'text-blue-600 hover:bg-blue-100'
                }`}
                title={edu.hidden ? 'Show this entry' : 'Hide this entry'}
              >
                {edu.hidden ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
              
              <button
                onClick={() => removeEducation(index)}
                className="p-1 text-red-500 hover:bg-red-100 rounded-md"
                title="Delete this entry"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>

          {/* Form Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormInput label="Degree / Certificate" name="degree" value={edu.degree} onChange={(e) => handleChange(index, 'degree', e.target.value)} placeholder="e.g., B.S. in Computer Science" />
            <FormInput label="Institution" name="institution" value={edu.institution} onChange={(e) => handleChange(index, 'institution', e.target.value)} placeholder="e.g., Stanford University" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormInput label="Location" name="location" value={edu.location} onChange={(e) => handleChange(index, 'location', e.target.value)} placeholder="e.g., Stanford, CA" />
            <FormInput label="Date(s)" name="date" value={edu.date} onChange={(e) => handleChange(index, 'date', e.target.value)} placeholder="e.g., 2015 - 2019 or Graduated May 2019" />
          </div>
          <div>
            <FormInput 
              label="GPA (Optional)" 
              name="gpa" 
              value={edu.gpa} 
              onChange={(e) => handleChange(index, 'gpa', e.target.value)} 
              placeholder="e.g., 3.8/4.0" 
            />
          </div>
          {/* Optional Description field could go here later */}
        </div>
      ))}
    </div>
  );
}

// Reusable input component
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