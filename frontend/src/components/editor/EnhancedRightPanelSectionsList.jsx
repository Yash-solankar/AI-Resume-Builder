'use client';

import { useState } from 'react';
import { motion, AnimatePresence, Reorder } from 'framer-motion';
import { FileText, Plus, Trash2, GripVertical } from 'lucide-react';

export default function EnhancedRightPanelSectionsList({
  sections,
  selectedSectionId,
  onSectionSelect,
  onAddSectionClick,
  onSectionsReorder,
  onSectionDelete,
  className = ''
}) {

  const [hoveredSectionId, setHoveredSectionId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const handleDelete = (sectionId, sectionName) => {

    const importantTypes = [
      'personalInfo',
      'summary'
    ];

    const section = sections.find(
      s => s.id === sectionId
    );

    if (importantTypes.includes(section?.type)) {

      const confirmed = window.confirm(
        `Are you sure you want to delete the "${sectionName}" section?`
      );

      if (!confirmed) return;
    }

    setDeletingId(sectionId);

    setTimeout(() => {
      onSectionDelete(sectionId);
      setDeletingId(null);
    }, 300);

  };

  return (

    <div
      className={`hidden lg:flex h-full min-h-0 min-w-0 bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border border-slate-200 overflow-hidden flex-col ${className}`}
    >

      {/* Fixed Header */}
      <div className="p-4 border-b border-slate-200 bg-gradient-to-r from-blue-50 to-indigo-50 shrink-0">

        <div className="flex items-center justify-between">

          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">

            <div className="p-1.5 bg-blue-600 rounded-lg">

              <FileText
                size={16}
                className="text-white"
              />

            </div>

            Sections

          </h3>

          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold"
          >
            {sections.length}
          </motion.span>

        </div>

        <p className="text-xs text-slate-600 mt-2">
          Drag to reorder • Click to edit
        </p>

      </div>

      {/* Scrollable Sections */}
      <div className="relative flex-1 min-h-0 overflow-y-auto overscroll-contain p-4">

        <Reorder.Group
          axis="y"
          values={sections}
          onReorder={onSectionsReorder}
          className="relative space-y-2"
        >

          <AnimatePresence mode="popLayout">

            {sections.map(section => (

              <Reorder.Item
                key={section.id}
                value={section}
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity:
                    deletingId === section.id ? 0 : 1,
                  y: 0,
                  scale:
                    deletingId === section.id ? 0.8 : 1
                }}
                exit={{
                  opacity: 0,
                  x: -100,
                  scale: 0.8
                }}
                transition={{ duration: 0.3 }}
                onMouseEnter={() =>
                  setHoveredSectionId(section.id)
                }
                onMouseLeave={() =>
                  setHoveredSectionId(null)
                }
                className="relative"
              >

                <motion.div
                  layout
                  className={`w-full flex items-center gap-2 px-3 py-3 rounded-lg border transition-all cursor-pointer group ${
                    selectedSectionId === section.id
                      ? 'bg-gradient-to-r from-blue-100 to-indigo-100 border-blue-300 text-blue-900 font-semibold shadow-sm'
                      : 'bg-white border-slate-200 hover:bg-slate-50 hover:border-slate-300'
                  }`}
                  onClick={() =>
                    onSectionSelect(section.id)
                  }
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >

                  {/* Drag Handle */}
                  <motion.div
                    className={`shrink-0 cursor-grab active:cursor-grabbing ${
                      selectedSectionId === section.id
                        ? 'text-blue-600'
                        : 'text-slate-400'
                    }`}
                    whileHover={{ scale: 1.2 }}
                  >

                    <GripVertical size={18} />

                  </motion.div>

                  {/* Section Name */}
                  <span className="flex-1 truncate text-sm">
                    {section.name}
                  </span>

                  {/* Selected Indicator */}
                  {selectedSectionId === section.id && (

                    <motion.div
                      layoutId="selected-indicator"
                      className="w-2 h-2 rounded-full bg-blue-600 shrink-0"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{
                        type: 'spring',
                        stiffness: 300,
                        damping: 20
                      }}
                    />

                  )}

                  {/* Delete Button */}
                  <AnimatePresence>

                    {hoveredSectionId === section.id &&
                      selectedSectionId !== section.id && (

                        <motion.button
                          initial={{
                            opacity: 0,
                            scale: 0.8
                          }}
                          animate={{
                            opacity: 1,
                            scale: 1
                          }}
                          exit={{
                            opacity: 0,
                            scale: 0.8
                          }}
                          onClick={e => {
                            e.stopPropagation();
                            handleDelete(
                              section.id,
                              section.name
                            );
                          }}
                          className="shrink-0 p-1.5 rounded-md hover:bg-red-100 text-red-600 transition-colors"
                          title="Delete section"
                        >

                          <Trash2 size={16} />

                        </motion.button>

                      )}

                  </AnimatePresence>

                </motion.div>

              </Reorder.Item>

            ))}

          </AnimatePresence>

        </Reorder.Group>

        {/* Empty State */}
        {sections.length === 0 && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >

            <FileText
              size={48}
              className="mx-auto text-slate-300 mb-4"
            />

            <p className="text-slate-600 font-medium mb-2">
              No sections yet
            </p>

            <p className="text-sm text-slate-500">
              Click the button below to add your first section
            </p>

          </motion.div>

        )}

      </div>

      {/* Fixed Footer */}
      <div className="p-4 border-t border-slate-200 bg-slate-50 shrink-0">

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onAddSectionClick}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-lg transition-all shadow-sm hover:shadow-md"
        >

          <Plus size={18} />

          <span>Add Section</span>

        </motion.button>

      </div>

    </div>

  );
}