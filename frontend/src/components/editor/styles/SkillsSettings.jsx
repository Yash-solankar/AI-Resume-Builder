'use client';

import SectionHeadingSettings from './SectionHeadingSettings';

import {
  SettingRow,
  RadioGroup,
  IconButtonGroup,
  SliderControl,
  ColorPicker,
  FancyCheckbox,
  Switch,
} from './StyleControls';

import {
  LayoutGrid,
  List,
  BarChart,
  MessageSquare,
  MoreHorizontal,
  AlignLeft,
} from 'lucide-react';

export default function SkillsSettings({
  settings,
  onSettingsChange,
  sectionId,
}) {

  const displayStyle =
    settings.displayStyle || 'professional';

  const handleChange = (field, value) => {

    onSettingsChange(sectionId, {
      ...settings,
      [field]: value,

      ...(field === 'displayStyle' &&
        value === 'professional'
        ? { levelStyle: 'none' }
        : {}),
    });

  };

  const handleNestedChange = (objectName, field, value) => {

    onSettingsChange(sectionId, {
      ...settings,
      [objectName]: {
        ...settings[objectName],
        [field]: value,
      },
    });

  };

  const handleAccentApplyChange = field => {

    const items = settings.colors?.applyAccent || [];

    const nextItems = items.includes(field)
      ? items.filter(item => item !== field)
      : [...items, field];

    handleNestedChange(
      'colors',
      'applyAccent',
      nextItems
    );

  };

  return (
    <div className="space-y-4">

      <SettingRow label="Show Section Title">
        <Switch
          label={
            settings.showSectionTitle !== false
              ? 'Visible'
              : 'Hidden'
          }
          name="showSectionTitle"
          checked={settings.showSectionTitle !== false}
          onChange={handleChange}
        />
      </SettingRow>

      {settings.showSectionTitle !== false && (
        <SettingRow label="Section Title">
          <input
            value={settings.sectionTitle || 'Skills'}
            onChange={e =>
              handleChange('sectionTitle', e.target.value)
            }
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg"
          />
        </SettingRow>
      )}

      <SettingRow label="Display Style">

        <RadioGroup
          value={displayStyle}
          onChange={value =>
            handleChange('displayStyle', value)
          }
          options={[
            {
              value: 'professional',
              label: 'Professional',
              icon: <AlignLeft size={16} />,
            },
            {
              value: 'grid',
              label: 'Grid',
              icon: <LayoutGrid size={16} />,
            },
            {
              value: 'compact',
              label: 'Compact',
              icon: <List size={16} />,
            },
            {
              value: 'bar',
              label: 'Bar',
              icon: <BarChart size={16} />,
            },
            {
              value: 'bubble',
              label: 'Bubble',
              icon: <MessageSquare size={16} />,
            },
          ]}
        />

        {displayStyle === 'professional' && (
          <p className="text-xs text-slate-500 mt-2">
            Category names appear in bold, followed by
            comma-separated skills without progress bars.
          </p>
        )}

        {displayStyle === 'grid' && (
          <div className="mt-4 p-3 border rounded-lg">

            <label className="text-xs font-medium">
              Grid Columns
            </label>

            <IconButtonGroup
              value={settings.gridColumns || '2'}
              onChange={value =>
                handleChange('gridColumns', value)
              }
              options={[1, 2, 3, 4].map(count => ({
                value: String(count),
                label: `${count} Col`,
                icon: (
                  <div
                    className="grid gap-1 w-full h-full"
                    style={{
                      gridTemplateColumns:
                        `repeat(${count}, 1fr)`,
                    }}
                  >
                    {Array.from(
                      { length: count },
                      (_, index) => (
                        <div
                          key={index}
                          className="bg-slate-300 rounded-sm"
                        />
                      )
                    )}
                  </div>
                ),
              }))}
            />

          </div>
        )}

        {displayStyle === 'compact' && (
          <div className="mt-4 p-3 border rounded-lg">

            <label className="text-xs font-medium">
              Separator
            </label>

            <RadioGroup
              value={settings.compactStyle || 'comma'}
              onChange={value =>
                handleChange('compactStyle', value)
              }
              options={[
                { value: 'comma', label: 'Comma (,)' },
                { value: 'pipe', label: 'Pipe (|)' },
                { value: 'bullet', label: 'Bullet (•)' },
              ]}
            />

          </div>
        )}

      </SettingRow>

      {['grid', 'compact'].includes(displayStyle) && (

        <SettingRow label="Skill Level Display">

          <RadioGroup
            value={settings.levelStyle || 'none'}
            onChange={value =>
              handleChange('levelStyle', value)
            }
            options={[
              {
                value: 'bar',
                label: 'Bar',
                icon: <BarChart size={16} />,
              },
              {
                value: 'dots',
                label: 'Dots',
                icon: <MoreHorizontal size={16} />,
              },
              {
                value: 'text',
                label: 'Text',
                icon: <span>T</span>,
              },
              {
                value: 'none',
                label: 'None',
              },
            ].filter(option =>
              displayStyle !== 'compact' ||
              ['text', 'none'].includes(option.value)
            )}
          />

        </SettingRow>

      )}

      <SettingRow label="Spacing">

        <div className="space-y-2">

          <SliderControl
            label="Line Height"
            value={settings.spacing?.lineHeight || '1.2'}
            unit=""
            min={1}
            max={2.5}
            step={0.05}
            onChange={value =>
              handleNestedChange(
                'spacing',
                'lineHeight',
                value
              )
            }
          />

          <SliderControl
            label="Left & Right Margin"
            value={settings.spacing?.marginLR || '0px'}
            min={0}
            max={40}
            step={2}
            unit="px"
            onChange={value =>
              handleNestedChange('spacing', 'marginLR', value)
            }
          />

          <SliderControl
            label="Top & Bottom Margin"
            value={settings.spacing?.marginTB || '0px'}
            min={0}
            max={40}
            step={2}
            unit="px"
            onChange={value =>
              handleNestedChange('spacing', 'marginTB', value)
            }
          />

          <SliderControl
            label="Space Between Skills"
            value={settings.spacing?.entrySpacing || '2px'}
            min={0}
            max={32}
            step={1}
            unit="px"
            onChange={value =>
              handleNestedChange('spacing', 'entrySpacing', value)
            }
          />

        </div>

      </SettingRow>

      <SettingRow label="Colors">

        <div className="space-y-3">

          <ColorPicker
            value={settings.colors?.accent || '#3b82f6'}
            onChange={value =>
              handleNestedChange('colors', 'accent', value)
            }
          />

          {[
            'Skill Name',
            'Dots/Bars/Bubbles',
            'Headings',
            'Headings Line',
          ].filter(field =>
            displayStyle !== 'professional' ||
            field !== 'Dots/Bars/Bubbles'
          ).map(field => (

            <FancyCheckbox
              key={field}
              label={field}
              checked={
                settings.colors?.applyAccent?.includes(field)
                || false
              }
              onChange={() =>
                handleAccentApplyChange(field)
              }
            />

          ))}

        </div>

      </SettingRow>

      <SettingRow label="Section Heading">

        <SectionHeadingSettings
          settings={
            settings.heading || {
              style: 'BottomLine',
              capitalization: 'Capitalize',
              size: 'S',
              icon: 'None',
            }
          }
          onChange={value =>
            handleChange('heading', value)
          }
        />

      </SettingRow>

    </div>
  );
}