'use client';

import { Maximize } from 'lucide-react';

import {
  useState,
  useLayoutEffect,
  useRef,
} from 'react';

import ResumeSection from '../resume/ResumeSection';

import { A4_HEIGHT_PX } from '@/lib/resumeFormatting';

export default function MiddlePanelPreview({
  sections,
  globalSettings,
  selectedSectionId,
  onSectionClick,
  onPreviewClick,
  className = '',
}) {

  const [pages, setPages] = useState([[]]);

  const sectionRefs = useRef({});
  const measurementRef = useRef(null);

  const pageStyle = {

    width: '210mm',

    padding:
      globalSettings.pageMargins || '14mm',

    fontFamily:
      globalSettings.fontFamily ||
      'Arial, Helvetica, sans-serif',

    fontSize:
      globalSettings.fontSize || '9.5pt',

    lineHeight:
      globalSettings.lineHeight ||
      (globalSettings.compactMode ? '1.2' : '1.5'),

    boxSizing: 'border-box',

    overflowWrap: 'anywhere',
  };

  // Calculate the number of pages based on section heights
  useLayoutEffect(() => {

    const measure = () => {

      if (!measurementRef.current) return;

      const styles = getComputedStyle(
        measurementRef.current
      );

      const paddingTop =
        parseFloat(styles.paddingTop) || 0;

      const paddingBottom =
        parseFloat(styles.paddingBottom) || 0;

      const availableHeight =
        A4_HEIGHT_PX - paddingTop - paddingBottom;

      const newPages = [];

      let currentPage = [];
      let currentHeight = 0;

      sections.forEach(section => {

        const node = sectionRefs.current[section.id];

        if (!node) return;

        const height =
          node.getBoundingClientRect().height;

        if (
          currentHeight + height > availableHeight &&
          currentPage.length > 0
        ) {

          newPages.push(currentPage);

          currentPage = [section];
          currentHeight = height;

        } else {

          currentPage.push(section);
          currentHeight += height;

        }

      });

      if (currentPage.length > 0) {
        newPages.push(currentPage);
      }

      const nextPages =
        newPages.length > 0 ? newPages : [[]];

      setPages(previous =>
        JSON.stringify(previous) ===
        JSON.stringify(nextPages)
          ? previous
          : nextPages
      );

    };

    measure();

    const observer = new ResizeObserver(measure);

    Object.values(sectionRefs.current).forEach(node => {
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();

  }, [sections, globalSettings]);

  return (

    <div
      className={`hidden lg:block h-full min-h-0 min-w-0 overflow-auto overscroll-contain ${className}`}
    >

      <div className="w-max min-w-full flex justify-center px-2 py-4">

        <div
          className="relative shrink-0 space-y-6"
          id="resume-preview-container"
        >

          {/* Hidden measurement area */}
          <div
            ref={measurementRef}
            aria-hidden="true"
            style={{
              ...pageStyle,
              position: 'absolute',
              top: 0,
              left: 0,
              visibility: 'hidden',
              pointerEvents: 'none',
              height: 0,
              overflow: 'hidden',
            }}
          >

            {sections.map(section => (

              <div
                key={section.id}
                className="flow-root"
                ref={element => {
                  sectionRefs.current[section.id] = element;
                }}
              >

                <ResumeSection
                  section={section}
                  globalSettings={globalSettings}
                  isPreviewMode={true}
                />

              </div>

            ))}

          </div>

          {/* Actual visible resume pages */}
          {pages.map((pageSections, pageIndex) => (

            <div
              key={pageIndex}
              className="resume-page bg-white shadow-xl relative"
              style={{
                ...pageStyle,
                minHeight: '297mm',
              }}
            >

              {pageIndex === 0 && (

                <button
                  onClick={onPreviewClick}
                  className="absolute top-3 right-3 z-20 flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold shadow-lg"
                >

                  <Maximize size={13} />
                  Preview

                </button>

              )}

              {pageSections.map(section => (

                <div
                  key={section.id}
                  className="flow-root"
                >

                  <ResumeSection
                    section={section}
                    globalSettings={globalSettings}
                    selectedSectionId={selectedSectionId}
                    isSelected={
                      selectedSectionId === section.id
                    }
                    onClick={() =>
                      onSectionClick(section.id)
                    }
                    isPreviewMode={false}
                  />

                </div>

              ))}

            </div>

          ))}

          <div className="text-center text-xs text-slate-500">

            {pages.length} {pages.length === 1 ? 'page' : 'pages'}

          </div>

        </div>

      </div>

    </div>

  );
}