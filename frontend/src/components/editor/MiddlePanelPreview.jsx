'use client';
import { Maximize } from 'lucide-react';
import ResumeSection from '../resume/ResumeSection';
import { useState, useLayoutEffect, useRef } from 'react';

const PaginatedPreview = ({ sections, globalSettings, onSectionClick, selectedSectionId, onPreviewClick }) => {
  const [pages, setPages] = useState([[]]);
  const sectionRefs = useRef({});

  useLayoutEffect(() => {
    const marginValue = parseFloat(globalSettings.pageMargins) || 20;
    const marginPx = marginValue * 3.7795;
    const pageHeightPx = 297 * 3.7795;
    const availableHeight = pageHeightPx - marginPx * 2;

    const newPages = [];
    let currentPage = [];
    let currentHeight = 0;

    sections.forEach(section => {
      const node = sectionRefs.current[section.id];
      if (!node) return;
      const h = node.offsetHeight;
      if (currentHeight + h > availableHeight && currentPage.length > 0) {
        newPages.push([...currentPage]);
        currentPage = [section];
        currentHeight = h;
      } else {
        currentPage.push(section);
        currentHeight += h;
      }
    });

    if (currentPage.length > 0) newPages.push(currentPage);
    if (JSON.stringify(pages) !== JSON.stringify(newPages)) {
      setPages(newPages.length > 0 ? newPages : [[]]);
    }
  }, [sections, globalSettings.pageMargins, pages]);

  return (
    <div className="space-y-6 py-4" id="resume-preview-container">
      {/* Hidden measurement div */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '-9999px',
          width: '210mm',
          padding: globalSettings.pageMargins,
          fontFamily: globalSettings.fontFamily,
          fontSize: globalSettings.fontSize || '10pt',
          lineHeight: 1.5,
        }}
      >
        {sections.map(section => (
          <div key={section.id} ref={el => (sectionRefs.current[section.id] = el)}>
            <ResumeSection section={section} globalSettings={globalSettings} isPreviewMode={true} />
          </div>
        ))}
      </div>

      {/* Visible pages */}
      {pages.map((pageSections, pageIndex) => (
        <div
          key={pageIndex}
          className="resume-page bg-white rounded-lg shadow-2xl border border-slate-200 relative mx-auto"
          style={{ width: '210mm', minHeight: '297mm', maxHeight: '297mm', overflow: 'hidden' }}
        >
          {/* Preview button — positioned OUTSIDE overflow:hidden via absolute on a wrapper */}
          {pageIndex === 0 && (
            <div className="absolute top-3 right-3 z-20">
              <button
                onClick={onPreviewClick}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold shadow-lg transition-all opacity-0 hover:opacity-100 focus:opacity-100"
                style={{ opacity: undefined }}
                title="Full preview"
              >
                <Maximize size={13} />
                Preview
              </button>
            </div>
          )}

          <div
            style={{
              fontFamily: globalSettings.fontFamily,
              fontSize: globalSettings.fontSize || '10pt',
              padding: globalSettings.pageMargins,
              minHeight: '297mm',
            }}
          >
            {pageSections.map(section => (
              <ResumeSection
                key={section.id}
                section={section}
                globalSettings={globalSettings}
                onClick={() => onSectionClick(section.id)}
                isSelected={selectedSectionId === section.id}
                isPreviewMode={false}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default function MiddlePanelPreview({
  sections,
  globalSettings,
  selectedSectionId,
  onSectionClick,
  onPreviewClick,
  className = '',
}) {
  return (
    <div className={`hidden lg:flex items-start justify-center overflow-y-auto overflow-x-hidden ${className}`}>
      <div className="w-full flex justify-center py-4">
        <PaginatedPreview
          sections={sections}
          globalSettings={globalSettings}
          onSectionClick={onSectionClick}
          selectedSectionId={selectedSectionId}
          onPreviewClick={onPreviewClick}
        />
      </div>
    </div>
  );
}