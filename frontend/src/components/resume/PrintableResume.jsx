'use client';
import { forwardRef } from 'react';
import ResumeSection from './ResumeSection';

const PrintableResume = forwardRef(({ sections, globalSettings }, ref) => {
  return (
    <>
      {/* Print-specific styles injected into the page */}
      <style>{`
        @media print {
          @page {
            size: A4;
            margin: 0;
          }
          body * {
            visibility: hidden;
          }
          #printable-resume-root,
          #printable-resume-root * {
            visibility: visible;
          }
          #printable-resume-root {
            position: fixed;
            top: 0;
            left: 0;
            width: 210mm;
          }
        }
      `}</style>

      <div
        id="printable-resume-root"
        ref={ref}
        style={{
          width: '210mm',
          minHeight: '297mm',
          background: '#ffffff',
          fontFamily: globalSettings.fontFamily,
          fontSize: globalSettings.fontSize || '10pt',
          padding: globalSettings.pageMargins || '20mm',
          boxSizing: 'border-box',
        }}
      >
        {sections.map(section => (
          <ResumeSection
            key={section.id}
            section={section}
            globalSettings={globalSettings}
            isPreviewMode={true}
          />
        ))}
      </div>
    </>
  );
});

PrintableResume.displayName = 'PrintableResume';
export default PrintableResume;