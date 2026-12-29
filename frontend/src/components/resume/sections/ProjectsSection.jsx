'use client';

import { Link, Briefcase } from 'lucide-react';

// Reusable Section Heading
const RenderSectionHeading = ({
  title,
  settings,
  accentColor,
  applyAccent
}) => {

  let sizeClass = 'text-base';

  if (settings.size === 'S') sizeClass = 'text-sm';
  if (settings.size === 'L') sizeClass = 'text-lg';
  if (settings.size === 'XL') sizeClass = 'text-xl';

  const textTransform =
    settings.capitalization === 'Uppercase'
      ? 'uppercase'
      : 'capitalize';

  let icon = null;

  const iconColor = applyAccent.includes('Headings')
    ? accentColor
    : 'currentColor';

  if (settings.icon === 'Filled') {
    icon = <Briefcase size={12} className="text-white" />;
  }

  if (settings.icon === 'Outline') {
    icon = <Briefcase size={12} style={{ color: iconColor }} />;
  }

  const iconWrapperClass =
    settings.icon === 'Filled'
      ? 'rounded-full p-0.5 shrink-0'
      : 'shrink-0';

  const iconWrapperStyle =
    settings.icon === 'Filled'
      ? {
          backgroundColor: applyAccent.includes('Headings')
            ? accentColor
            : '#1e293b'
        }
      : {};

  const headingContent = (

    <div className="flex items-center gap-2 min-w-0">

      {icon && (
        <span
          className={iconWrapperClass}
          style={iconWrapperStyle}
        >
          {icon}
        </span>
      )}

      <span
        className={`${sizeClass} font-bold tracking-wider break-words min-w-0`}
        style={{
          textTransform,
          overflowWrap: 'anywhere',
          color: applyAccent.includes('Headings')
            ? accentColor
            : '#1e293b'
        }}
      >
        {title}
      </span>

    </div>

  );

  const lineColor = applyAccent.includes('Headings Line')
    ? accentColor
    : '#cbd5e1';

  switch (settings.style) {

    case 'Boxed':
      return (
        <div
          className="p-2 mb-3"
          style={{
            borderColor: lineColor,
            borderWidth: '1px'
          }}
        >
          {headingContent}
        </div>
      );

    case 'Solid':
      return (
        <div
          className="p-2 mb-3"
          style={{
            backgroundColor: accentColor + '20'
          }}
        >
          {headingContent}
        </div>
      );

    case 'DoubleLine':
      return (
        <div
          className="py-1 mb-3"
          style={{
            borderTop: `2px solid ${lineColor}`,
            borderBottom: `2px solid ${lineColor}`
          }}
        >
          {headingContent}
        </div>
      );

    case 'BottomLine':
      return (
        <div
          className="pb-1 mb-3"
          style={{
            borderBottom: `2px solid ${lineColor}`
          }}
        >
          {headingContent}
        </div>
      );

    case 'Side':
      return (
        <div
          className="pl-2 mb-3"
          style={{
            borderLeft: `4px solid ${lineColor}`
          }}
        >
          {headingContent}
        </div>
      );

    case 'Wavy':
      return (
        <div
          className="pb-1 mb-3"
          style={{
            borderBottom: `2px dashed ${lineColor}`
          }}
        >
          {headingContent}
        </div>
      );

    case 'SingleLine':
    default:
      return (
        <div className="pb-1 mb-3">

          <div className="flex items-center justify-between min-w-0">

            {headingContent}

            <div
              className="flex-1 min-w-0 h-px ml-4"
              style={{
                backgroundColor: lineColor
              }}
            />

          </div>

        </div>
      );

  }
};


// Main Projects Section
export default function ProjectsSection({
  content,
  settings,
  globalSettings
}) {

  const visibleProjects = (
    Array.isArray(content) ? content : []
  ).filter(proj => !proj.hidden);

  const accent = settings.colors.accent;

  const applyAccent =
    settings.colors.applyAccent || [];

  const accentName =
    applyAccent.includes('Name');

  const fontSize = globalSettings.fontSize;

  const sectionStyle = {
    marginTop: `${parseFloat(settings.spacing.marginTB)}px`,
    marginBottom: `${parseFloat(settings.spacing.marginTB)}px`,
    marginLeft: `${parseFloat(settings.spacing.marginLR)}px`,
    marginRight: `${parseFloat(settings.spacing.marginLR)}px`,
    minWidth: 0,
    boxSizing: 'border-box',
  };

  const entryStyle = {
    fontSize,
    lineHeight: settings.spacing.lineHeight,
    minWidth: 0,
    maxWidth: '100%',
    whiteSpace: 'normal',
    overflowWrap: 'anywhere',
    wordBreak: 'normal',
  };

  const descriptionStyle = {
    ...entryStyle,
    width: '100%',
    maxWidth: '100%',
    minWidth: 0,
    whiteSpace: 'pre-wrap',
    overflowWrap: 'anywhere',
    wordBreak: 'normal',
    boxSizing: 'border-box',
  };


  const renderLayout = () => {

    if (visibleProjects.length === 0) {

      return (
        <p
          className="text-slate-500"
          style={{ fontSize }}
        >
          Add projects from the 'Content' panel.
        </p>
      );

    }

    switch (settings.layout) {

      case 'Grid': {

        const colMap = {
          'Grid-1': 1,
          'Grid-2': 2,
          'Grid-3': 3,
          'Grid-4': 4
        };

        const gridCols =
          colMap[settings.gridStyle] || 1;

        const gapValue =
          `${parseFloat(settings.spacing.entrySpacing)}px`;

        return (

          <div
            className="grid w-full min-w-0 max-w-full"
            style={{
              gridTemplateColumns:
                `repeat(${gridCols}, minmax(0, 1fr))`,
              gap: gapValue
            }}
          >

            {visibleProjects.map(project => (

              <div
                key={project.id}
                className="w-full min-w-0 max-w-full"
                style={entryStyle}
              >

                {/* Project Header */}
                <div className="flex flex-wrap justify-between items-start gap-x-4 gap-y-1 mb-0.5 min-w-0">

                  <h3
                    className="font-bold text-slate-900 flex-1 min-w-0 break-words"
                    style={{
                      color: accentName
                        ? accent
                        : undefined,
                      overflowWrap: 'anywhere'
                    }}
                  >

                    {project.link ? (

                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline flex items-start gap-1.5 min-w-0 max-w-full"
                      >

                        <span
                          className="min-w-0 break-words"
                          style={{
                            overflowWrap: 'anywhere'
                          }}
                        >
                          {project.name || 'Project Name'}
                        </span>

                        <Link
                          size={12}
                          className="opacity-60 shrink-0 mt-1"
                        />

                      </a>

                    ) : (

                      project.name || 'Project Name'

                    )}

                  </h3>

                  {/* Project Dates */}
                  {(project.startDate || project.endDate) && (

                    <p
                      className="text-slate-600 font-medium text-right max-w-full"
                      style={{
                        whiteSpace: 'normal',
                        overflowWrap: 'anywhere'
                      }}
                    >

                      {project.startDate}

                      {project.endDate
                        ? ` - ${project.endDate}`
                        : ''
                      }

                    </p>

                  )}

                </div>

                {/* Project Subtitle / Tech Stack */}
                {project.subtitle && (

                  <p
                    className="font-semibold text-slate-700 mb-1 min-w-0 max-w-full break-words"
                    style={{
                      whiteSpace: 'normal',
                      overflowWrap: 'anywhere'
                    }}
                  >

                    {project.subtitle}

                  </p>

                )}

                {/* Project Description */}
                <div
                  className="
                    rich-text-content
                    text-slate-700
                    mt-1
                    w-full
                    min-w-0
                    max-w-full
                    whitespace-pre-wrap
                    break-words
                    [&_p]:!whitespace-pre-wrap
                    [&_li]:!whitespace-pre-wrap
                    [&_*]:max-w-full
                    [&_*]:[overflow-wrap:anywhere]
                  "
                  style={descriptionStyle}
                  dangerouslySetInnerHTML={{
                    __html: project.description || ''
                  }}
                />

              </div>

            ))}

          </div>

        );

      }


      case 'Compact':

        return (

          <p
            className="text-slate-700 min-w-0 max-w-full break-words whitespace-normal"
            style={{
              ...entryStyle,
              color: accentName ? accent : undefined
            }}
          >

            {visibleProjects
              .map(proj => proj.name)
              .join(' • ')
            }

          </p>

        );


      case 'Bubble': {

        const bubbleColor =
          accentName ? accent : settings.colors.accent;

        return (

          <div
            className="flex flex-wrap min-w-0 max-w-full"
            style={{
              gap: `${parseFloat(settings.spacing.entrySpacing)}px`
            }}
          >

            {visibleProjects.map(proj => (

              <span
                key={proj.id}
                className="px-3 py-1 font-medium rounded-full max-w-full break-words"
                style={{
                  backgroundColor: bubbleColor + '20',
                  color: bubbleColor,
                  fontSize,
                  lineHeight: settings.spacing.lineHeight,
                  whiteSpace: 'normal',
                  overflowWrap: 'anywhere'
                }}
              >

                {proj.name || 'Project'}

              </span>

            ))}

          </div>

        );

      }


      default:

        return (

          <p
            className="text-red-500"
            style={{ fontSize }}
          >

            Unknown layout: {settings.layout}

          </p>

        );

    }

  };


  return (

    <section
      className="min-w-0 max-w-full"
      style={sectionStyle}
    >

      {settings.showSectionTitle && (

        <RenderSectionHeading
          title={settings.sectionTitle || 'Projects'}
          settings={settings.heading}
          accentColor={settings.colors.accent}
          applyAccent={settings.colors.applyAccent || []}
        />

      )}

      <div className="w-full min-w-0 max-w-full">

        {renderLayout()}

      </div>

    </section>

  );

}