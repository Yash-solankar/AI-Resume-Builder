'use client';

import React from 'react';
import { Plus, Trash2 } from 'lucide-react';

// Simple inline components (no external dependencies)
const Button = ({ children, onClick, variant = 'primary', className = '' }) => {
  const baseStyle = 'inline-flex items-center justify-center rounded-lg font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-200 px-4 py-2';
  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'bg-gray-200 text-gray-700 hover:bg-gray-300',
  };

  return (
    <button onClick={onClick} className={`${baseStyle} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

const IconButton = ({ children, onClick }) => (
  <button
    onClick={onClick}
    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all"
  >
    {children}
  </button>
);

const Card = ({ children, className = '' }) => {
  return (
    <div className={`rounded-xl shadow-sm border border-gray-200 bg-white p-6 ${className}`}>
      {children}
    </div>
  );
};

const Input = ({ name, value, onChange, placeholder, type = 'text', className = '' }) => (
  <input
    type={type}
    name={name}
    value={value || ''}
    onChange={onChange}
    placeholder={placeholder}
    className={`block w-full rounded-lg border text-gray-600 border-gray-300 px-4 py-2.5 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:ring-opacity-20 outline-none transition-all ${className}`}
  />
);

const Textarea = ({ name, value, onChange, placeholder, rows = 3, className = '' }) => (
  <textarea
    name={name}
    value={value || ''}
    onChange={onChange}
    placeholder={placeholder}
    rows={rows}
    className={`block w-full rounded-lg border text-gray-700     border-gray-300 px-4 py-2.5 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:ring-opacity-20 outline-none transition-all resize-none ${className}`}
  />
);

// Default values for dynamic sections
const DYNAMIC_SECTION_DEFAULTS = {
  experience: {
    title: '',
    company: '',
    dates: '',
    description: ''
  },
  projects: {
    name: '',
    technologies: '',
    description: ''
  },
  education: {
    degree: '',
    institution: '',
    year: '',
    description: ''
  },
  publications: {
    title: '',
    authors: '',
    year: ''
  }
};

// Reusable sub-component for dynamic sections
const DynamicSection = ({ title, fieldName, data, setData }) => {
  const handleListChange = (index, e) => {
    const { name, value } = e.target;
    const newList = [...data];
    newList[index][name] = value;
    setData(prev => ({ ...prev, [fieldName]: newList }));
  };

  const addListItem = () => {
    const newItem = DYNAMIC_SECTION_DEFAULTS[fieldName];
    if (newItem) {
      setData(prev => ({ ...prev, [fieldName]: [...(prev[fieldName] || []), { ...newItem }] }));
    }
  };

  const removeListItem = (index) => {
    const newList = data.filter((_, i) => i !== index);
    setData(prev => ({ ...prev, [fieldName]: newList }));
  };

  return (
    <Card>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-gray-900">{title}</h3>
        <Button onClick={addListItem} variant="secondary">
          <Plus size={18} className="mr-2" /> Add {title}
        </Button>
      </div>
      
      {data.length === 0 ? (
        <div className="text-center py-8 text-gray-400">
          <p>No {title.toLowerCase()} added yet. Click "Add {title}" to get started.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {data.map((item, index) => (
            <div key={index} className="space-y-4 p-5 bg-gray-50 rounded-lg relative border border-gray-200">
              <div className="flex justify-between items-start mb-3">
                <span className="text-sm font-semibold text-gray-500">Entry {index + 1}</span>
                <IconButton onClick={() => removeListItem(index)}>
                  <Trash2 size={16} />
                </IconButton>
              </div>
              
              {Object.keys(item).map(key => {
                const Component = key === 'description' ? Textarea : Input;
                const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
                
                return (
                  <div key={key}>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      {label}
                    </label>
                    <Component
                      name={key}
                      value={item[key]}
                      onChange={(e) => handleListChange(index, e)}
                      placeholder={`Enter ${label.toLowerCase()}...`}
                    />
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};

// Main form component
const ResumeForm = ({ data, setData }) => {
  const handlePersonalInfoChange = (e) => {
    const { name, value } = e.target;
    setData(prev => ({ ...prev, personalInfo: { ...prev.personalInfo, [name]: value } }));
  };

  const handleSimpleChange = (e) => {
    const { name, value } = e.target;
    setData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="space-y-6">
      {/* Personal Information */}
      <Card>
        <h3 className="text-xl font-bold text-gray-900 mb-5">Personal Information</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
            <Input
              name="fullName"
              value={data.personalInfo.fullName}
              onChange={handlePersonalInfoChange}
              placeholder="John Doe"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
            <Input
              name="email"
              type="email"
              value={data.personalInfo.email}
              onChange={handlePersonalInfoChange}
              placeholder="john@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number</label>
            <Input
              name="phoneNumber"
              value={data.personalInfo.phoneNumber}
              onChange={handlePersonalInfoChange}
              placeholder="+1 (555) 123-4567"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Address</label>
            <Input
              name="address"
              value={data.personalInfo.address}
              onChange={handlePersonalInfoChange}
              placeholder="City, State"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1.5">LinkedIn / Portfolio</label>
            <Input
              name="link"
              value={data.personalInfo.link}
              onChange={handlePersonalInfoChange}
              placeholder="https://linkedin.com/in/johndoe"
            />
          </div>
        </div>
      </Card>

      {/* Professional Summary */}
      <Card>
        <h3 className="text-xl font-bold text-gray-900 mb-5">Professional Summary</h3>
        <Textarea
          name="summary"
          value={data.summary}
          onChange={handleSimpleChange}
          placeholder="Write a brief summary of your professional background, key skills, and career objectives..."
          rows={5}
        />
      </Card>

      {/* Dynamic Sections */}
      <DynamicSection title="Work Experience" fieldName="experience" data={data.experience} setData={setData} />
      <DynamicSection title="Projects" fieldName="projects" data={data.projects} setData={setData} />
      <DynamicSection title="Education" fieldName="education" data={data.education} setData={setData} />
      <DynamicSection title="Publications" fieldName="publications" data={data.publications} setData={setData} />

      {/* Skills */}
      <Card>
        <h3 className="text-xl font-bold text-gray-900 mb-5">Skills</h3>
        <Textarea
          name="skills"
          value={data.skills}
          onChange={handleSimpleChange}
          placeholder="JavaScript, React, Node.js, Python, SQL, Git, AWS..."
          rows={4}
        />
        <p className="text-sm text-gray-500 mt-2">Separate skills with commas</p>
      </Card>
    </div>
  );
};

export default ResumeForm;