'use client';
import { FileText, Plus } from 'lucide-react';

export default function RightPanelSectionsList({ 
  sections, 
  selectedSectionId, 
  onSectionSelect, 
  onAddSectionClick,
  className = "" // Allow passing classes for width
}) {
  return (
    <div 
      className={`hidden lg:flex bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-slate-200 overflow-hidden flex-col ${className}`}
    >
      {/* Header */}
      <div className="p-4 border-b border-slate-200 bg-gradient-to-r from-blue-50 to-indigo-50 flex-shrink-0">
        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <div className="p-1.5 bg-blue-600 rounded-lg">
            <FileText size={16} className="text-white" />
          </div>
          Sections
        </h3>
      </div>
      
      {/* List */}
      <div className="overflow-y-auto flex-1 p-4 space-y-2">
        {sections.map(section => (
          <button
            key={section.id}
            onClick={() => onSectionSelect(section.id)}
            className={`w-full text-left px-4 py-3 rounded-lg border transition-all flex items-center justify-between group ${
              selectedSectionId === section.id
                ? 'bg-gradient-to-r from-blue-100 to-indigo-100 border-blue-300 text-blue-900 font-semibold shadow-sm'
                : 'bg-white border-slate-200 hover:bg-slate-50 hover:border-slate-300'
            }`}
          >
            <span className="truncate">{section.name}</span>
            {selectedSectionId === section.id && (
              <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse flex-shrink-0 ml-2"></div>
            )}
          </button>
        ))}
      </div>

      {/* Add Button */}
      <div className="p-4 border-t border-slate-200 bg-slate-50 flex-shrink-0">
        <button
          onClick={onAddSectionClick}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-lg transition-all shadow-sm hover:shadow-md active:scale-95"
        >
          <Plus size={18} /> Add Section
        </button>
      </div>
    </div>
  );
}