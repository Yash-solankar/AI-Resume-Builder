'use client';
import { SECTION_TEMPLATES } from '@/lib/sectionTemplates';
import { Plus } from 'lucide-react';

export default function AddSectionModal({ isOpen, onClose, onAddSection }) {
  if (!isOpen) return null;

  // Get the list of sections the user can add
  const availableSections = Object.keys(SECTION_TEMPLATES); 
  // You can later filter this to remove sections already added (if they can only be added once)

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6"
        onClick={(e) => e.stopPropagation()} // Prevent modal from closing on inner click
      >
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Add a New Section</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {availableSections.map(type => {
            const template = SECTION_TEMPLATES[type];
            return (
              <button
                key={type}
                onClick={() => onAddSection(type)}
                className="p-4 border border-slate-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-all text-left"
              >
                <span className="font-semibold text-slate-800">{template.name}</span>
                {/* You could add a short description in the template and show it here */}
                <p className="text-sm text-slate-500">Add a new {template.name} section</p>
              </button>
            );
          })}
        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full p-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-sm font-medium"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}