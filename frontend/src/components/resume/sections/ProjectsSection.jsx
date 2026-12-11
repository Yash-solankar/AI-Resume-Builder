'use client';
import { Link, Briefcase, Star } from 'lucide-react'; // --- IMPORTED ICONS ---

// --- Reusable Heading Renderer --- (No changes needed here)
const RenderSectionHeading = ({ title, settings, accentColor, applyAccent }) => {
    // ... (heading rendering logic remains the same)
        // 1. Size
    let sizeClass = 'text-base'; // Default 'M'
    if (settings.size === 'S') sizeClass = 'text-sm';
    if (settings.size === 'L') sizeClass = 'text-lg';
    if (settings.size === 'XL') sizeClass = 'text-xl';

    // 2. Capitalization
    const textTransform = settings.capitalization === 'Uppercase' ? 'uppercase' : 'capitalize';

    // 3. Icon
    let icon = null;
    const iconColor = applyAccent.includes('Headings') ? accentColor : 'currentColor';
    // --- Use Briefcase icon for Projects ---
    if (settings.icon === 'Filled') icon = <Briefcase size={12} className="text-white" />;
    if (settings.icon === 'Outline') icon = <Briefcase size={12} style={{ color: iconColor }} />;
    
    // Style for the filled icon wrapper
    const iconWrapperClass = settings.icon === 'Filled' 
      ? 'rounded-full p-0.5' 
      : '';
    const iconWrapperStyle = settings.icon === 'Filled' 
      ? { backgroundColor: applyAccent.includes('Headings') ? accentColor : '#1e293b' } 
      : {};

    // 4. Style
    const headingContent = (
      <div className="flex items-center gap-2">
        {icon && <span className={iconWrapperClass} style={iconWrapperStyle}>{icon}</span>}
        <span 
          className={`${sizeClass} font-bold tracking-wider`}
          style={{ 
            textTransform: textTransform,
            // --- FIX: Default color is black (slate-900) ---
            color: applyAccent.includes('Headings') ? accentColor : '#1e293b'
          }}
        >
          {title}
        </span>
      </div>
    );
    
    // Determine line color
    const lineColor = applyAccent.includes('Headings Line') ? accentColor : '#cbd5e1'; // slate-300

    // This renders the different visual styles (lines, boxes, etc.)
    switch (settings.style) {
        case 'Boxed':
            return <div className="p-2 mb-3" style={{ borderColor: lineColor, borderWidth: '1px' }}>{headingContent}</div>;
        case 'Solid':
            return <div className="p-2 mb-3" style={{ backgroundColor: accentColor + '20' }}>{headingContent}</div>; // 20% opacity
        case 'DoubleLine':
            return <div className="py-1 mb-3" style={{ borderTop: `2px solid ${lineColor}`, borderBottom: `2px solid ${lineColor}` }}>{headingContent}</div>;
        case 'BottomLine':
            return <div className="pb-1 mb-3" style={{ borderBottom: `2px solid ${lineColor}` }}>{headingContent}</div>;
        case 'Side':
            return <div className="pl-2 mb-3" style={{ borderLeft: `4px solid ${lineColor}` }}>{headingContent}</div>;
        case 'Wavy':
             return <div className="pb-1 mb-3" style={{ borderBottom: `2px dashed ${lineColor}` }}>{headingContent}</div>;
        case 'SingleLine':
        default:
            return <div className="pb-1 mb-3"><div className="flex items-center justify-between">{headingContent} <div className="flex-1 h-px ml-4" style={{ backgroundColor: lineColor }} /></div></div>;
    }
};


// --- Main Section Component ---
export default function ProjectsSection({ content, settings, globalSettings }) {
  const visibleProjects = (Array.isArray(content) ? content : []).filter(proj => !proj.hidden);
  const accent = settings.colors.accent;
  const applyAccent = settings.colors.applyAccent || [];
  const accentName = applyAccent.includes('Name');
  const fontSize = globalSettings.fontSize;

  const sectionStyle = {
    marginTop: `${parseFloat(settings.spacing.marginTB)}px`,
    marginBottom: `${parseFloat(settings.spacing.marginTB)}px`,
    marginLeft: `${parseFloat(settings.spacing.marginLR)}px`,
    marginRight: `${parseFloat(settings.spacing.marginLR)}px`,
  };

  const entryStyle = {
    fontSize: fontSize,
    // --- FIX: Apply lineHeight ---
    lineHeight: settings.spacing.lineHeight,
  };

  const renderLayout = () => {
    if (visibleProjects.length === 0) {
      return <p className="text-slate-500" style={{ fontSize: fontSize }}>Add projects from the 'Content' panel.</p>;
    }

    switch (settings.layout) {
      case 'Grid':
        const colMap = { 'Grid-1': 1, 'Grid-2': 2, 'Grid-3': 3, 'Grid-4': 4 };
        const gridCols = colMap[settings.gridStyle] || 1; 
        const gapValue = `${parseFloat(settings.spacing.entrySpacing)}px`;

        return (
          <div 
            className="grid" 
            style={{ 
              gridTemplateColumns: `repeat(${gridCols}, 1fr)`,
              gap: gapValue 
            }}
          >
            {visibleProjects.map(project => (
              <div key={project.id} style={entryStyle}> 
                {/* Project Header */}
                <div className="flex justify-between items-start mb-0.5">
                  <h3 className="font-bold text-slate-900" style={{ color: accentName ? accent : undefined }}>
                    {project.link ? (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-1.5">
                        {project.name || 'Project Name'}
                        <Link size={12} className="opacity-60" />
                      </a>
                    ) : (
                      project.name || 'Project Name'
                    )}
                  </h3>
                  <p className="text-slate-600 whitespace-nowrap ml-4 font-medium">
                    {project.startDate}{project.endDate ? ` - ${project.endDate}` : ''}
                  </p>
                </div>
                {/* Subtitle */}
                {project.subtitle && (
                  <p className="font-semibold text-slate-700 mb-1">
                    {project.subtitle}
                  </p>
                )}
                {/* --- FIX: Apply entryStyle here and remove leading-* class --- */}
                <div
                    className="rich-text-content text-slate-700 mt-1" // Removed leading-relaxed
                    style={entryStyle} // Apply styles
                    dangerouslySetInnerHTML={{ __html: project.description || '' }}
                />
              </div>
            ))}
          </div>
        );

      case 'Compact':
        return (
          <p className="text-slate-700" style={{ color: accentName ? accent : undefined, ...entryStyle }}>
            {visibleProjects.map(proj => proj.name).join(' • ')}
          </p>
        );

      case 'Bubble':
        const bubbleColor = accentName ? accent : settings.colors.accent; // Use accent for bubble if name isn't
        return (
          <div className="flex flex-wrap" style={{ gap: `${parseFloat(settings.spacing.entrySpacing)}px` }}>
            {visibleProjects.map(proj => (
              <span 
                key={proj.id}
                className="px-3 py-1 font-medium rounded-full"
                style={{ 
                    backgroundColor: bubbleColor + '20', 
                    color: bubbleColor,
                    fontSize: fontSize,
                    // --- FIX: Apply lineHeight ---
                    lineHeight: settings.spacing.lineHeight,
                }}
              >
                {proj.name || 'Project'}
              </span>
            ))}
          </div>
        );

      default:
        return <p className="text-red-500" style={{ fontSize: fontSize }}>Unknown layout: {settings.layout}</p>;
    }
  };

  return (
    <section style={sectionStyle}>
      {settings.showSectionTitle && (
        <RenderSectionHeading 
          title={settings.sectionTitle || 'Projects'} 
          settings={settings.heading} 
          accentColor={settings.colors.accent}
          applyAccent={settings.colors.applyAccent || []}
        />
      )}
      
      <div>
        {renderLayout()}
      </div>
    </section>
  );
}

