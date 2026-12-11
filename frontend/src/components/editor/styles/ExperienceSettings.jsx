'use client';
import { ToggleLeft, ToggleRight, ChevronsUpDown, Box } from 'lucide-react';
// --- Removed local SettingRow definition ---
// --- Import Switch and SettingRow ---
import { Switch, SettingRow } from './StyleControls'; 

// --- REMOVED local Switch definition ---
// const Switch = ({ checked, onChange, name, label }) => ( ... );

export default function ExperienceSettings({ settings, onSettingsChange, sectionId }) {

  const handleChange = (name, value) => {
    // Correctly update the specific section's settings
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

      <SettingRow label="Heading Order">
        <div className="flex gap-2">
          <button
            onClick={() => handleChange('titleFirst', true)}
            className={`flex-1 flex items-center justify-center gap-2 p-2 rounded-lg border text-sm transition-all ${
              settings.titleFirst
                ? 'bg-blue-600 text-white border-blue-700 shadow'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
             Job Title First
          </button>
           <button
            onClick={() => handleChange('titleFirst', false)}
            className={`flex-1 flex items-center justify-center gap-2 p-2 rounded-lg border text-sm transition-all ${
              !settings.titleFirst
                ? 'bg-blue-600 text-white border-blue-700 shadow'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
             Company First
          </button>
        </div>
      </SettingRow>
      
      <SettingRow label="Group Promotions">
        <Switch
          label={settings.groupPromotions ? "Group roles at same company" : "List each role separately"}
          name="groupPromotions"
          checked={settings.groupPromotions}
          onChange={handleChange}
        />
      </SettingRow>

    </div>
  );
}
