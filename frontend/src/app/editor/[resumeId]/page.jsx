'use client';

import { useState, useEffect, useRef } from 'react';
import { flushSync } from 'react-dom';
import { useRouter, useParams } from 'next/navigation';
import { useReactToPrint } from 'react-to-print';
import { Eye, Loader2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

import { getResumeById, updateResume } from '@/lib/api';

import {
  initialGlobalSettings,
  initialSections,
  createNewSection,
} from '@/lib/sectionTemplates';

import {
  A4_HEIGHT_PX,
  compactProfiles,
  createCompactResume,
  getResumeHeight,
} from '@/lib/resumeFormatting';

import PrintableResume from '@/components/resume/PrintableResume';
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
    loading: authLoading,
  } = useAuth();

  // Resume State
  const [resumeTitle, setResumeTitle] =
    useState('Loading...');

  const [globalSettings, setGlobalSettings] =
    useState(initialGlobalSettings);

  const [sections, setSections] =
    useState(initialSections);

  const [isDataLoaded, setIsDataLoaded] =
    useState(false);

  // Editor State
  const [selectedSectionId, setSelectedSectionId] =
    useState(null);

  const [leftPanelTab, setLeftPanelTab] =
    useState('manual');

  // Loading States
  const [isSaving, setIsSaving] =
    useState(false);

  const [isDownloading, setIsDownloading] =
    useState(false);

  const [isFitting, setIsFitting] =
    useState(false);

  const [fitMessage, setFitMessage] =
    useState('');

  // Modal States
  const [isMobilePreviewOpen, setIsMobilePreviewOpen] =
    useState(false);

  const [isAddModalOpen, setIsAddModalOpen] =
    useState(false);

  const [isPreviewModalOpen, setIsPreviewModalOpen] =
    useState(false);

  const printRef = useRef(null);

  // Authentication
  useEffect(() => {

    if (!authLoading && !isLoggedIn) {
      router.push('/login');
    }

  }, [authLoading, isLoggedIn, router]);

  // Load Resume
  useEffect(() => {

    if (!isLoggedIn || !resumeId) return;

    const fetchResume = async () => {

      try {

        localStorage.removeItem('resumeGlobalSettings');
        localStorage.removeItem('resumeSections');

        const data = await getResumeById(resumeId);

        setResumeTitle(
          data.title || 'Untitled Resume'
        );

        setGlobalSettings(
          data.settings || initialGlobalSettings
        );

        const resumeSections =
          Array.isArray(data.content) &&
          data.content.length > 0
            ? data.content
            : initialSections;

        setSections(resumeSections);

        setSelectedSectionId(
          resumeSections[0]?.id || null
        );

        setIsDataLoaded(true);

      } catch (error) {

        console.error('Failed to load resume:', error);

        router.push('/my-resumes');

      }

    };

    fetchResume();

  }, [isLoggedIn, resumeId, router]);

  // Add Section
  const handleAddSection = type => {

    const newSection = createNewSection(type);

    if (newSection) {

      setSections(previous => [
        ...previous,
        newSection,
      ]);

      setSelectedSectionId(newSection.id);

      setLeftPanelTab('manual');

      setFitMessage('');

    }

    setIsAddModalOpen(false);

  };

  // Update Section Settings
  const updateSectionSettings = (
    sectionId,
    newSettings
  ) => {

    setSections(previous =>
      previous.map(section =>
        section.id === sectionId
          ? {
              ...section,
              settings: {
                ...section.settings,
                ...newSettings,
              },
            }
          : section
      )
    );

    setFitMessage('');

  };

  // Update Section Content
  const updateSectionContent = (
    sectionId,
    newContent
  ) => {

    setSections(previous =>
      previous.map(section =>
        section.id === sectionId
          ? {
              ...section,
              content: newContent,
            }
          : section
      )
    );

    setFitMessage('');

  };

  // Update List Content
  const updateSectionListContent = (
    sectionId,
    contentList
  ) => {

    updateSectionContent(
      sectionId,
      contentList
    );

  };

  // Delete Section
  const deleteSection = sectionId => {

    if (sections.length <= 1) return;

    const deletedIndex = sections.findIndex(
      section => section.id === sectionId
    );

    const newSections = sections.filter(
      section => section.id !== sectionId
    );

    setSections(newSections);

    setFitMessage('');

    if (selectedSectionId === sectionId) {

      setSelectedSectionId(
        newSections[deletedIndex]?.id ||
        newSections[deletedIndex - 1]?.id ||
        newSections[0]?.id ||
        null
      );

    }

  };

  // Reorder Sections
  const reorderSections = reorderedSections => {

    setSections(reorderedSections);

    setFitMessage('');

  };

  // Update Global Settings
  const handleGlobalSettingsChange = newSettings => {

    setGlobalSettings(newSettings);

    setFitMessage('');

  };

  // Apply AI Resume Section Updates
  const handleAISectionsChange = newSections => {

    setSections(newSections);

    setFitMessage('');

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

      alert('Could not save resume.');

    } finally {

      setIsSaving(false);

    }

  };

  // Fit Resume to One A4 Page
  const handleFitToPage = async () => {

    if (isFitting || !printRef.current) return;

    setIsFitting(true);

    setFitMessage('');

    const originalSections = sections;
    const originalSettings = globalSettings;

    let fitted = false;

    try {

      for (const profile of compactProfiles) {

        const compactResume = createCompactResume(
          originalSections,
          originalSettings,
          profile
        );

        // Apply new formatting before measuring
        flushSync(() => {

          setSections(
            compactResume.sections
          );

          setGlobalSettings(
            compactResume.globalSettings
          );

        });

        // Wait for fonts to load
        if (document.fonts?.ready) {

          await document.fonts.ready;

        }

        // Wait for the browser to update the layout
        await new Promise(resolve =>
          requestAnimationFrame(resolve)
        );

        const height = getResumeHeight(
          printRef.current
        );

        if (
          height <= Math.ceil(A4_HEIGHT_PX) + 1
        ) {

          fitted = true;

          setFitMessage(
            'Resume successfully fitted to one A4 page.'
          );

          break;

        }

      }

      if (!fitted) {

        setFitMessage(
          'Compact formatting applied. Shorten some descriptions to fit your resume onto one page.'
        );

      }

    } catch (error) {

      console.error(
        'Fit to page failed:',
        error
      );

      setSections(originalSections);

      setGlobalSettings(originalSettings);

      setFitMessage(
        'Could not fit the resume. Previous formatting restored.'
      );

    } finally {

      setIsFitting(false);

    }

  };

  // PDF Download
  const handleDownload = useReactToPrint({

    contentRef: printRef,

    documentTitle:
      resumeTitle || 'resume',

    onBeforePrint: () => {

      setIsDownloading(true);

      return Promise.resolve();

    },

    onAfterPrint: () => {

      setIsDownloading(false);

    },

    onPrintError: error => {

      console.error(
        'Print error:',
        error
      );

      setIsDownloading(false);

      alert('Could not generate PDF.');

    },

    pageStyle: `
      @page {
        size: A4;
        margin: 0;
      }

      @media print {
        html, body {
          margin: 0 !important;
          padding: 0 !important;
          height: auto !important;
          overflow: visible !important;
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }

        #printable-resume-root {
          position: static !important;
          overflow: visible !important;
        }
      }
    `,

  });

  // Keep Selected Section Valid
  useEffect(() => {

    if (
      sections.length > 0 &&
      !sections.find(
        section => section.id === selectedSectionId
      )
    ) {

      setSelectedSectionId(
        sections[0].id
      );

    } else if (sections.length === 0) {

      setSelectedSectionId(null);

    }

  }, [sections, selectedSectionId]);

  const selectedSection = sections.find(
    section => section.id === selectedSectionId
  );

  // Loading Screen
  if (authLoading || !isDataLoaded) {

    return (

      <div
        className="flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50"
        style={{
          height: 'calc(100dvh - 65px)',
        }}
      >

        <div className="flex flex-col items-center gap-4">

          <Loader2 className="animate-spin h-12 w-12 text-blue-600" />

          <p className="text-slate-600">
            Loading editor...
          </p>

        </div>

      </div>

    );

  }

  return (
    <>

      {/* Editor Workspace */}
      {/* Subtract global navigation height from viewport */}
      <div
        className="min-h-0 overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex flex-col"
        style={{
          height: 'calc(100dvh - 65px)',
        }}
      >

        {/* Fixed Editor Toolbar */}
        <div className="shrink-0 relative z-30">

          <EditorTopBar
            resumeTitle={resumeTitle}
            onTitleChange={setResumeTitle}
            onSave={handleSave}
            onDownload={handleDownload}
            onFitToPage={handleFitToPage}
            isSaving={isSaving}
            isDownloading={isDownloading}
            isFitting={isFitting}
          />

          {/* Fit to Page Result */}
          {fitMessage && (

            <div
              role="status"
              className={`flex items-center justify-between gap-3 px-4 py-2 text-sm border-b ${
                fitMessage.startsWith('Resume successfully')
                  ? 'bg-green-50 text-green-800 border-green-200'
                  : 'bg-blue-50 text-blue-800 border-blue-200'
              }`}
            >

              <span>{fitMessage}</span>

              <button
                onClick={() => setFitMessage('')}
                className="font-bold text-lg shrink-0"
                aria-label="Dismiss message"
              >
                ×
              </button>

            </div>

          )}

        </div>

        {/* Main Workspace */}
        <div className="relative flex-1 min-h-0 max-w-[1920px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 overflow-hidden">

          {/* Desktop Layout */}
          <div
            className="hidden lg:grid gap-5 h-full min-h-0"
            style={{
              gridTemplateColumns:
                '380px minmax(0, 1fr) 260px',

              gridTemplateRows:
                'minmax(0, 1fr)',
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
              onAddSectionClick={() =>
                setIsAddModalOpen(true)
              }
              updateSectionSettings={updateSectionSettings}
              onGlobalSettingsChange={handleGlobalSettingsChange}
              handleAddSection={handleAddSection}
              setSections={handleAISectionsChange}
              setGlobalSettings={handleGlobalSettingsChange}
            />

            {/* Resume Preview */}
            <MiddlePanelPreview
              className="h-full min-h-0"
              sections={sections}
              globalSettings={globalSettings}
              selectedSectionId={selectedSectionId}
              onSectionClick={setSelectedSectionId}
              onPreviewClick={() =>
                setIsPreviewModalOpen(true)
              }
            />

            {/* Sections Panel */}
            <EnhancedRightPanelSectionsList
              className="h-full min-h-0"
              sections={sections}
              selectedSectionId={selectedSectionId}
              onSectionSelect={setSelectedSectionId}
              onAddSectionClick={() =>
                setIsAddModalOpen(true)
              }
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
            onAddSectionClick={() =>
              setIsAddModalOpen(true)
            }
            updateSectionSettings={updateSectionSettings}
            onGlobalSettingsChange={handleGlobalSettingsChange}
            handleAddSection={handleAddSection}
            setSelectedSectionId={setSelectedSectionId}
            setSections={handleAISectionsChange}
            setGlobalSettings={handleGlobalSettingsChange}
          />

          {/* Fit to Page Loading Overlay */}
          {isFitting && (

            <div className="absolute inset-0 z-20 bg-white/60 backdrop-blur-sm flex items-center justify-center">

              <div className="bg-white rounded-xl shadow-lg p-5 flex items-center gap-3">

                <Loader2
                  size={20}
                  className="animate-spin text-purple-600"
                />

                <span className="text-sm font-medium">
                  Optimizing resume formatting...
                </span>

              </div>

            </div>

          )}

        </div>

      </div>

      {/* Mobile Preview Button */}
      <button
        onClick={() =>
          setIsMobilePreviewOpen(true)
        }
        className="fixed bottom-6 right-6 z-20 p-4 bg-blue-600 text-white rounded-full shadow-lg lg:hidden"
        aria-label="Open Preview"
      >

        <Eye size={24} />

      </button>

      {/* Zoomable Mobile Resume Preview */}
      <ZoomablePreview
        isOpen={isMobilePreviewOpen}
        onClose={() =>
          setIsMobilePreviewOpen(false)
        }
        sections={sections}
        globalSettings={globalSettings}
      />

      {/* Add Section Modal */}
      <AddSectionModal
        isOpen={isAddModalOpen}
        onClose={() =>
          setIsAddModalOpen(false)
        }
        onAddSection={handleAddSection}
      />

      {/* Full Resume Preview Modal */}
      <PreviewModal
        isOpen={isPreviewModalOpen}
        onClose={() =>
          setIsPreviewModalOpen(false)
        }
        sections={sections}
        globalSettings={globalSettings}
      />

      {/* Hidden Resume for PDF and Height Measurement */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-9999px',
          left: '-9999px',
          width: '210mm',
          pointerEvents: 'none',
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