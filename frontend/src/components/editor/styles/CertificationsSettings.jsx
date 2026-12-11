'use client';
import { useState } from 'react';
import SectionHeadingSettings from './SectionHeadingSettings';
import {
  SettingRow,
  RadioGroup,
  IconButtonGroup,
  SliderControl,
  ColorPicker,
  // FontPicker, // <-- REMOVED IMPORT
  FancyCheckbox
} from './StyleControls';


export default function CertificationsSettings({ settings, onSettingsChange, sectionId }) {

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
    const currentItems = settings.colors.applyAccent || [];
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
      {/* 1. Layout Settings (This is now a card) */}
      <SettingRow label="Layout">
        <RadioGroup
          value={settings.layout}
          onChange={(value) => handleChange('layout', value)}
          options={[
            { value: 'Grid', label: 'Grid' },
            { value: 'Compact', label: 'Compact' },
            { value: 'Bubble', label: 'Bubble' },
          ]}
        />
        {settings.layout === 'Grid' && (
          <div className="mt-4">
            <IconButtonGroup
              value={settings.gridStyle}
              onChange={(value) => handleChange('gridStyle', value)}
              options={[
                { value: 'Grid-1', label: '1 Col', icon: <div className="w-full h-full bg-slate-300 rounded-sm" /> },
                { value: 'Grid-2', label: '2 Col', icon: <div className="grid grid-cols-2 gap-1 w-full h-full"><div className="bg-slate-300 rounded-sm" /><div className="bg-slate-300 rounded-sm" /></div> },
                { value: 'Grid-3', label: '3 Col', icon: <div className="grid grid-cols-3 gap-1 w-full h-full"><div className="bg-slate-300 rounded-sm" /><div className="bg-slate-300 rounded-sm" /><div className="bg-slate-300 rounded-sm" /></div> },
                { value: 'Grid-4', label: '4 Col', icon: <div className="grid grid-cols-4 gap-1 w-full h-full"><div className="bg-slate-300 rounded-sm" /><div className="bg-slate-300 rounded-sm" /><div className="bg-slate-300 rounded-sm" /><div className="bg-slate-300 rounded-sm" /></div> },
              ]}
            />
          </div>
        )}
      </SettingRow>

      {/* 2. Spacing Settings (This is now a card) */}
      <SettingRow label="Spacing">
         <div className="space-y-2">
            <SliderControl
              label="Line Height"
              value={settings.spacing.lineHeight}
              unit="" 
              onChange={(value) => handleNestedChange('spacing', 'lineHeight', value)}
              min={1} max={2.5} step={0.05}
            />
            <SliderControl
              label="Left & Right Margin"
              value={settings.spacing.marginLR}
              unit="px"
              onChange={(value) => handleNestedChange('spacing', 'marginLR', value)}
              min={0} max={40} step={2}
            />
            <SliderControl
              label="Top & Bottom Margin"
              value={settings.spacing.marginTB}
              unit="px"
              onChange={(value) => handleNestedChange('spacing', 'marginTB', value)}
              min={0} max={40} step={2}
            />
            <SliderControl
              label="Space Between Entries"
              value={settings.spacing.entrySpacing}
              unit="px"
              onChange={(value) => handleNestedChange('spacing', 'entrySpacing', value)}
              min={0} max={32} step={2}
            />
         </div>
      </SettingRow>

      {/* 3. Color Settings (This is now a card) */}
      <SettingRow label="Colors">
        <div className="space-y-2">
            <div className="bg-white p-3 rounded-lg border border-slate-200/75">
                <label className="text-xs font-medium text-slate-600 mb-2 block">Accent Color</label>
                <ColorPicker
                  value={settings.colors.accent}
                  onChange={(value) => handleNestedChange('colors', 'accent', value)}
                />
            </div>
            <div className="bg-white p-3 rounded-lg border border-slate-200/75">
                <label className="text-xs font-medium text-slate-600 mb-2 block">Apply accent color</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <FancyCheckbox label="Name" checked={settings.colors.applyAccent.includes('Name')} onChange={() => handleAccentApplyChange('Name')} />
                    <FancyCheckbox label="Dots/Bars/Bubbles" checked={settings.colors.applyAccent.includes('Dots/Bars/Bubbles')} onChange={() => handleAccentApplyChange('Dots/Bars/Bubbles')} />
                    <FancyCheckbox label="Headings" checked={settings.colors.applyAccent.includes('Headings')} onChange={() => handleAccentApplyChange('Headings')} />
                    <FancyCheckbox label="Headings Line" checked={settings.colors.applyAccent.includes('Headings Line')} onChange={() => handleAccentApplyChange('Headings Line')} />
                </div>
            </div>
        </div>
      </SettingRow>

      {/* --- 4. FONT SETTINGS SECTION (REMOVED) --- */}

      {/* 5. Section Heading Settings (This is now a card) */}
      <SettingRow label="Section Heading">
        <div className="bg-white p-3 rounded-lg border border-slate-200/75">
          <SectionHeadingSettings 
            settings={settings.heading} 
            onChange={(newHeadingSettings) => handleChange('heading', newHeadingSettings)} 
          />
        </div>
      </SettingRow>
    </div>
  );
}