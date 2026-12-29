'use client';

import { User, Settings, Wand2 } from 'lucide-react';
import ContentPanel from './ContentPanel';
import StylePanel from './StylePanel';
import EnhancedAiChatPanel from '../ai/EnhancedAiChatPanel';

const TabButton = ({ isActive, onClick, icon: Icon, text }) => (
  <button
    onClick={onClick}
    className={`flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
      isActive
        ? 'bg-white shadow-sm text-blue-700 border border-slate-200'
        : 'text-slate-500 hover:text-slate-800 hover:bg-white/50'
    }`}
  >
    <Icon size={15} />
    <span>{text}</span>
  </button>
);

export default function LeftPanel({
  activeTab,
  setActiveTab,
  selectedSection,
  globalSettings,
  sections,
  updateSectionContent,
  updateSectionListContent,
  onAddSectionClick,
  updateSectionSettings,
  onGlobalSettingsChange,
  handleAddSection,
  setSections,
  setGlobalSettings,
  className = '',
}) {
  return (
    <div
      className={`bg-white rounded-2xl shadow-lg border border-slate-200 flex flex-col min-h-0 min-w-0 overflow-hidden ${className}`}
    >

      {/* Fixed Tab Bar */}
      <div className="p-3 border-b border-slate-100 shrink-0">

        <div className="flex p-1 bg-slate-100 rounded-xl gap-1">

          <TabButton
            isActive={activeTab === 'manual'}
            onClick={() => setActiveTab('manual')}
            icon={User}
            text="Content"
          />

          <TabButton
            isActive={activeTab === 'style'}
            onClick={() => setActiveTab('style')}
            icon={Settings}
            text="Style"
          />

          <TabButton
            isActive={activeTab === 'ai'}
            onClick={() => setActiveTab('ai')}
            icon={Wand2}
            text="AI"
          />

        </div>

      </div>

      {/* Fixed Available Content Area */}
      <div className="flex-1 min-h-0 min-w-0 flex flex-col overflow-hidden">

        {/* Manual Content Tab */}
        <div
          className={`flex-1 min-h-0 overflow-y-auto overscroll-contain ${
            activeTab === 'manual'
              ? 'flex flex-col'
              : 'hidden'
          }`}
        >

          {selectedSection ? (

            <ContentPanel
              key={selectedSection.id}
              section={selectedSection}
              updateContent={updateSectionContent}
              updateListContent={updateSectionListContent}
              onAddSectionClick={onAddSectionClick}
            />

          ) : (

            <div className="p-6 text-center text-slate-400 text-sm">
              Select a section to edit its content.
            </div>

          )}

        </div>

        {/* Style Tab */}
        <div
          className={`flex-1 min-h-0 overflow-y-auto overscroll-contain ${
            activeTab === 'style'
              ? 'flex flex-col'
              : 'hidden'
          }`}
        >

          {selectedSection ? (

            <StylePanel
              key={selectedSection.id + '-style'}
              section={selectedSection}
              globalSettings={globalSettings}
              onSectionSettingsChange={updateSectionSettings}
              onGlobalSettingsChange={onGlobalSettingsChange}
            />

          ) : (

            <div className="p-6 text-center text-slate-400 text-sm">
              Select a section to edit its style.
            </div>

          )}

        </div>

        {/* AI Tab */}
        <div
          className={`flex-1 min-h-0 min-w-0 overflow-hidden ${
            activeTab === 'ai'
              ? 'flex flex-col'
              : 'hidden'
          }`}
        >

          <EnhancedAiChatPanel
            data={{
              content: sections,
              settings: globalSettings
            }}
            setData={newData => {

              if (newData.content) {
                setSections(newData.content);
              }

              if (newData.settings) {
                setGlobalSettings(newData.settings);
              }

            }}
          />

        </div>

      </div>

    </div>
  );
}