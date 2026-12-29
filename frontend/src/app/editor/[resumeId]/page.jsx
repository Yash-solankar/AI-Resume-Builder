'use client';

import { useReactToPrint } from 'react-to-print';
import PrintableResume from '@/components/resume/PrintableResume';
import { useState, useEffect, useRef } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Eye, Loader2 } from 'lucide-react';

import { getResumeById, updateResume } from '@/lib/api';

import {
  initialGlobalSettings,
  initialSections,
  createNewSection
} from '@/lib/sectionTemplates';

import EditorTopBar from '@/components/editor/EditorTopBar';
import LeftPanel from '@/components/editor/LeftPanel';
import MiddlePanelPreview from '@/components/editor/MiddlePanelPreview';
import EnhancedRightPanelSectionsList from '@/components/editor/EnhancedRightPanelSectionsList';
import MobileEditorLayout from '@/components/editor/MobileEditorLayout';
import AddSectionModal from '@/components/editor/AddSectionModal';
import PreviewModal from '@/components/editor/PreviewModal';
import ZoomablePreview from '@/components/editor/ZoomablePreview';

export default function EditorPage() {

  const router = useRouter();
  const params = useParams();
  const { resumeId } = params;

  const {
    isLoggedIn,
    loading: authLoading
  } = useAuth();

  // Resume State
  const [resumeTitle, setResumeTitle] = useState('Loading...');
  const [globalSettings, setGlobalSettings] = useState(initialGlobalSettings);
  const [sections, setSections] = useState(initialSections);
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  // Editor State
  const [selectedSectionId, setSelectedSectionId] = useState(null);
  const [leftPanelTab, setLeftPanelTab] = useState('manual');

  // Loading State
  const [isSaving, setIsSaving] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  // Modal State
  const [isMobilePreviewOpen, setIsMobilePreviewOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);

  const printRef = useRef(null);

  // Authentication
  useEffect(() => {

    if (!authLoading && !isLoggedIn) {
      router.push('/login');
    }

  }, [isLoggedIn, authLoading, router]);

  // Load Resume
  useEffect(() => {

    if (isLoggedIn && resumeId) {

      localStorage.removeItem('resumeGlobalSettings');
      localStorage.removeItem('resumeSections');

      const fetchResume = async () => {

        try {

          const data = await getResumeById(resumeId);

          setResumeTitle(
            data.title || 'Untitled Resume'
          );

          setGlobalSettings(
            data.settings || initialGlobalSettings
          );

          if (
            Array.isArray(data.content) &&
            data.content.length > 0
          ) {

            setSections(data.content);
            setSelectedSectionId(data.content[0].id);

          } else {

            setSections(initialSections);
            setSelectedSectionId(initialSections[0].id);

          }

          setIsDataLoaded(true);

        } catch (error) {

          console.error(
            'Failed to load resume:',
            error
          );

          router.push('/my-resumes');

        }

      };

      fetchResume();

    }

  }, [isLoggedIn, resumeId, router]);

  // Add Section
  const handleAddSection = (type) => {

    const newSection = createNewSection(type);

    if (newSection) {

      setSections(prevSections => [
        ...prevSections,
        newSection
      ]);

      setSelectedSectionId(newSection.id);
      setLeftPanelTab('manual');

    }

    setIsAddModalOpen(false);

  };

  // Update Section Settings
  const updateSectionSettings = (
    sectionId,
    newSettings
  ) => {

    setSections(prevSections =>
      prevSections.map(section =>
        section.id === sectionId
          ? {
              ...section,
              settings: {
                ...section.settings,
                ...newSettings
              }
            }
          : section
      )
    );

  };

  // Update Section Content
  const updateSectionContent = (
    sectionId,
    newContent
  ) => {

    setSections(prevSections =>
      prevSections.map(section =>
        section.id === sectionId
          ? { ...section, content: newContent }
          : section
      )
    );

  };

  // Update Section List
  const updateSectionListContent = (
    sectionId,
    contentList
  ) => {

    setSections(prevSections =>
      prevSections.map(section =>
        section.id === sectionId
          ? { ...section, content: contentList }
          : section
      )
    );

  };

  // Delete Section
  const deleteSection = (sectionId) => {

    if (sections.length <= 1) return;

    const deletedIndex = sections.findIndex(
      s => s.id === sectionId
    );

    const newSections = sections.filter(
      s => s.id !== sectionId
    );

    setSections(newSections);

    if (selectedSectionId === sectionId) {

      const newSelectedId =
        newSections[deletedIndex]?.id ||
        newSections[deletedIndex - 1]?.id ||
        newSections[0]?.id ||
        null;

      setSelectedSectionId(newSelectedId);

    }

  };

  // Reorder Sections
  const reorderSections = (reorderedSections) => {
    setSections(reorderedSections);
  };

  // Save Resume
  const handleSave = async () => {

    setIsSaving(true);

    try {

      await updateResume(resumeId, {
        title: resumeTitle,
        content: sections,
        settings: globalSettings,
      });

    } catch (error) {

      console.error(
        'Failed to save resume:',
        error
      );

      alert('Error: Could not save resume.');

    } finally {

      setIsSaving(false);

    }

  };

  // PDF Download
  const handleDownload = useReactToPrint({

    contentRef: printRef,

    documentTitle: resumeTitle || 'resume',

    onBeforePrint: () => {
      setIsDownloading(true);
      return Promise.resolve();
    },

    onAfterPrint: () => {
      setIsDownloading(false);
    },

    onPrintError: (error) => {

      console.error('Print error:', error);

      setIsDownloading(false);

      alert(
        "Could not generate PDF. Please try using your browser's print dialog."
      );

    },

    pageStyle: `
      @page {
        size: A4;
        margin: 0;
      }

      @media print {
        body {
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }
      }
    `,

  });

  // Maintain Selected Section
  useEffect(() => {

    if (
      sections.length > 0 &&
      (
        !selectedSectionId ||
        !sections.find(
          s => s.id === selectedSectionId
        )
      )
    ) {

      setSelectedSectionId(sections[0].id);

    } else if (sections.length === 0) {

      setSelectedSectionId(null);

    }

  }, [sections, selectedSectionId]);

  const selectedSection = sections.find(
    s => s.id === selectedSectionId
  );

  // Loading Screen
  if (authLoading || !isDataLoaded) {

    return (

      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50">

        <div className="flex flex-col items-center gap-4">

          <Loader2 className="animate-spin rounded-full h-12 w-12 text-blue-600" />

          <p className="text-slate-600 font-medium">
            Loading editor...
          </p>

        </div>

      </div>

    );

  }

  return (
    <>

      {/* Fixed Height Editor Workspace */}
      <div className="h-dvh min-h-0 overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex flex-col">

        {/* Top Bar */}
        <div className="shrink-0">

          <EditorTopBar
            resumeTitle={resumeTitle}
            onTitleChange={setResumeTitle}
            onSave={handleSave}
            onDownload={handleDownload}
            isSaving={isSaving}
            isDownloading={isDownloading}
          />

        </div>

        {/* Main Content */}
        <div className="flex-1 min-h-0 max-w-[1920px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 overflow-hidden">

          {/* Desktop Layout */}
          <div
            className="hidden lg:grid gap-5 h-full min-h-0"
            style={{
              gridTemplateColumns: '380px minmax(0, 1fr) 260px',
              gridTemplateRows: 'minmax(0, 1fr)'
            }}
          >

            {/* Left Panel */}
            <LeftPanel
              className="h-full min-h-0"
              activeTab={leftPanelTab}
              setActiveTab={setLeftPanelTab}
              selectedSection={selectedSection}
              globalSettings={globalSettings}
              sections={sections}
              updateSectionContent={updateSectionContent}
              updateSectionListContent={updateSectionListContent}
              onAddSectionClick={() => setIsAddModalOpen(true)}
              updateSectionSettings={updateSectionSettings}
              onGlobalSettingsChange={setGlobalSettings}
              handleAddSection={handleAddSection}
              setSections={setSections}
              setGlobalSettings={setGlobalSettings}
            />

            {/* Middle Panel */}
            <MiddlePanelPreview
              className="h-full min-h-0"
              sections={sections}
              globalSettings={globalSettings}
              selectedSectionId={selectedSectionId}
              onSectionClick={setSelectedSectionId}
              onPreviewClick={() => setIsPreviewModalOpen(true)}
            />

            {/* Right Panel */}
            <EnhancedRightPanelSectionsList
              className="h-full min-h-0"
              sections={sections}
              selectedSectionId={selectedSectionId}
              onSectionSelect={setSelectedSectionId}
              onAddSectionClick={() => setIsAddModalOpen(true)}
              onSectionsReorder={reorderSections}
              onSectionDelete={deleteSection}
            />

          </div>

          {/* Mobile Layout */}
          <MobileEditorLayout
            leftPanelTab={leftPanelTab}
            setActiveTab={setLeftPanelTab}
            selectedSection={selectedSection}
            globalSettings={globalSettings}
            sections={sections}
            selectedSectionId={selectedSectionId}
            updateSectionContent={updateSectionContent}
            updateSectionListContent={updateSectionListContent}
            onAddSectionClick={() => setIsAddModalOpen(true)}
            updateSectionSettings={updateSectionSettings}
            onGlobalSettingsChange={setGlobalSettings}
            handleAddSection={handleAddSection}
            setSelectedSectionId={setSelectedSectionId}
            setSections={setSections}
            setGlobalSettings={setGlobalSettings}
          />

        </div>

      </div>

      {/* Mobile Preview Button */}
      <button
        onClick={() => setIsMobilePreviewOpen(true)}
        className="fixed bottom-6 right-6 z-20 p-4 bg-blue-600 text-white rounded-full shadow-lg lg:hidden hover:bg-blue-700 transition-colors active:scale-95"
        aria-label="Open Preview"
      >

        <Eye size={24} />

      </button>

      {/* Zoomable Preview */}
      <ZoomablePreview
        isOpen={isMobilePreviewOpen}
        onClose={() => setIsMobilePreviewOpen(false)}
        sections={sections}
        globalSettings={globalSettings}
      />

      {/* Add Section Modal */}
      <AddSectionModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddSection={handleAddSection}
      />

      {/* Full Resume Preview */}
      <PreviewModal
        isOpen={isPreviewModalOpen}
        onClose={() => setIsPreviewModalOpen(false)}
        sections={sections}
        globalSettings={globalSettings}
      />

      {/* Hidden Printable Resume */}
      <div
        style={{
          position: 'absolute',
          top: '-9999px',
          left: '-9999px',
          width: '210mm',
        }}
      >

        <PrintableResume
          ref={printRef}
          sections={sections}
          globalSettings={globalSettings}
        />

      </div>

    </>
  );
}