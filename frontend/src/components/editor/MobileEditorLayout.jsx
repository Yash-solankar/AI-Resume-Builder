'use client';

import LeftPanel from './LeftPanel';
import RightPanelSectionsList from './RightPanelSectionsList';

export default function MobileEditorLayout({
  leftPanelTab,
  setActiveTab,
  selectedSection,
  globalSettings,
  sections,
  selectedSectionId,
  updateSectionContent,
  updateSectionListContent,
  onAddSectionClick,
  updateSectionSettings,
  onGlobalSettingsChange,
  handleAddSection,
  setSelectedSectionId,
  setSections,
  setGlobalSettings,
}) {

  return (

    <div className="lg:hidden h-full min-h-0 flex flex-col gap-4 overflow-hidden">

      {/* Mobile Editor and AI Chat */}
      <LeftPanel
        className="flex-1 min-h-0"
        activeTab={leftPanelTab}
        setActiveTab={setActiveTab}
        selectedSection={selectedSection}
        globalSettings={globalSettings}
        sections={sections}
        updateSectionContent={updateSectionContent}
        updateSectionListContent={updateSectionListContent}
        onAddSectionClick={onAddSectionClick}
        updateSectionSettings={updateSectionSettings}
        onGlobalSettingsChange={onGlobalSettingsChange}
        handleAddSection={handleAddSection}
        setSections={setSections}
        setGlobalSettings={setGlobalSettings}
      />

      {/* Mobile Sections List */}
      <div className="shrink-0 max-h-[35%] min-h-0 overflow-y-auto overscroll-contain">

        <RightPanelSectionsList
          sections={sections}
          selectedSectionId={selectedSectionId}
          onSectionSelect={setSelectedSectionId}
          onAddSectionClick={onAddSectionClick}
        />

      </div>

    </div>

  );
}