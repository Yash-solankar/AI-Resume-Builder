'use client';
import RichTextInput from '@/components/ui/RichTextInput'; // Import the new component

export default function SummaryForm({ content, updateContent }) {

  // The onChange from react-quill directly gives the HTML string
  const handleChange = (htmlContent) => { 
    updateContent({ ...content, text: htmlContent });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Your Professional Summary
        </label>
        {/* Replace textarea with RichTextInput */}
        <RichTextInput
          value={content.text || ''}
          onChange={handleChange}
          placeholder="Write 2-4 sentences describing your professional experience, skills, and career goals..."
        />
      </div>
    </div>
  );
}