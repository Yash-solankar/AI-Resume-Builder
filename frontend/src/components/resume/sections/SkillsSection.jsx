'use client';

import { Award } from 'lucide-react';
import { groupProfessionalSkills } from '@/lib/resumeFormatting';

const RenderSectionHeading = ({
  title,
  settings = {},
  accentColor,
  applyAccent = [],
}) => {
  const sizes = {
    S: 'text-sm',
    M: 'text-base',
    L: 'text-lg',
    XL: 'text-xl',
  };

  const headingColor = applyAccent.includes('Headings')
    ? accentColor
    : '#1e293b';

  const lineColor = applyAccent.includes('Headings Line')
    ? accentColor
    : '#cbd5e1';

  const headingContent = (
    <div className="flex items-center gap-2">

      {settings.icon === 'Filled' && (
        <span
          className="rounded-full p-0.5 shrink-0"
          style={{ backgroundColor: headingColor }}
        >
          <Award size={12} className="text-white" />
        </span>
      )}

      {settings.icon === 'Outline' && (
        <Award
          size={12}
          style={{ color: headingColor }}
        />
      )}

      <span
        className={`${sizes[settings.size] || 'text-sm'} font-bold`}
        style={{
          color: headingColor,
          textTransform:
            settings.capitalization === 'Uppercase'
              ? 'uppercase'
              : 'none',
        }}
      >
        {title}
      </span>

    </div>
  );

  switch (settings.style) {

    case 'Boxed':
      return (
        <div
          className="p-2 mb-3 border"
          style={{ borderColor: lineColor }}
        >
          {headingContent}
        </div>
      );

    case 'Solid':
      return (
        <div
          className="p-2 mb-3"
          style={{ backgroundColor: accentColor + '20' }}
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
            borderBottom: `2px solid ${lineColor}`,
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
            borderLeft: `4px solid ${lineColor}`,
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
            borderBottom: `2px dashed ${lineColor}`,
          }}
        >
          {headingContent}
        </div>
      );

    case 'SingleLine':
      return (
        <div className="flex items-center gap-3 mb-3">
          {headingContent}
          <div
            className="flex-1 h-px"
            style={{ backgroundColor: lineColor }}
          />
        </div>
      );

    case 'BottomLine':
    default:
      return (
        <div
          className="pb-1 mb-3"
          style={{
            borderBottom: `1px solid ${lineColor}`,
          }}
        >
          {headingContent}
        </div>
      );
  }
};

const RenderSkillLevel = ({
  level,
  levelStyle,
  accentColor,
}) => {
  if (!level || levelStyle === 'none') return null;

  const levelMap = {
    beginner: 1,
    competent: 2,
    proficient: 3,
    expert: 4,
  };

  const number = levelMap[level] || 3;

  if (levelStyle === 'bar') {
    return (
      <div className="w-full bg-slate-200 rounded-full h-1.5 mt-1 overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{
            width: `${number * 25}%`,
            backgroundColor: accentColor,
          }}
        />
      </div>
    );
  }

  if (levelStyle === 'dots') {
    return (
      <div className="flex gap-1 mt-1">

        {Array.from({ length: 4 }, (_, index) => (
          <span
            key={index}
            className="w-2 h-2 rounded-full"
            style={{
              backgroundColor:
                index < number
                  ? accentColor
                  : '#e2e8f0',
            }}
          />
        ))}

      </div>
    );
  }

  if (levelStyle === 'text') {
    return (
      <span className="text-slate-500 text-xs ml-1 capitalize">
        ({level})
      </span>
    );
  }

  return null;
};

export default function SkillsSection({
  content,
  settings,
  globalSettings,
}) {

  const skills = (
    Array.isArray(content) ? content : []
  ).filter(skill => !skill.hidden);

  const displayStyle =
    settings.displayStyle || 'professional';

  const entrySpacing =
    settings.spacing?.entrySpacing || '2px';

  const lineHeight =
    settings.spacing?.lineHeight || '1.2';

  const fontSize =
    globalSettings.fontSize || '9.5pt';

  const levelStyle =
    settings.levelStyle || 'none';

  const accentColor =
    settings.colors?.accent || '#3b82f6';

  const applyAccent =
    settings.colors?.applyAccent || [];

  const skillNameColor =
    applyAccent.includes('Skill Name')
      ? accentColor
      : '#1e293b';

  const indicatorColor =
    applyAccent.includes('Dots/Bars/Bubbles')
      ? accentColor
      : '#3b82f6';

  const commonStyle = {
    fontSize,
    lineHeight,
    overflowWrap: 'anywhere',
    whiteSpace: 'normal',
  };

  const renderSkills = () => {

    switch (displayStyle) {

      // NEW PROFESSIONAL CATEGORY LAYOUT
      case 'professional': {

        const groups =
          groupProfessionalSkills(skills);

        return (
          <div
            className="flex flex-col min-w-0"
            style={{
              gap: entrySpacing,
              ...commonStyle,
            }}
          >

            {groups.map(({ category, text }, index) => (

              <p
                key={`${category}-${index}`}
                className="text-slate-900 m-0 min-w-0 break-words"
              >

                {category && (
                  <strong style={{ color: skillNameColor }}>
                    {category}:{' '}
                  </strong>
                )}

                {text}

              </p>

            ))}

          </div>
        );

      }

      // EXISTING GRID LAYOUT
      case 'grid':

        return (
          <div
            className="grid min-w-0"
            style={{
              gridTemplateColumns: `repeat(${
                settings.gridColumns || '2'
              }, minmax(0, 1fr))`,
              gap: entrySpacing,
              ...commonStyle,
            }}
          >

            {skills.map((skill, index) => (
              <div
                key={skill.id || index}
                className="min-w-0"
              >

                <p
                  className="font-medium break-words"
                  style={{ color: skillNameColor }}
                >
                  {skill.name}

                  {levelStyle === 'text' && (
                    <RenderSkillLevel
                      level={skill.level}
                      levelStyle="text"
                      accentColor={indicatorColor}
                    />
                  )}
                </p>

                {levelStyle !== 'text' && (
                  <RenderSkillLevel
                    level={skill.level}
                    levelStyle={levelStyle}
                    accentColor={indicatorColor}
                  />
                )}

              </div>
            ))}

          </div>
        );

      // EXISTING COMPACT LAYOUT
      case 'compact': {

        const separator =
          settings.compactStyle === 'pipe'
            ? ' | '
            : settings.compactStyle === 'bullet'
              ? ' • '
              : ', ';

        return (
          <p
            className="min-w-0 break-words"
            style={{
              ...commonStyle,
              color: skillNameColor,
            }}
          >

            {skills.map((skill, index) => (
              <span key={skill.id || index}>

                {skill.name}

                {levelStyle === 'text' && (
                  <RenderSkillLevel
                    level={skill.level}
                    levelStyle="text"
                    accentColor={indicatorColor}
                  />
                )}

                {index < skills.length - 1 && separator}

              </span>
            ))}

          </p>
        );

      }

      // EXISTING BAR LAYOUT
      case 'bar':

        return (
          <div
            className="flex flex-col"
            style={{ gap: entrySpacing }}
          >
            {skills.map((skill, index) => (
              <div
                key={skill.id || index}
                style={commonStyle}
              >
                <p style={{ color: skillNameColor }}>
                  {skill.name}
                </p>

                <RenderSkillLevel
                  level={skill.level}
                  levelStyle="bar"
                  accentColor={indicatorColor}
                />
              </div>
            ))}
          </div>
        );

      // EXISTING BUBBLE LAYOUT
      case 'bubble':

        return (
          <div
            className="flex flex-wrap"
            style={{ gap: entrySpacing }}
          >

            {skills.map((skill, index) => (

              <span
                key={skill.id || index}
                className="px-3 py-1 rounded-full max-w-full break-words"
                style={{
                  ...commonStyle,
                  backgroundColor: indicatorColor + '20',
                  color: indicatorColor,
                }}
              >

                {skill.name}

              </span>

            ))}

          </div>
        );

      default:
        return (
          <p style={commonStyle}>
            {skills.map(skill => skill.name).join(', ')}
          </p>
        );
    }
  };

  return (

    <section
      className="min-w-0 max-w-full"
      style={{
        margin: `${
          settings.spacing?.marginTB || '0px'
        } ${
          settings.spacing?.marginLR || '0px'
        }`,
      }}
    >

      {settings.showSectionTitle !== false && (

        <RenderSectionHeading
          title={settings.sectionTitle || 'Skills'}
          settings={settings.heading}
          accentColor={accentColor}
          applyAccent={applyAccent}
        />

      )}

      {skills.length > 0
        ? renderSkills()
        : (
          <p
            className="text-slate-500"
            style={commonStyle}
          >
            Add your skills from the Content panel.
          </p>
        )
      }

    </section>

  );
}