'use client';
import { Award } from 'lucide-react'; // Example icon for heading

// --- Reusable Heading Renderer --- (No changes needed)
const RenderSectionHeading = ({ title, settings, accentColor, applyAccent }) => {
    // Check if heading settings exist
    if (!settings) return <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3 pb-1 border-b-2 border-slate-300">{title}</h2>;

    let sizeClass = 'text-base';
    if (settings.size === 'S') sizeClass = 'text-sm';
    if (settings.size === 'L') sizeClass = 'text-lg';
    if (settings.size === 'XL') sizeClass = 'text-xl';
    const textTransform = settings.capitalization === 'Uppercase' ? 'uppercase' : 'capitalize';
    let icon = null;
    const iconColor = applyAccent?.includes('Headings') ? accentColor : 'currentColor';
    // Add specific icon logic for skills if desired, using Award as placeholder
    if (settings.icon === 'Filled') icon = <Award size={12} fill={iconColor} stroke="none" className="text-white" />;
    if (settings.icon === 'Outline') icon = <Award size={12} style={{ color: iconColor }} />;
    const iconWrapperClass = settings.icon === 'Filled' ? 'rounded-full p-0.5' : '';
    const iconWrapperStyle = settings.icon === 'Filled' ? { backgroundColor: applyAccent?.includes('Headings') ? accentColor : '#1e293b' } : {};
    const headingColor = applyAccent?.includes('Headings') ? accentColor : '#1e293b';
    const lineColor = applyAccent?.includes('Headings Line') ? accentColor : '#cbd5e1';

    const headingContent = (
      <div className="flex items-center gap-2">
        {icon && <span className={iconWrapperClass} style={iconWrapperStyle}>{icon}</span>}
        <span className={`${sizeClass} font-bold tracking-wider`} style={{ textTransform: textTransform, color: headingColor }}>
          {title}
        </span>
      </div>
    );

    switch (settings.style) {
        case 'Boxed': return <div className="p-2 mb-3" style={{ borderColor: lineColor, borderWidth: '1px' }}>{headingContent}</div>;
        case 'Solid': return <div className="p-2 mb-3" style={{ backgroundColor: (accentColor || '#3b82f6') + '20' }}>{headingContent}</div>; // Added fallback
        case 'DoubleLine': return <div className="py-1 mb-3" style={{ borderTop: `2px solid ${lineColor}`, borderBottom: `2px solid ${lineColor}` }}>{headingContent}</div>;
        case 'BottomLine': return <div className="pb-1 mb-3" style={{ borderBottom: `2px solid ${lineColor}` }}>{headingContent}</div>;
        case 'Side': return <div className="pl-2 mb-3" style={{ borderLeft: `4px solid ${lineColor}` }}>{headingContent}</div>;
        case 'Wavy': return <div className="pb-1 mb-3" style={{ borderBottom: `2px dashed ${lineColor}` }}>{headingContent}</div>;
        case 'SingleLine': default: return <div className="pb-1 mb-3"><div className="flex items-center justify-between">{headingContent} <div className="flex-1 h-px ml-4" style={{ backgroundColor: lineColor }} /></div></div>;
    }
};

// --- Helper to Render Skill Level --- (No changes needed)
const RenderSkillLevel = ({ level, levelStyle, accentColor, applyAccent }) => {
  if (levelStyle === 'none' || !level) return null;

  const levelMap = { beginner: 1, competent: 2, proficient: 3, expert: 4 };
  const numLevel = levelMap[level] || 3;

  // Determine color based on settings
  const barDotColor = applyAccent?.includes('Dots/Bars/Bubbles') ? accentColor : '#3b82f6'; // Default blue

  switch (levelStyle) {
    case 'bar':
      const widthPercent = { 1: '25%', 2: '50%', 3: '75%', 4: '100%' }[numLevel];
      return (
        // --- FIX: Ensure bar takes full width of its container ---
        <div className="w-full bg-slate-200 rounded-full h-1.5 mt-1 overflow-hidden">
          <div className="h-1.5 rounded-full" style={{ width: widthPercent, backgroundColor: barDotColor }}></div>
        </div>
      );
    case 'dots':
      return (
        <div className="flex gap-1 mt-1">
          {[...Array(4)].map((_, i) => (
            <div key={i} className={`w-2 h-2 rounded-full ${i < numLevel ? '' : 'bg-slate-200'}`} style={{ backgroundColor: i < numLevel ? barDotColor : undefined }}></div>
          ))}
        </div>
      );
    case 'text':
      // Text color doesn't use the barDotColor
      return <span className="text-slate-500 ml-1 text-xs capitalize flex-shrink-0">({level})</span>; // Added flex-shrink-0
    default:
      return null;
  }
};


// --- Main Skills Section Component ---
export default function SkillsSection({ content, settings, globalSettings }) {
  const skills = Array.isArray(content) ? content : [];
  const entrySpacing = settings.spacing?.entrySpacing || '8px';
  const lineHeight = settings.spacing?.lineHeight || '1.5';
  const fontSize = globalSettings.fontSize;
  const levelStyle = settings.levelStyle || 'bar';

  const accentColor = settings.colors?.accent || '#3b82f6';
  const applyAccent = settings.colors?.applyAccent || [];
  const skillNameColor = applyAccent.includes('Skill Name') ? accentColor : '#1e293b'; // Default slate-900
  const bubbleColor = applyAccent.includes('Dots/Bars/Bubbles') ? accentColor : '#3b82f6'; // Default blue


  const renderSkillsList = () => {
    switch (settings.displayStyle) {

      case 'grid':
        const columns = settings.gridColumns || '2';
        const gridStyle = {
          display: 'grid', gap: entrySpacing, gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
          fontSize: fontSize, lineHeight: lineHeight,
        };
        return (
          <div style={gridStyle}>
            {skills.map(skill => (
              <div key={skill.id} className="flex flex-col min-w-0">
                {/* Row for name and text level */}
                <div className="font-medium flex items-start min-w-0" style={{ color: skillNameColor }}>
                  <span className="flex-1 mr-1 break-words min-w-0">{skill.name || 'Skill Name'}</span>
                   {levelStyle === 'text' && <RenderSkillLevel level={skill.level} levelStyle={levelStyle} accentColor={accentColor} applyAccent={applyAccent}/>}
                </div>
                {/* Level indicator (bar/dots) below name */}
                {levelStyle !== 'text' && levelStyle !== 'none' && (
                    <div className="mt-1">
                       <RenderSkillLevel level={skill.level} levelStyle={levelStyle} accentColor={accentColor} applyAccent={applyAccent}/>
                    </div>
                )}
              </div>
            ))}
          </div>
        );

      case 'compact':
        let separator = ', ';
        if (settings.compactStyle === 'pipe') separator = ' | ';
        if (settings.compactStyle === 'bullet') separator = ' • ';
        const separatorColor = applyAccent.includes('Dots/Bars/Bubbles') ? accentColor : '#94a3b8'; // slate-400 for separator
        return (
          <p className="text-slate-700" style={{ fontSize: fontSize, lineHeight: lineHeight }}>
            {skills.map((skill, index) => (
              <span key={skill.id} style={{ color: skillNameColor }}>
                {skill.name || 'Skill'}
                {levelStyle === 'text' && <RenderSkillLevel level={skill.level} levelStyle={levelStyle} accentColor={accentColor} applyAccent={applyAccent}/>}
                {index < skills.length - 1 && <span className="mx-1" style={{color: separatorColor}}>{separator}</span>}
              </span>
            ))}
          </p>
        );

      case 'bar':
        return (
          <div className="flex flex-col" style={{ gap: entrySpacing }}>
            {skills.map(skill => (
              <div key={skill.id} style={{ fontSize: fontSize, lineHeight: lineHeight }}>
                <p className="font-medium mb-0.5" style={{ color: skillNameColor }}>{skill.name || 'Skill'}</p>
                <RenderSkillLevel level={skill.level} levelStyle={'bar'} accentColor={accentColor} applyAccent={applyAccent}/>
              </div>
            ))}
          </div>
        );

      case 'bubble':
        return (
          <div className="flex flex-wrap" style={{ gap: entrySpacing }}>
            {skills.map(skill => (
              <span
                key={skill.id}
                className="px-3 py-1 font-medium rounded-full"
                style={{
                    fontSize: fontSize,
                    lineHeight: lineHeight,
                    backgroundColor: bubbleColor + '20',
                    color: bubbleColor
                 }}
              >
                {skill.name || 'Skill'}
              </span>
            ))}
          </div>
        );

      default:
        return <p className="text-red-500" style={{ fontSize: fontSize }}> Unknown skill display style: {settings.displayStyle} </p>;
    }
  };

   const sectionStyle = {
    marginTop: `${parseFloat(settings.spacing?.marginTB || '0')}px`,
    marginBottom: `${parseFloat(settings.spacing?.marginTB || '0')}px`,
    marginLeft: `${parseFloat(settings.spacing?.marginLR || '0')}px`,
    marginRight: `${parseFloat(settings.spacing?.marginLR || '0')}px`,
  };

  return (
    <section style={sectionStyle}>
      {settings.showSectionTitle !== false && (
        <RenderSectionHeading
          title={settings.sectionTitle || 'Skills'}
          settings={settings.heading || { style: 'BottomLine', capitalization: 'Uppercase', size: 'M', icon: 'None' }}
          accentColor={accentColor}
          applyAccent={applyAccent}
        />
      )}

      <div>
        {skills.length === 0 ? (
          <p className="text-slate-500" style={{ fontSize: fontSize }}>
            Add your skills from the 'Content' panel.
          </p>
        ) : (
          renderSkillsList()
        )}
      </div>
    </section>
  );
}

