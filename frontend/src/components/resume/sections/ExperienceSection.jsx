'use client';
// Removed: import styles from './typography-fix.module.css'; 

// Helper function to group experiences by company (case-insensitive)
const groupExperiences = (experiences) => {
  if (!experiences || experiences.length === 0) return [];

  const grouped = experiences.reduce((acc, exp) => {
    const companyKey = exp.company?.toLowerCase() || 'unknown';
    if (!acc[companyKey]) {
      acc[companyKey] = { company: exp.company, location: exp.location, entries: [] };
    }
    acc[companyKey].location = acc[companyKey].location || exp.location; 
    acc[companyKey].entries.push(exp);
    return acc;
  }, {});

  Object.values(grouped).forEach(group => {
    group.entries.sort((a, b) => experiences.indexOf(a) - experiences.indexOf(b)); 
  });

  return Object.values(grouped).sort((a, b) => {
     const firstIndexA = experiences.indexOf(a.entries[0]);
     const firstIndexB = experiences.indexOf(b.entries[0]);
     return firstIndexA - firstIndexB;
  });
};


export default function ExperienceSection({ content, settings, globalSettings }) {
  const visibleExperiences = (Array.isArray(content) ? content : []).filter(exp => !exp.hidden);
  
  const { sectionTitle, showSectionTitle, titleFirst, groupPromotions } = settings;
  
  const entrySpacing = settings.spacing?.entrySpacing || '16px';
  const lineHeight = settings.spacing?.lineHeight || '1.5';
  const fontSize = globalSettings.fontSize;

  const displayItems = groupPromotions 
    ? groupExperiences(visibleExperiences) 
    : visibleExperiences; 

  // --- Style for individual entries ---
  const entryStyle = {
    fontSize: fontSize,
    lineHeight: lineHeight,
  };

  return (
    <section>
      {showSectionTitle && (
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3 pb-1 border-b-2 border-slate-300">
          {sectionTitle || 'Work Experience'}
        </h2>
      )}

      <div className="flex flex-col" style={{ gap: `${parseFloat(entrySpacing)}px` }}>
        {displayItems.length === 0 && (
          <p className="text-slate-500" style={{ fontSize: fontSize }}>
            {showSectionTitle ? '' : 'Add work experience or unhide entries.'}
          </p>
        )}

        {groupPromotions ? (
          // --- Render Grouped View ---
          displayItems.map((group, groupIndex) => (
            <div key={`${group.company}-${groupIndex}`} style={entryStyle}>
              <div className="flex justify-between items-start mb-1">
                 <h3 className="text-sm font-bold text-slate-900">{group.company || 'Company Name'}</h3>
                 {group.location && <p className="text-slate-600">{group.location}</p>}
              </div>
              
              <div className="flex flex-col pl-4 border-l-2 border-slate-200 ml-1" style={{ gap: '12px' }}>
                 {group.entries.map(exp => (
                   <div key={exp.id}>
                     <div className="flex justify-between items-start mb-0.5">
                       <p className="font-semibold text-slate-700">{exp.title || 'Job Title'}</p>
                       <p className="text-slate-600 whitespace-nowrap ml-4 font-medium">{exp.dates || 'Dates'}</p>
                     </div>
                      {/* --- FIX: Apply entryStyle here and remove leading-* class --- */}
                      <div
                        className={`rich-text-content text-slate-700 whitespace-pre-wrap prose prose-sm max-w-none`} // Removed leading-relaxed
                        style={entryStyle} // Apply styles
                        dangerouslySetInnerHTML={{ __html: exp.description || '<p>Job description...</p>' }}
                      />
                   </div>
                 ))}
              </div>
            </div>
          ))
        ) : (
          // --- Render Ungrouped (Standard) View ---
          displayItems.map(exp => (
            <div key={exp.id} style={entryStyle}>
              <div className="flex justify-between items-start mb-0.5">
                <h3 className="text-sm font-bold text-slate-900">
                  {titleFirst ? (exp.title || 'Job Title') : (exp.company || 'Company Name')}
                </h3>
                <p className="text-slate-600 whitespace-nowrap ml-4 font-medium">{exp.dates || 'Dates'}</p>
              </div>
              <div className="flex justify-between items-start mb-1">
                <p className="font-semibold text-slate-700">
                   {titleFirst ? (exp.company || 'Company Name') : (exp.title || 'Job Title')}
                </p>
                {exp.location && <p className="text-slate-600">{exp.location}</p>}
              </div>
              {/* --- FIX: Apply entryStyle here and remove leading-* class --- */}
              <div
                className={`rich-text-content text-slate-700 whitespace-pre-wrap prose prose-sm max-w-none`} // Removed leading-relaxed
                style={entryStyle} // Apply styles
                dangerouslySetInnerHTML={{ __html: exp.description || '<p>Job description...</p>' }}
              />
            </div>
          ))
        )}
      </div>
    </section>
  );
}

