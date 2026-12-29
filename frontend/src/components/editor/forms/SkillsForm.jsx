'use client';

import { v4 as uuidv4 } from 'uuid';
import { Plus, Trash2 } from 'lucide-react';

export default function SkillsForm({
  content,
  updateListContent,
}) {

  const skills = Array.isArray(content)
    ? content
    : [];

  const handleChange = (index, field, value) => {

    const newList = skills.map((skill, i) =>
      i === index
        ? { ...skill, [field]: value }
        : skill
    );

    updateListContent(newList);
  };

  const addSkill = () => {

    updateListContent([
      ...skills,
      {
        id: uuidv4(),
        name: '',
        level: 'proficient',
      },
    ]);

  };

  const removeSkill = index => {

    updateListContent(
      skills.filter((_, i) => i !== index)
    );

  };

  return (
    <div className="space-y-4">

      <div className="p-3 rounded-lg bg-blue-50 border border-blue-100">

        <p className="text-sm font-semibold text-blue-900">
          Professional Skills Format
        </p>

        <p className="text-xs text-blue-700 mt-1">
          Enter a category followed by your skills.
        </p>

        <p className="text-xs text-blue-700 mt-2">
          Example: Languages: JavaScript, C++, Python
        </p>

      </div>

      {skills.map((skill, index) => (

        <div
          key={skill.id}
          className="bg-white border border-slate-200 rounded-xl p-3 space-y-2"
        >

          <div className="flex items-center justify-between">

            <label className="text-sm font-medium text-slate-700">
              Skill Category
            </label>

            <button
              type="button"
              onClick={() => removeSkill(index)}
              className="p-1.5 text-red-500 hover:bg-red-100 rounded-md"
              aria-label="Remove skill"
            >
              <Trash2 size={16} />
            </button>

          </div>

          <textarea
            value={skill.name || ''}
            onChange={e =>
              handleChange(index, 'name', e.target.value)
            }
            placeholder="Backend: Node.js, Express.js, FastAPI"
            rows={2}
            className="w-full px-3 py-2 bg-white text-slate-900 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y"
          />

          <label className="block text-xs text-slate-500">
            Proficiency (used by alternative layouts)
          </label>

          <select
            value={skill.level || 'proficient'}
            onChange={e =>
              handleChange(index, 'level', e.target.value)
            }
            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm"
          >
            <option value="beginner">Beginner</option>
            <option value="competent">Competent</option>
            <option value="proficient">Proficient</option>
            <option value="expert">Expert</option>
          </select>

        </div>

      ))}

      <button
        type="button"
        onClick={addSkill}
        className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 hover:bg-blue-100 font-medium rounded-lg border border-blue-200"
      >

        <Plus size={18} />
        Add Skill Category

      </button>

    </div>
  );
}