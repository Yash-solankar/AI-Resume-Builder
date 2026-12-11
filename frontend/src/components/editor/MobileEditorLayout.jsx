'use client';
// Import necessary child components
import LeftPanel from './LeftPanel';
import RightPanelSectionsList from './RightPanelSectionsList';

// This component receives all the necessary state and handlers from page.jsx
export default function MobileEditorLayout({
  leftPanelTab,
  setActiveTab,
  selectedSection,
  globalSettings,
  sections,
  selectedSectionId,
  // Handlers
  updateSectionContent,
  updateSectionListContent,
  onAddSectionClick,
  updateSectionSettings,
  onGlobalSettingsChange,
  handleAddSection, // For AI Panel
  setSelectedSectionId, // For Sections List
}) {
  return (
    // This div uses lg:hidden, so it only appears on small/medium screens
    <div className="lg:hidden space-y-4 h-full flex flex-col">
      {/* Left Panel - Mobile (Takes most of the space) */}
      <LeftPanel
        className="min-h-[400px] flex-grow" // Allow it to grow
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
      />

      {/* Sections List - Mobile (Smaller, below) */}
      <RightPanelSectionsList
        className="flex-shrink-0" // Prevent it from shrinking too much
        sections={sections}
        selectedSectionId={selectedSectionId}
        onSectionSelect={setSelectedSectionId} // Use the correct prop name
        onAddSectionClick={onAddSectionClick}
      />
    </div>
  );
}