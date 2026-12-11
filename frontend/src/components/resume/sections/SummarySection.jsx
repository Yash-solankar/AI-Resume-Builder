export default function SummarySection({ content, settings, globalSettings }) {
  
  const sectionStyle = {
    fontSize: globalSettings.fontSize,
    // --- FIX: Ensure lineHeight is applied ---
    lineHeight: settings.spacing?.lineHeight || '1.5',
  };

  return (
    <section>
      <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3 pb-1 border-b-2 border-slate-300">
        {settings.sectionTitle || 'Professional Summary'}
      </h2>
      {/* --- FIX: Apply styles here and remove leading-* class --- */}
      <div 
        className="rich-text-content text-slate-700" // Removed leading-relaxed
        style={sectionStyle} 
        dangerouslySetInnerHTML={{ __html: content.text || "<p>Your summary...</p>" }} 
      />
    </section>
  );
}

