'use client';
// We import the controls from your existing file
import { RadioGroup, IconButtonGroup } from './StyleControls';
// --- Visual Icons for Heading Styles (from image_27403c.png) ---
const headingStyleIcons = {
  SingleLine: <div className="w-10/12 h-4 flex items-center"><div className="w-full h-0.5 bg-slate-400" /></div>,
  Boxed: <div className="w-10/12 h-4 border border-slate-400 rounded-sm" />,
  Solid: <div className="w-10/12 h-4 bg-blue-500 rounded-sm" />,
  DoubleLine: <div className="w-10/12 h-4 flex flex-col justify-center gap-1"><div className="h-0.5 bg-blue-500" /><div className="h-0.5 bg-blue-500" /></div>,
  BottomLine: <div className="w-10/12 h-4 border-b-2 border-slate-400" />,
  Side: <div className="w-10/12 h-4 border-l-4 border-slate-400" />,
  Wavy: <div className="w-10/12 h-4 border-b-2 border-slate-400 border-dashed" />,
};


export default function SectionHeadingSettings({ settings, onChange }) {
  
  const handleChange = (field, value) => {
    // This updates the nested 'heading' object, e.g., { ...settings, style: 'Solid' }
    onChange({ ...settings, [field]: value });
  };

  return (
    <div className="space-y-4">
      {/* 1. Style (image_27403c.png) */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">Style</label>
        <IconButtonGroup
          value={settings.style}
          onChange={(value) => handleChange('style', value)}
          options={[
            { value: 'SingleLine', label: 'Single Line', icon: headingStyleIcons.SingleLine },
            { value: 'Boxed', label: 'Boxed', icon: headingStyleIcons.Boxed },
            { value: 'Solid', label: 'Solid', icon: headingStyleIcons.Solid },
            { value: 'DoubleLine', label: 'Double Line', icon: headingStyleIcons.DoubleLine },
            { value: 'BottomLine', label: 'Bottom Line', icon: headingStyleIcons.BottomLine },
            { value: 'Side', label: 'Side Line', icon: headingStyleIcons.Side },
            { value: 'Wavy', label: 'Wavy', icon: headingStyleIcons.Wavy },
          ]}
          columns={4} // We can set this to 4 to match the image
        />
      </div>

      {/* 2. Capitalization (image_27403c.png) */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">Capitalization</label>
        <RadioGroup
          value={settings.capitalization}
          onChange={(value) => handleChange('capitalization', value)}
          options={[
            { value: 'Capitalize', label: 'Capitalize' },
            { value: 'Uppercase', label: 'Uppercase' },
          ]}
        />
      </div>

      {/* 3. Size (image_27403c.png) */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">Size</label>
        <RadioGroup
          value={settings.size}
          onChange={(value) => handleChange('size', value)}
          options={[
            { value: 'S', label: 'S' },
            { value: 'M', label: 'M' },
            { value: 'L', label: 'L' },
            { value: 'XL', label: 'XL' },
          ]}
        />
      </div>

      {/* 4. Icons (image_27403c.png) */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">Icons</label>
        <RadioGroup
          value={settings.icon}
          onChange={(value) => handleChange('icon', value)}
          options={[
            { value: 'None', label: 'None' },
            { value: 'Outline', label: 'Outline' },
            { value: 'Filled', label: 'Filled' },
          ]}
          columns={3}
        />
      </div>
    </div>
  );
}

