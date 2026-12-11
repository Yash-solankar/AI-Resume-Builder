'use client';
import { v4 as uuidv4 } from 'uuid';
import { Plus, Trash2 } from 'lucide-react';

export default function SkillsForm({ content, updateListContent }) {
  const skills = Array.isArray(content) ? content : [];

  const handleChange = (index, e) => {
    const { name, value } = e.target;
    const newList = [...skills];
    newList[index][name] = value;
    updateListContent(newList);
  };

  const addSkill = () => {
    const newItem = {
      id: uuidv4(),
      name: '',
      level: 'proficient'
    };
    updateListContent([...skills, newItem]);
  };

  const removeSkill = (index) => {
    const newList = skills.filter((_, i) => i !== index);
    updateListContent(newList);
  };

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        {skills.map((skill, index) => (
          <div key={skill.id} className="flex items-center gap-2">
            <input
              type="text"
              name="name"
              value={skill.name}
              onChange={(e) => handleChange(index, e)}
              placeholder="e.g., React"
              className="flex-1 px-4 py-2 bg-white text-slate-900 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <select
              name="level"
              value={skill.level}
              onChange={(e) => handleChange(index, e)}
              className="px-4 py-2 bg-white text-slate-900 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="beginner">Beginner</option>
              <option value="competent">Competent</option>
              <option value="proficient">Proficient</option>
              <option value="expert">Expert</option>
            </select>
            <button
              onClick={() => removeSkill(index)}
              className="p-2 text-red-500 hover:bg-red-100 rounded-md"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>
      <button
        onClick={addSkill}
        className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 hover:bg-blue-100 font-medium rounded-lg transition-all border border-blue-200"
      >
        <Plus size={18} /> Add Skill
      </button>
    </div>
  );
}