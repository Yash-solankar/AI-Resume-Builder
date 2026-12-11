'use client';
import { v4 as uuidv4 } from 'uuid';
import { Plus, Trash2, Eye, EyeOff, Link } from 'lucide-react';
import RichTextInput from '@/components/ui/RichTextInput';

export default function CertificationsForm({ content, updateListContent }) {
  // content is the array of certificate entries
  const certificates = Array.isArray(content) ? content : [];

  // Generic handler for text inputs and toggles
  const handleChange = (index, field, value) => {
    const newList = certificates.map((item, i) =>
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
    handleChange(index, 'hidden', !certificates[index].hidden);
  };

  const addCertificate = () => {
    const newItem = {
      id: uuidv4(),
      name: '',
      link: '',
      description: '',
      hidden: false,
    };
    // Add the new item *at the beginning* for easy access
    updateListContent([newItem, ...certificates]); 
  };

  const removeCertificate = (index) => {
    const newList = certificates.filter((_, i) => i !== index);
    updateListContent(newList);
  };

  return (
    <div className="space-y-6">
      <button
        onClick={addCertificate}
        className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 hover:bg-blue-100 font-medium rounded-lg transition-all border border-blue-200"
      >
        <Plus size={18} /> Add Certificate
      </button>

      {certificates.map((cert, index) => (
        <div 
          key={cert.id} 
          className={`p-4 rounded-lg border space-y-4 ${
            cert.hidden 
              ? 'bg-slate-100 border-slate-300 opacity-70' 
              : 'bg-slate-50 border-slate-200'
          }`}
        >
          {/* Header with controls */}
          <div className="flex justify-between items-center">
            <h4 className={`text-sm font-semibold ${cert.hidden ? 'text-slate-500' : 'text-slate-600'}`}>
              Entry {index + 1} {cert.hidden ? '(Hidden)' : ''}
            </h4>
            <div className="flex gap-1">
              <button
                onClick={() => toggleHidden(index)}
                className={`p-1 rounded-md ${
                  cert.hidden 
                    ? 'text-slate-500 hover:bg-slate-200' 
                    : 'text-blue-600 hover:bg-blue-100'
                }`}
                title={cert.hidden ? 'Show this entry' : 'Hide this entry'}
              >
                {cert.hidden ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
              <button
                onClick={() => removeCertificate(index)}
                className="p-1 text-red-500 hover:bg-red-100 rounded-md"
                title="Delete this entry"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
          
          {/* Form Fields from image_2644b9.png */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Certificate</label>
            <FormInput 
              name="name" 
              value={cert.name} 
              onChange={(e) => handleChange(index, 'name', e.target.value)}
              placeholder="Enter certificate name" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Certificate Link</label>
            <FormInput 
              name="link" 
              value={cert.link} 
              onChange={(e) => handleChange(index, 'link', e.target.value)}
              placeholder="e.g., https://example.com/cert/123"
              icon={<Link size={16} className="text-slate-400" />}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Additional information</label>
            <RichTextInput
              value={cert.description}
              onChange={(htmlContent) => handleDescriptionChange(index, htmlContent)}
              placeholder="e.g., Level 1 and 2..."
            />
          </div>
        </div>
      ))}
    </div>
  );
}

// Reusable input component (can be moved to a shared UI file)
const FormInput = ({ label, name, value, onChange, placeholder, type = 'text', icon = null }) => (
  <div className="relative">
    {icon && <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">{icon}</div>}
    <input
      type={type}
      name={name}
      value={value || ''}
      onChange={onChange}
      placeholder={placeholder}
      className={`w-full px-4 py-2 bg-white text-slate-900 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${icon ? 'pl-10' : ''}`}
    />
  </div>
);