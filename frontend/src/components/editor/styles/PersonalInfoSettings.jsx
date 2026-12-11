'use client';
import { Image, AlignLeft, AlignCenter, AlignRight, Columns, Rows, Dot, Minus, ToggleLeft, ToggleRight, Circle, Square, Star } from 'lucide-react';
// --- Removed local SettingRow and RadioGroup definitions ---
// --- Import controls ---
import { SettingRow, RadioGroup, Switch } from './StyleControls';

// --- REMOVED local Select definition ---
// const Select = ({ value, name, onChange, children }) => ( ... );

// --- REMOVED local Switch definition ---
// const Switch = ({ checked, onChange, name, label }) => ( ... );


export default function PersonalInfoSettings({ settings, onSettingsChange, sectionId }) {
  

  // This single handler updates the state in page.jsx
  const handleChange = (name, value) => {
    // FIX: Use the sectionId prop here
    // FIX: Pass the whole updated settings object
    onSettingsChange(sectionId, { ...settings, [name]: value });
  };

  return (
    <div className="space-y-4">
      <SettingRow label="Show Section Title">
        <Switch 
          label={settings.showSectionTitle ? "Visible" : "Hidden"}
          name="showSectionTitle"
          checked={settings.showSectionTitle}
          onChange={handleChange}
        />
      </SettingRow>
      
      {settings.showSectionTitle && (
        <SettingRow label="Section Title Text">
          <input
            type="text"
            name="sectionTitle"
            value={settings.sectionTitle}
            onChange={(e) => handleChange('sectionTitle', e.target.value)}
            className="w-full px-4 py-2 bg-slate-50 text-slate-900 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </SettingRow>
      )}

      <SettingRow label="Show Photo">
        <Switch 
          label={settings.showPhoto ? "Visible" : "Hidden"}
          name="showPhoto"
          checked={settings.showPhoto}
          onChange={handleChange}
        />
      </SettingRow>

      <SettingRow label="Alignment">
        <RadioGroup
          name="align"
          value={settings.align}
          onChange={(value) => handleChange('align', value)} // Pass value directly for RadioGroup
          options={[
            { label: 'Left', value: 'left', icon: <AlignLeft size={16} /> },
            { label: 'Center', value: 'center', icon: <AlignCenter size={16} /> },
            { label: 'Right', value: 'right', icon: <AlignRight size={16} /> },
          ]}
        />
      </SettingRow>

      <SettingRow label="Contact Info Arrangement">
        <RadioGroup
          name="arrangement"
          value={settings.arrangement}
          onChange={(value) => handleChange('arrangement', value)} // Pass value directly for RadioGroup
          options={[
            { label: 'Inline', value: 'inline', icon: <Rows size={16} /> },
            { label: 'Columns', value: 'columns', icon: <Columns size={16} /> },
          ]}
        />
      </SettingRow>

      {/* Conditional Setting: Only show if arrangement is 'inline' */}
      {settings.arrangement === 'inline' && (
        <SettingRow label="Inline Separator">
          <RadioGroup
            name="separator"
            value={settings.separator}
            onChange={(value) => handleChange('separator', value)} // Pass value directly for RadioGroup
            options={[
              { label: 'Icon', value: 'icon', icon: <Star size={16} /> }, // Using Star as placeholder
              { label: 'Bar', value: 'bar', icon: <Minus size={16} /> },
              { label: 'Dot', value: 'dot', icon: <Dot size={16} /> },
            ]}
          />
        </SettingRow>
      )}
      
      {/* Conditional Setting: Only show if an icon is visible */}
      {(settings.arrangement === 'columns' || (settings.arrangement === 'inline' && settings.separator === 'icon')) && (
        <SettingRow label="Icon Style">
           <RadioGroup
            name="iconStyle"
            value={settings.iconStyle}
            onChange={(value) => handleChange('iconStyle', value)} // Pass value directly for RadioGroup
            options={[
              { label: 'Filled', value: 'filled', icon: <Circle fill="currentColor" size={16} /> }, 
              { label: 'Outline', value: 'outline', icon: <Circle size={16} /> },
              // { label: 'Square', value: 'square', icon: <Square size={16} /> }, // Example
            ]}
          />
        </SettingRow>
      )}

    </div>
  );
}
