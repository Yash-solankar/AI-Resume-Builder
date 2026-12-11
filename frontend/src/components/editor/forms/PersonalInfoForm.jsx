'use client';
import { v4 as uuidv4 } from 'uuid';
import { Plus, Trash2, Link, Info } from 'lucide-react';

// A reusable input component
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
      className="w-full px-4 py-2 bg-slate-50 text-slate-900 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>
);

// A reusable component for managing dynamic lists (links, details)
const DynamicListEditor = ({ label, items, onChange, onAdd, onRemove, placeholderLabel, placeholderValue }) => (
  <div>
    <h4 className="text-sm font-semibold text-slate-800 mb-2 flex items-center">
      {label}
    </h4>
    <div className="space-y-2">
      {items.map((item, index) => (
        <div key={item.id} className="flex items-center gap-2">
          <input
            type="text"
            value={item.label}
            onChange={(e) => onChange(index, 'label', e.target.value)}
            placeholder={placeholderLabel}
            className="flex-1 px-4 py-2 bg-white text-slate-900 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="text"
            value={item.value || item.url || ''} // Works for both `value` and `url`
            onChange={(e) => onChange(index, item.value !== undefined ? 'value' : 'url', e.target.value)}
            placeholder={placeholderValue}
            className="flex-1 px-4 py-2 bg-white text-slate-900 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={() => onRemove(index)}
            className="p-2 text-red-500 hover:bg-red-100 rounded-md"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ))}
      <button
        onClick={onAdd}
        className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 hover:bg-blue-100 font-medium rounded-lg transition-all border border-blue-200"
      >
        <Plus size={16} /> Add {label}
      </button>
    </div>
  </div>
);


export default function PersonalInfoForm({ content, updateContent }) {
  
  // Generic handler for simple fields (name, title, etc.)
  const handleChange = (e) => {
    const { name, value } = e.target;
    updateContent({ ...content, [name]: value });
  };

// --- Handlers for the 'links' array ---
  const handleLinkChange = (index, field, value) => {
    const currentLinks = content.links || [];
    const newLinks = currentLinks.map((item, i) =>
      i === index ? { ...item, [field]: value } : item
    );
    // Explicitly create the full new content object
    const newContent = { ...content, links: newLinks };
    updateContent(newContent);
  };

  const addLink = () => {
    const currentLinks = content.links || [];
    const newItem = { id: uuidv4(), label: 'Website', url: '' };
    // Explicitly create the full new content object
    const newContent = { ...content, links: [...currentLinks, newItem] };
    updateContent(newContent);
  };

  const removeLink = (index) => {
    const currentLinks = content.links || [];
    const newLinks = currentLinks.filter((_, i) => i !== index);
    // Explicitly create the full new content object
    const newContent = { ...content, links: newLinks };
    updateContent(newContent);
  };

  // --- Handlers for the 'details' array ---
  const handleDetailChange = (index, field, value) => {
    const currentDetails = content.details || [];
    const newDetails = currentDetails.map((item, i) =>
      i === index ? { ...item, [field]: value } : item
    );
    // Explicitly create the full new content object
    const newContent = { ...content, details: newDetails };
    updateContent(newContent);
  };

  const addDetail = () => {
    const currentDetails = content.details || [];
    const newItem = { id: uuidv4(), label: 'New Detail', value: '' };
    // Explicitly create the full new content object
    const newContent = { ...content, details: [...currentDetails, newItem] };
    updateContent(newContent);
  };

  const removeDetail = (index) => {
    const currentDetails = content.details || [];
    const newDetails = currentDetails.filter((_, i) => i !== index);
    // Explicitly create the full new content object
    const newContent = { ...content, details: newDetails };
    updateContent(newContent);
  };


  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormInput label="Full Name" name="fullName" value={content.fullName} onChange={handleChange} placeholder="e.g., John Doe" />
        <FormInput label="Professional Title" name="title" value={content.title} onChange={handleChange} placeholder="e.g., Senior Software Engineer" />
      </div>
      <FormInput label="Email" name="email" type="email" value={content.email} onChange={handleChange} placeholder="e.g., john.doe@email.com" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormInput label="Phone Number" name="phoneNumber" value={content.phoneNumber} onChange={handleChange} placeholder="e.g., +1 555-123-4567" />
        <FormInput label="Location" name="address" value={content.address} onChange={handleChange} placeholder="e.g., San Francisco, CA" />
      </div>
      <FormInput label="Photo URL" name="photo" value={content.photo} onChange={handleChange} placeholder="e.g., https://.../your-photo.jpg" />
      
      <hr className="my-6 border-slate-200" />

      {/* Links Editor */}
      <DynamicListEditor
        label="Links"
        items={content.links || []}
        onChange={handleLinkChange}
        onAdd={addLink}
        onRemove={removeLink}
        placeholderLabel="e.g., LinkedIn"
        placeholderValue="e.g., https://linkedin.com/in/..."
      />
      
      <hr className="my-6 border-slate-200" />

      {/* Details Editor (for DOB, Nationality, etc.) */}
      <DynamicListEditor
        label="Extra Details"
        items={content.details || []}
        onChange={handleDetailChange}
        onAdd={addDetail}
        onRemove={removeDetail}
        placeholderLabel="e.g., Nationality"
        placeholderValue="e.g., American"
      />

    </div>
  );
}