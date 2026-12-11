'use client';
import { useState } from 'react';
import { Minus, Plus, Check } from 'lucide-react';

/* --- 1. Setting Row (Reusable Wrapper) --- */
// --- MODIFICATION ---
// This is now a self-contained "sub-card" for each group of settings.
// It has a background, border, padding, and rounded corners.
export const SettingRow = ({ label, children, helpText }) => (
  <div className="bg-slate-50/50 border border-slate-200/75 rounded-xl p-4 shadow-sm">
    <label className="block text-base font-semibold text-slate-800 mb-3">
      {label}
    </label>
    {/* The controls (children) will be placed inside this card */}
    {children}
    {helpText && <p className="text-xs text-slate-500 mt-2">{helpText}</p>}
  </div>
);

/* --- 2. Radio Group (Text Buttons) --- */
export const RadioGroup = ({ value, onChange, options }) => (
  <div className="flex gap-2 flex-wrap">
    {options.map(option => (
      <button
        key={option.value}
        onClick={() => onChange(option.value)}
        className={`flex-1 min-w-[60px] p-2 rounded-lg border text-sm font-medium transition-all ${
          value === option.value
            ? 'bg-blue-600 text-white border-blue-700 shadow'
            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50' // Changed bg to white
        }`}
      >
        {option.label}
      </button>
    ))}
  </div>
);

/* --- 3. Icon Button Group (Visual Buttons) --- */
export const IconButtonGroup = ({ value, onChange, options, columns = 4 }) => (
  <div className={`grid grid-cols-${columns} gap-2`}>
    {options.map(option => (
      <button
        key={option.value}
        onClick={() => onChange(option.value)}
        className={`p-2 rounded-lg border-2 transition-all h-12 flex items-center justify-center ${
          value === option.value
            ? 'border-blue-500 bg-blue-50'
            : 'border-slate-200 bg-white hover:border-slate-300'
        }`}
        title={option.label}
      >
        {option.icon}
      </button>
    ))}
  </div>
);

/* --- 4. Slider Control (UPGRADED) --- */
export const SliderControl = ({ label, value, unit, onChange, min = 0, max = 100, step = 1 }) => {
  const numValue = parseFloat(value) || 0;

  const handleSliderChange = (e) => {
    onChange(`${e.target.value}${unit}`);
  };

  const increment = () => {
    let nextVal = Math.min(numValue + step, max);
    if (step < 1) nextVal = parseFloat(nextVal.toFixed(2));
    onChange(`${nextVal}${unit}`);
  };

  const decrement = () => {
    let nextVal = Math.max(numValue - step, min);
    if (step < 1) nextVal = parseFloat(nextVal.toFixed(2));
    onChange(`${nextVal}${unit}`);
  };

  const percentage = ((numValue - min) / (max - min)) * 100;

  return (
    // --- MODIFICATION ---
    // Add a light background and padding to each individual slider group
    <div className="space-y-2 bg-white p-3 rounded-lg border border-slate-200/75">
      <div className="flex justify-between items-center">
        <label className="text-xs font-medium text-slate-600">{label}</label>
        <span className="text-sm font-semibold text-slate-800">{value}</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="relative flex-1 h-8 flex items-center">
          <div className="relative w-full h-2 bg-slate-200 rounded-full">
            <div 
              className="absolute top-0 left-0 h-2 bg-blue-600 rounded-full"
              style={{ width: `${percentage}%` }}
            />
            <div className="absolute w-full h-full flex items-center justify-between top-0 left-0 px-0.5">
              {[...Array(11)].map((_, i) => (
                <div key={i} className="w-px h-1 bg-slate-400" />
              ))}
            </div>
          </div>
          <div 
            className="absolute top-1/2 -translate-y-1/2 w-4 h-5 bg-blue-600 rounded-sm border-2 border-white shadow-md cursor-pointer"
            style={{ left: `calc(${percentage}% - 8px)` }} 
          />
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={numValue}
            onChange={handleSliderChange}
            className="absolute w-full h-full opacity-0 cursor-pointer"
          />
        </div>
        <button onClick={decrement} className="w-6 h-6 bg-slate-100 text-slate-600 rounded-md flex items-center justify-center hover:bg-slate-200 transition-all"><Minus size={14} /></button>
        <button onClick={increment} className="w-6 h-6 bg-slate-100 text-slate-600 rounded-md flex items-center justify-center hover:bg-slate-200 transition-all"><Plus size={14} /></button>
      </div>
    </div>
  );
};

/* --- 5. Color Picker (No changes needed) --- */
const colorOptions = [
  { name: 'Default Blue', value: '#3b82f6' },
  { name: 'Graphite', value: '#475569' },
  { name: 'Forest', value: '#16a34a' },
  { name: 'Ruby', value: '#dc2626' },
  { name: 'Amber', value: '#d97706' },
  { name: 'Violet', value: '#7c3aed' },
];

export const ColorPicker = ({ value, onChange }) => {
  const isCustomColor = !colorOptions.some(c => c.value === value);

  return (
    <div className="flex flex-wrap gap-3 items-center">
      {colorOptions.map(color => (
        <button
          key={color.value}
          onClick={() => onChange(color.value)}
          className={`w-8 h-8 rounded-full border-2 transition-all ${
            value === color.value 
              ? 'border-blue-500 scale-110 ring-2 ring-blue-300' 
              : 'border-white hover:border-slate-300' 
          }`}
          style={{ backgroundColor: color.value }}
          title={color.name}
        >
          {value === color.value && <Check size={16} className="text-white m-auto" />}
        </button>
      ))}
      <label 
        className={`relative w-8 h-8 rounded-full cursor-pointer border-2 transition-all ${
          isCustomColor 
            ? 'border-blue-500 scale-110 ring-2 ring-blue-300' 
            : 'border-slate-300 bg-slate-100 hover:border-slate-400' 
        }`}
        style={{ backgroundColor: isCustomColor ? value : undefined }}
        title="Custom Color"
      >
        <input
            type="color"
            value={value.startsWith('#') ? value : '#000000'} 
            onChange={(e) => onChange(e.target.value)}
            className="absolute w-full h-full opacity-0 cursor-pointer p-0 m-0 border-none"
        />
        {!isCustomColor && <div className="w-full h-full rounded-full bg-gradient-to-r from-red-500 via-yellow-500 to-blue-500 opacity-70" />}
      </label>
    </div>
  );
};

/* --- 6. Font Picker (No changes needed) --- */
const fontCategories = {
  Serif: [
    { name: 'Lora', family: 'Lora, serif' },
    { name: 'Source Serif Pro', family: '"Source Serif Pro", serif' },
    { name: 'Zilla Slab', family: '"Zilla Slab", serif' },
    { name: 'EB Garamond', family: '"EB Garamond", serif' },
  ],
  Sans: [
    { name: 'Inter', family: 'Inter, sans-serif' },
    { name: 'Roboto', family: '"Roboto", sans-serif' },
    { name: 'Lato', family: '"Lato", sans-serif' },
    { name: 'Montserrat', family: '"Montserrat", sans-serif' },
  ],
  Mono: [
    { name: 'Roboto Mono', family: '"Roboto Mono", monospace' },
    { name: 'Source Code Pro', family: '"Source Code Pro", monospace' },
    { name: 'Inconsolata', family: '"Inconsolata", monospace' },
  ],
};

export const FontPicker = ({ category, family, onCategoryChange, onFamilyChange }) => {
  return (
    <div className="space-y-4">
      {/* Category Picker */}
      <div className="grid grid-cols-3 gap-2">
        {Object.keys(fontCategories).map(catName => (
          <button
            key={catName}
            onClick={() => onCategoryChange(catName)}
            className={`p-2 rounded-lg border-2 h-16 flex items-center justify-center transition-all ${
              category === catName
                ? 'border-blue-500 bg-blue-50'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <span className="text-2xl" style={{ fontFamily: fontCategories[catName][0].family }}>Aa</span>
          </button>
        ))}
      </div>
      
      {/* Font Family Picker */}
      <div className="flex flex-wrap gap-2">
        {(fontCategories[category] || []).map(font => (
          <button
            key={font.name}
            onClick={() => onFamilyChange(font.family)}
            className={`px-3 py-1.5 rounded-lg border text-sm transition-all ${
              family === font.family
                ? 'bg-blue-600 text-white border-blue-700 shadow'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50' // bg-white
            }`}
            style={{ fontFamily: font.family }}
          >
            {font.name}
          </button>
        ))}
      </div>
    </div>
  );
};

/* --- 7. Fancy Checkbox (UPGRADED) --- */
export const FancyCheckbox = ({ label, checked, onChange }) => (
  <label 
    className="flex items-center gap-3 p-3 rounded-lg border-2 transition-all cursor-pointer"
    style={{ 
      borderColor: checked ? '#3b82f6' : '#e2e8f0', // blue-500 or slate-200
      backgroundColor: '#ffffff' // --- ALWAYS white to contrast with card bg
    }}
  >
    <div 
      className="w-5 h-5 rounded-md border-2 flex-shrink-0 flex items-center justify-center transition-all"
      style={{
        borderColor: checked ? '#2563eb' : '#94a3b8', // blue-600 or slate-400
        backgroundColor: checked ? '#3b82f6' : 'transparent' // blue-500
      }}
    >
      {checked && <Check size={14} className="text-white" />}
    </div>
    <input
      type="checkbox"
      checked={checked}
      onChange={onChange}
      className="hidden"
    />
    <span className="text-sm font-medium text-slate-700">{label}</span>
  </label>
);

/* --- 8. Switch Component (Added) --- */
export const Switch = ({ checked, onChange, name, label }) => (
  <button
    // Ensure onChange receives name and value correctly
    onClick={() => onChange(name, !checked)} 
    className="flex items-center justify-between w-full"
    type="button" // Prevent form submission if nested
  >
    <span className="text-sm font-medium text-slate-700">{label}</span>
    <div className={`p-1 w-12 rounded-full transition-colors ${checked ? 'bg-blue-600' : 'bg-slate-300'}`}>
      <div className={`h-4 w-4 bg-white rounded-full shadow transition-transform ${checked ? 'translate-x-6' : 'translate-x-0'}`} />
    </div>
  </button>
);
