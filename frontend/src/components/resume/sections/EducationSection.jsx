'use client';

export default function EducationSection({ content, settings, globalSettings }) {
  // Filter out hidden entries
  const visibleEntries = (Array.isArray(content) ? content : []).filter(edu => !edu.hidden);

  const { sectionTitle, showSectionTitle, degreeFirst } = settings;
  
  const entrySpacing = settings.spacing?.entrySpacing || '12px';
  const fontSize = globalSettings.fontSize;
  // --- FIX: Get lineHeight ---
  const lineHeight = settings.spacing?.lineHeight || '1.5';

  return (
    <section>
      {/* Conditionally render section title */}
      {showSectionTitle && (
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3 pb-1 border-b-2 border-slate-300">
          {sectionTitle || 'Education'}
        </h2>
      )}

      <div className="flex flex-col" style={{ gap: `${parseFloat(entrySpacing)}px` }}>
        {visibleEntries.length === 0 && (
          <p className="text-slate-500" style={{ fontSize: fontSize }}>
            {showSectionTitle ? '' : 'Add education details or unhide entries.'}
          </p>
        )}

        {visibleEntries.map(edu => (
          // --- FIX: Apply font size AND lineHeight to each entry ---
          <div key={edu.id} style={{ fontSize: fontSize, lineHeight: lineHeight }}>
            {/* Render based on the degreeFirst setting */}
            <div className="flex justify-between items-start">
              <h3 className="text-sm font-bold text-slate-900">
                {degreeFirst ? (edu.degree || 'Degree Title') : (edu.institution || 'Institution Name')}
              </h3>
              <p className="text-slate-600 whitespace-nowrap ml-4 font-medium">
                {edu.date || 'Date'}
              </p>
            </div>
            <div className="flex justify-between items-start">
              <p className="font-semibold text-slate-700">
                {degreeFirst ? (edu.institution || 'Institution Name') : (edu.degree || 'Degree Title')}
              </p>
              <div className="flex items-center gap-2 text-slate-600">
                {edu.location && <span>{edu.location}</span>}
                {edu.gpa && edu.location && <span>•</span>} 
                {edu.gpa && <span>GPA: {edu.gpa}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

