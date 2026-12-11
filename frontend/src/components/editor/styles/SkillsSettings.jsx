'use client';
import { useState } from 'react';
import SectionHeadingSettings from './SectionHeadingSettings';
import {
  SettingRow,
  RadioGroup,
  IconButtonGroup, // Keep IconButtonGroup for Grid Columns
  SliderControl,
  ColorPicker,
  FancyCheckbox,
  Switch
} from './StyleControls';
// Import icons relevant to skill display styles
import { LayoutGrid, List, BarChart, MessageSquare, MoreHorizontal } from 'lucide-react';

export default function SkillsSettings({ settings, onSettingsChange, sectionId }) {

  const handleChange = (field, value) => {
    onSettingsChange(sectionId, { ...settings, [field]: value });
  };

  const handleNestedChange = (objectName, field, value) => {
    onSettingsChange(sectionId, {
      ...settings,
      [objectName]: {
        ...settings[objectName],
        [field]: value
      }
    });
  };

  const handleAccentApplyChange = (field) => {
    const currentItems = settings.colors?.applyAccent || [];
    const isChecked = currentItems.includes(field);
    let newItems;
    if (isChecked) {
      newItems = currentItems.filter(item => item !== field);
    } else {
      newItems = [...currentItems, field];
    }
    handleNestedChange('colors', 'applyAccent', newItems);
  };

  return (
    <div className="space-y-4">
      {/* Show Section Title Toggle */}
      <SettingRow label="Show Section Title">
        <Switch
          label={settings.showSectionTitle !== false ? "Visible" : "Hidden"}
          name="showSectionTitle"
          checked={settings.showSectionTitle !== false}
          onChange={handleChange}
        />
      </SettingRow>

      {/* Section Title Text Input (Conditional) */}
      {settings.showSectionTitle !== false && (
        <SettingRow label="Section Title Text">
          <input
            type="text"
            name="sectionTitle"
            value={settings.sectionTitle || 'Skills'}
            onChange={(e) => handleChange('sectionTitle', e.target.value)}
            className="w-full px-4 py-2 bg-slate-50 text-slate-900 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </SettingRow>
      )}

      {/* 1. Display Style Settings (Adapted from Certifications Layout) */}
      <SettingRow label="Display Style">
        <RadioGroup
          value={settings.displayStyle || 'grid'} // Default to grid
          onChange={(value) => handleChange('displayStyle', value)}
          options={[
            { value: 'grid', label: 'Grid', icon: <LayoutGrid size={16}/> },
            { value: 'compact', label: 'Compact', icon: <List size={16}/> },
            { value: 'bar', label: 'Bar', icon: <BarChart size={16}/> },
            { value: 'bubble', label: 'Bubble', icon: <MessageSquare size={16}/> },
          ]}
        />
        {/* Conditional Grid Columns */}
        {settings.displayStyle === 'grid' && (
          <div className="mt-4 bg-white p-3 rounded-lg border border-slate-200/75">
             <label className="block text-xs font-medium text-slate-600 mb-2">Grid Columns</label>
             {/* Using IconButtonGroup like Certifications for visual columns */}
             <IconButtonGroup
                value={settings.gridColumns || '2'}
                onChange={(value) => handleChange('gridColumns', value)}
                 options={[
                    { value: '1', label: '1 Col', icon: <div className="w-full h-full bg-slate-300 rounded-sm" /> },
                    { value: '2', label: '2 Col', icon: <div className="grid grid-cols-2 gap-1 w-full h-full"><div className="bg-slate-300 rounded-sm" /><div className="bg-slate-300 rounded-sm" /></div> },
                    { value: '3', label: '3 Col', icon: <div className="grid grid-cols-3 gap-1 w-full h-full"><div className="bg-slate-300 rounded-sm" /><div className="bg-slate-300 rounded-sm" /><div className="bg-slate-300 rounded-sm" /></div> },
                    { value: '4', label: '4 Col', icon: <div className="grid grid-cols-4 gap-1 w-full h-full"><div className="bg-slate-300 rounded-sm" /><div className="bg-slate-300 rounded-sm" /><div className="bg-slate-300 rounded-sm" /><div className="bg-slate-300 rounded-sm" /></div> },
                ]}
              />
          </div>
        )}
         {/* Conditional Compact Style */}
        {settings.displayStyle === 'compact' && (
          <div className="mt-4 bg-white p-3 rounded-lg border border-slate-200/75">
             <label className="block text-xs font-medium text-slate-600 mb-2">Compact Separator</label>
             <RadioGroup
                value={settings.compactStyle || 'bullet'}
                onChange={(value) => handleChange('compactStyle', value)}
                options={[ { value: 'bullet', label: 'Bullet (•)' }, { value: 'pipe', label: 'Pipe (|)' }, { value: 'comma', label: 'Comma (,)' } ]}
              />
          </div>
        )}
      </SettingRow>

       {/* 2. Skill Level Display (Specific to Skills) */}
       <SettingRow label="Skill Level Display">
         <RadioGroup
            value={settings.levelStyle || 'bar'}
            onChange={(value) => handleChange('levelStyle', value)}
            options={[
              { value: 'bar', label: 'Bar', icon: <BarChart size={16}/> },
              { value: 'dots', label: 'Dots', icon: <MoreHorizontal size={16}/> },
              { value: 'text', label: 'Text', icon: <span className="text-xs font-bold"> T </span> },
              { value: 'none', label: 'None', icon: <span className="text-slate-400">Ø</span> },
            ]}
          />
      </SettingRow>


      {/* 3. Spacing Settings (Same as Certifications) */}
      <SettingRow label="Spacing">
         <div className="space-y-2">
            <SliderControl
              label="Line Height"
              value={settings.spacing?.lineHeight || '1.5'}
              unit=""
              onChange={(value) => handleNestedChange('spacing', 'lineHeight', value)}
              min={1} max={2.5} step={0.05}
            />
            <SliderControl
              label="Left & Right Margin"
              value={settings.spacing?.marginLR || '0px'}
              unit="px"
              onChange={(value) => handleNestedChange('spacing', 'marginLR', value)}
              min={0} max={40} step={2}
            />
            <SliderControl
              label="Top & Bottom Margin"
              value={settings.spacing?.marginTB || '0px'}
              unit="px"
              onChange={(value) => handleNestedChange('spacing', 'marginTB', value)}
              min={0} max={40} step={2}
            />
            <SliderControl
              label="Space Between Skills" // Renamed label
              value={settings.spacing?.entrySpacing || '8px'}
              unit="px"
              onChange={(value) => handleNestedChange('spacing', 'entrySpacing', value)}
              min={0} max={32} step={2}
            />
         </div>
      </SettingRow>

      {/* 4. Color Settings (Same as Certifications, adjusted labels) */}
      <SettingRow label="Colors">
        <div className="space-y-2">
            <div className="bg-white p-3 rounded-lg border border-slate-200/75">
                <label className="text-xs font-medium text-slate-600 mb-2 block">Accent Color</label>
                <ColorPicker
                  value={settings.colors?.accent || '#3b82f6'}
                  onChange={(value) => handleNestedChange('colors', 'accent', value)}
                />
            </div>
            <div className="bg-white p-3 rounded-lg border border-slate-200/75">
                <label className="text-xs font-medium text-slate-600 mb-2 block">Apply accent color</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {/* --- Adjusted Labels --- */}
                    <FancyCheckbox label="Skill Name" checked={settings.colors?.applyAccent?.includes('Skill Name')} onChange={() => handleAccentApplyChange('Skill Name')} />
                    <FancyCheckbox label="Dots/Bars/Bubbles" checked={settings.colors?.applyAccent?.includes('Dots/Bars/Bubbles')} onChange={() => handleAccentApplyChange('Dots/Bars/Bubbles')} />
                    <FancyCheckbox label="Headings" checked={settings.colors?.applyAccent?.includes('Headings')} onChange={() => handleAccentApplyChange('Headings')} />
                    <FancyCheckbox label="Headings Line" checked={settings.colors?.applyAccent?.includes('Headings Line')} onChange={() => handleAccentApplyChange('Headings Line')} />
                </div>
            </div>
        </div>
      </SettingRow>

      {/* 5. Section Heading Settings (Same as Certifications) */}
      <SettingRow label="Section Heading">
        <div className="bg-white p-3 rounded-lg border border-slate-200/75">
          <SectionHeadingSettings
            settings={settings.heading || { style: 'BottomLine', capitalization: 'Uppercase', size: 'M', icon: 'None' }}
            onChange={(newHeadingSettings) => handleChange('heading', newHeadingSettings)}
          />
        </div>
      </SettingRow>
    </div>
  );
}

