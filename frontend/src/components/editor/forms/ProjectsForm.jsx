'use client';
import { v4 as uuidv4 } from 'uuid';
import { Plus, Trash2, Eye, EyeOff, Link } from 'lucide-react';
import RichTextInput from '@/components/ui/RichTextInput';

// Reusable input component
const FormInput = ({ label, name, value, onChange, placeholder, type = 'text', icon = null, iconPosition = 'left' }) => (
  <div>
    {label && <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>}
    <div className="relative">
      {icon && iconPosition === 'left' && <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">{icon}</div>}
      <input
        type={type}
        name={name}
        value={value || ''}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full px-4 py-2 bg-white text-slate-900 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${iconPosition === 'left' ? 'pl-10' : ''} ${iconPosition === 'right' ? 'pr-10' : ''}`}
      />
      {icon && iconPosition === 'right' && <div className="absolute inset-y-0 right-0 pr-3 flex items-center">{icon}</div>}
    </div>
  </div>
);


export default function ProjectsForm({ content, updateListContent }) {
  const projects = Array.isArray(content) ? content : [];

  const handleChange = (index, field, value) => {
    const newList = projects.map((item, i) =>
      i === index ? { ...item, [field]: value } : item
    );
    updateListContent(newList);
  };

  const handleDescriptionChange = (index, htmlContent) => {
    handleChange(index, 'description', htmlContent);
  };

  const toggleHidden = (index) => {
    handleChange(index, 'hidden', !projects[index].hidden);
  };

  const addProject = () => {
    const newItem = {
      id: uuidv4(),
      name: '',       // Project title
      link: '',       // Link from title
      subtitle: '',   // Sub title
      startDate: '',  // Start Date
      endDate: '',    // End Date
      description: '',// Description
      hidden: false,
    };
    updateListContent([newItem, ...projects]); 
  };

  const removeProject = (index) => {
    const newList = projects.filter((_, i) => i !== index);
    updateListContent(newList);
  };

  return (
    <div className="space-y-6">
      <button
        onClick={addProject}
        className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 hover:bg-blue-100 font-medium rounded-lg transition-all border border-blue-200"
      >
        <Plus size={18} /> Add Project
      </button>

      {projects.map((project, index) => (
        <div 
          key={project.id} 
          className={`p-4 rounded-lg border space-y-4 ${
            project.hidden 
              ? 'bg-slate-100 border-slate-300 opacity-70' 
              : 'bg-slate-50 border-slate-200'
          }`}
        >
          {/* Header with controls */}
          <div className="flex justify-between items-center">
            <h4 className={`text-sm font-semibold ${project.hidden ? 'text-slate-500' : 'text-slate-600'}`}>
              Entry {index + 1} {project.hidden ? '(Hidden)' : ''}
            </h4>
            <div className="flex gap-1">
              <button
                onClick={() => toggleHidden(index)}
                className={`p-1 rounded-md ${
                  project.hidden 
                    ? 'text-slate-500 hover:bg-slate-200' 
                    : 'text-blue-600 hover:bg-blue-100'
                }`}
                title={project.hidden ? 'Show this entry' : 'Hide this entry'}
              >
                {project.hidden ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
              <button
                onClick={() => removeProject(index)}
                className="p-1 text-red-500 hover:bg-red-100 rounded-md"
                title="Delete this entry"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
          
          {/* Form Fields from image_328317.png */}
          <FormInput 
            label="Project title"
            name="name" 
            value={project.name} 
            onChange={(e) => handleChange(index, 'name', e.target.value)}
            placeholder="Enter Project title"
            icon={<Link size={16} className="text-slate-400" />}
            iconPosition="right"
          />
          <FormInput 
            label="Sub title"
            name="subtitle" 
            value={project.subtitle} 
            onChange={(e) => handleChange(index, 'subtitle', e.target.value)}
            placeholder="Enter sub title" 
          />
          <div className="grid grid-cols-2 gap-4">
            <FormInput 
              label="Start Date"
              name="startDate" 
              value={project.startDate} 
              onChange={(e) => handleChange(index, 'startDate', e.target.value)}
              placeholder="MM/YYYY" 
            />
            <FormInput 
              label="End Date"
              name="endDate" 
              value={project.endDate} 
              onChange={(e) => handleChange(index, 'endDate', e.target.value)}
              placeholder="MM/YYYY or Present" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
            <RichTextInput
              value={project.description}
              onChange={(htmlContent) => handleDescriptionChange(index, htmlContent)}
              placeholder="Describe the project and its outcomes..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Project Link (optional)</label>
            <FormInput 
              name="link" 
              value={project.link} 
              onChange={(e) => handleChange(index, 'link', e.target.value)}
              placeholder="https://github.com/..." 
              icon={<Link size={16} className="text-slate-400" />}
              iconPosition="left"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
