'use client';
// --- Imports ---

import { useReactToPrint } from 'react-to-print';
import PrintableResume from '@/components/resume/PrintableResume';
import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Eye, Loader2 } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

// --- API & Templates ---
import { getResumeById, updateResume } from '@/lib/api';
import {
  initialGlobalSettings,
  initialSections,
  createNewSection
} from '@/lib/sectionTemplates';

// --- PDF Generation ---
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

// --- Components ---
import EditorTopBar from '@/components/editor/EditorTopBar';
import LeftPanel from '@/components/editor/LeftPanel';
import MiddlePanelPreview from '@/components/editor/MiddlePanelPreview';
import EnhancedRightPanelSectionsList from '@/components/editor/EnhancedRightPanelSectionsList';
import MobileEditorLayout from '@/components/editor/MobileEditorLayout';
import AddSectionModal from '@/components/editor/AddSectionModal';
import PreviewModal from '@/components/editor/PreviewModal';
import ZoomablePreview from '@/components/editor/ZoomablePreview';
import EnhancedAiChatPanel from '@/components/ai/EnhancedAiChatPanel';

export default function EditorPage() {
  const router = useRouter();
  const params = useParams();
  const { resumeId } = params; // Get resumeId from URL
  const { isLoggedIn, loading: authLoading } = useAuth();

  // --- Main Resume State ---
  const [resumeTitle, setResumeTitle] = useState('Loading...');
  const [globalSettings, setGlobalSettings] = useState(initialGlobalSettings);
  const [sections, setSections] = useState(initialSections);
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  // --- Editor UI State ---
  const [selectedSectionId, setSelectedSectionId] = useState(null);
  const [leftPanelTab, setLeftPanelTab] = useState('manual');
  
  // --- Loading/Saving States ---
  const [isSaving, setIsSaving] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  // --- Modal States ---
  const [isMobilePreviewOpen, setIsMobilePreviewOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);

  // --- Auth & Data Loading Effects ---
  useEffect(() => {
    if (!authLoading && !isLoggedIn) {
      router.push('/login');
    }
  }, [isLoggedIn, authLoading, router]);

  // --- Load Resume Data Effect ---
  useEffect(() => {
    if (isLoggedIn && resumeId) {
      // Remove old localStorage data
      localStorage.removeItem('resumeGlobalSettings');
      localStorage.removeItem('resumeSections');

      const fetchResume = async () => {
        try {
          const data = await getResumeById(resumeId);
          setResumeTitle(data.title || 'Untitled Resume');
          setGlobalSettings(data.settings || initialGlobalSettings);
          
          // Ensure sections data is valid
          if (Array.isArray(data.content) && data.content.length > 0) {
            setSections(data.content);
            setSelectedSectionId(data.content[0].id); // Select first section
          } else {
            setSections(initialSections);
            setSelectedSectionId(initialSections[0].id);
          }
          setIsDataLoaded(true);
        } catch (error) {
          console.error('Failed to load resume:', error);
          router.push('/my-resumes'); // Redirect if resume not found
        }
      };
      fetchResume();
    }
  }, [isLoggedIn, resumeId, router]);


  // --- State Helper Functions ---
  const handleAddSection = (type) => {
    const newSection = createNewSection(type);
    if (newSection) {
      setSections(prevSections => [...prevSections, newSection]);
      setSelectedSectionId(newSection.id);
      setLeftPanelTab('manual');
    }
    setIsAddModalOpen(false);
  };

  const updateSectionSettings = (sectionId, newSettings) => {
    setSections(prevSections =>
      prevSections.map(section =>
        section.id === sectionId
          ? { ...section, settings: { ...section.settings, ...newSettings } }
          : section
      )
    );
  };

  const updateSectionContent = (sectionId, newContent) => {
    setSections(prevSections =>
      prevSections.map(section =>
        section.id === sectionId ? { ...section, content: newContent } : section
      )
    );
  };

  const updateSectionListContent = (sectionId, contentList) => {
    setSections(prevSections =>
      prevSections.map(section =>
        section.id === sectionId ? { ...section, content: contentList } : section
      )
    );
  };

  const deleteSection = (sectionId) => {
    if (sections.length <= 1) return;
    const currentSections = sections;
    const deletedIndex = currentSections.findIndex(s => s.id === sectionId);
    const newSections = currentSections.filter(s => s.id !== sectionId);
    setSections(newSections);

    if (selectedSectionId === sectionId) {
      const newSelectedId = newSections[deletedIndex]?.id ||
                            newSections[deletedIndex - 1]?.id ||
                            newSections[0]?.id ||
                            null;
      setSelectedSectionId(newSelectedId);
    }
  };

  const reorderSections = (reorderedSections) => {
    setSections(reorderedSections);
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const resumeData = {
        title: resumeTitle,
        content: sections,
        settings: globalSettings,
      };
      await updateResume(resumeId, resumeData);
    } catch (error) {
      console.error('Failed to save resume:', error);
      alert('Error: Could not save resume.');
    } finally {
      setIsSaving(false);
    }
  };

  // Add this ref near the top of the component, alongside other state
const printRef = useRef(null);

// Replace handleDownload with this:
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
    alert('Could not generate PDF. Please try using your browser\'s print dialog (Ctrl+P / Cmd+P).');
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

  // --- Selected Section Logic ---
  useEffect(() => {
    if (sections.length > 0 && (!selectedSectionId || !sections.find(s => s.id === selectedSectionId))) {
      setSelectedSectionId(sections[0].id);
    } else if (sections.length === 0) {
        setSelectedSectionId(null);
    }
  }, [sections, selectedSectionId]);

  const selectedSection = sections.find(s => s.id === selectedSectionId);

  // --- Loading State ---
  if (authLoading || !isDataLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="animate-spin rounded-full h-12 w-12 text-blue-600" />
          <p className="text-slate-600 font-medium">Loading editor...</p>
        </div>
      </div>
    );
  }

  // --- Main Return Statement ---
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex flex-col">
        <EditorTopBar
          resumeTitle={resumeTitle}
          onTitleChange={setResumeTitle}
          onSave={handleSave}
          onDownload={handleDownload}
          isSaving={isSaving}
          isDownloading={isDownloading}
        />

        {/* Main Content Area */}
        <div className="flex-1 max-w-[1920px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6" style={{ height: 'calc(100vh - 73px)', overflow: 'hidden' }}>

          {/* --- DESKTOP Layout (Fixed Width Columns) --- */}
          {/* --- DESKTOP Layout --- */}
          <div className="hidden lg:grid gap-5 h-full" style={{ gridTemplateColumns: '380px 1fr 260px' }}>
            <LeftPanel
              className="h-full"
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

            <MiddlePanelPreview
              className="h-full"
              sections={sections}
              globalSettings={globalSettings}
              selectedSectionId={selectedSectionId}
              onSectionClick={setSelectedSectionId}
              onPreviewClick={() => setIsPreviewModalOpen(true)}
            />

            <EnhancedRightPanelSectionsList
              className="h-full"
              sections={sections}
              selectedSectionId={selectedSectionId}
              onSectionSelect={setSelectedSectionId}
              onAddSectionClick={() => setIsAddModalOpen(true)}
              onSectionsReorder={reorderSections}
              onSectionDelete={deleteSection}
            />
          </div>

          {/* --- MOBILE Layout (Uses extracted component) --- */}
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
          />
        </div>
      </div>

      {/* --- Floating Buttons & Modals --- */}
      <button
        onClick={() => setIsMobilePreviewOpen(true)}
        className="fixed bottom-6 right-6 z-20 p-4 bg-blue-600 text-white rounded-full shadow-lg lg:hidden hover:bg-blue-700 transition-colors active:scale-95"
        aria-label="Open Preview"
      >
        <Eye size={24} />
      </button>

      <ZoomablePreview
        isOpen={isMobilePreviewOpen}
        onClose={() => setIsMobilePreviewOpen(false)}
        sections={sections}
        globalSettings={globalSettings}
      />

      <AddSectionModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddSection={handleAddSection}
      />

      <PreviewModal
        isOpen={isPreviewModalOpen}
        onClose={() => setIsPreviewModalOpen(false)}
        sections={sections}
        globalSettings={globalSettings}
      />
      {/* Hidden printable resume — rendered off-screen, used only for PDF output */}
<div style={{ position: 'absolute', top: '-9999px', left: '-9999px', width: '210mm' }}>
  <PrintableResume
    ref={printRef}
    sections={sections}
    globalSettings={globalSettings}
  />
</div>
    </>
  );
}