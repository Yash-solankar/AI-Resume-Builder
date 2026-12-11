'use client';
import dynamic from 'next/dynamic'; // 1. Import dynamic from next
import 'react-quill-new/dist/quill.snow.css'; 
import { useState } from 'react';

// 2. Dynamically import ReactQuill and disable SSR
const ReactQuill = dynamic(() => import('react-quill-new'), { 
  ssr: false,
  loading: () => <div className="p-4 text-slate-400 text-sm">Loading editor...</div> // Optional loading state
});

// Configure the toolbar options
const modules = {
  toolbar: {
    container: [
      ['bold', 'italic'],
      [{ list: 'bullet' }, { list: 'ordered' }],
      ['clean']
    ]
  }
};

const formats = [
  'bold', 'italic',
  'list'
];

// --- Custom CSS for better integration ---
const quillStyles = `
  .quill-editor-wrapper .ql-toolbar {
    border-top-left-radius: 0.5rem; 
    border-top-right-radius: 0.5rem;
    border-color: #e5e7eb; 
    border-bottom: 0px; 
    background-color: #f8fafc; 
  }
  .quill-editor-wrapper .ql-container {
    border-bottom-left-radius: 0.5rem; 
    border-bottom-right-radius: 0.5rem;
    border-color: #e5e7eb; 
    font-size: 0.875rem; 
    color: #0f172a; 
    background-color: #f8fafc; 
  }
  .quill-editor-wrapper .ql-editor {
    min-height: 150px; 
    padding: 0.75rem 1rem; 
    line-height: 1.5;
  }
  .quill-editor-wrapper .ql-editor.ql-blank::before {
    color: #94a3b8; 
    font-style: normal;
    left: 1rem; 
    right: 1rem;
  }
  .quill-editor-wrapper.focused .ql-toolbar,
  .quill-editor-wrapper.focused .ql-container {
    border-color: #3b82f6; 
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.2); 
  }
`;

export default function RichTextInput({ value, onChange, placeholder }) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className={`quill-editor-wrapper ${isFocused ? 'focused' : ''}`}>
      <style>{quillStyles}</style> 
      <ReactQuill
        theme="snow"
        value={value || ''}
        onChange={onChange}
        modules={modules}
        formats={formats}
        placeholder={placeholder}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
    </div>
  );
}