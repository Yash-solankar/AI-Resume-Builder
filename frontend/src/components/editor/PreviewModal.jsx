'use client';
import { X } from 'lucide-react';
// Import useLayoutEffect and useRef
import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import ResumeSection from '@/components/resume/ResumeSection';

export default function PreviewModal({ isOpen, onClose, sections, globalSettings }) {

  const [pages, setPages] = useState([[]]);
  // This will hold the refs to the measurement sections
  const sectionRefs = useRef({});


  // We use useLayoutEffect because it runs after render but before paint,
  // so we can measure elements before the user sees them.
  useLayoutEffect(() => {
    if (!isOpen) return;

    // 1. Get Page Dimensions (same as before)
    const marginValue = parseFloat(globalSettings.pageMargins) || 20;
    const marginPx = marginValue * 3.7795; // 1mm ≈ 3.7795px
    const pageHeightMm = 297;
    const pageHeightPx = pageHeightMm * 3.7795; // ~1122px
    const availableHeight = pageHeightPx - (marginPx * 2);
    
    // 2. We NO LONGER ESTIMATE.
    
    const newPages = [];
    let currentPage = [];
    let currentHeight = 0;
    
    sections.forEach((section) => {
      // Get the corresponding rendered node from our refs
      const sectionNode = sectionRefs.current[section.id];
      
      // If the node hasn't rendered for measurement yet, we just wait.
      if (!sectionNode) return; 

      // 3. Get the REAL height from the rendered DOM element
      const sectionHeight = sectionNode.offsetHeight;
      
      // 4. Run the same pagination logic, but with REAL heights
      if (currentHeight + sectionHeight > availableHeight && currentPage.length > 0) {
        newPages.push([...currentPage]);
        currentPage = [section];
        currentHeight = sectionHeight;
      } else {
        currentPage.push(section);
        currentHeight += sectionHeight;
      }
    });
    
    // Add the last page
    if (currentPage.length > 0) {
      newPages.push(currentPage);
    }
    
    // Only update state if the pages have actually changed
    if (JSON.stringify(pages) !== JSON.stringify(newPages)) {
        setPages(newPages.length > 0 ? newPages : [[]]);
    }

  }, [isOpen, sections, globalSettings.pageMargins, pages]); // Add `pages`

  if (!isOpen) return null;

  // This scale factor was in your original code, so we'll keep it.
  const scaleFactor = 0.8; 

  return (
    <div 
      className="fixed inset-0 z-[100] flex justify-center items-start bg-black/70 backdrop-blur-sm p-8 overflow-y-auto"
      onClick={onClose} 
    >
      {/* 1. HIDDEN MEASUREMENT DIV
        We render ALL sections here, off-screen, with the correct styles.
        This provides the accurate measurements for the useLayoutEffect.
      */}
      <div 
        style={{ 
          position: 'absolute', 
          top: 0, 
          left: '-9999px', // Move it off-screen
          width: '210mm',
          fontFamily: globalSettings.fontFamily,
          padding: globalSettings.pageMargins,
          // Use consistent base styles for accurate measurement
          fontSize: '10pt', 
          lineHeight: '1.4'
        }}
      >
        {sections.map(section => (
          // We attach a ref to a wrapper div for each section
          <div key={section.id} ref={el => (sectionRefs.current[section.id] = el)}>
            <ResumeSection
              section={section}
              globalSettings={globalSettings}
              isPreviewMode={true} // Must be true
            />
          </div>
        ))}
      </div>


      {/* Close Button - Fixed position */}
      <button 
        onClick={onClose}
        className="fixed top-8 right-8 z-[101] p-2 bg-slate-200 hover:bg-slate-300 rounded-full text-slate-700 print:hidden"
        style={{ transform: `scale(${1 / scaleFactor})` }}
        title="Close Preview"
      >
        <X size={20} />
      </button>

      {/* 2. VISIBLE PAGINATED DIVs
        This maps over the `pages` state, which is now calculated
        using the real heights from the measurement div above.
      */}
      <div className="flex flex-col gap-8" style={{ marginTop: '2rem', marginBottom: '2rem' }}>
        {pages.map((pageSections, pageIndex) => (
          <div
            key={pageIndex}
            className="relative bg-white shadow-2xl rounded-lg overflow-hidden mx-auto"
            // Adding the explicit A4 styles that were missing
            style={{ 
              width: '210mm', 
              minHeight: '297mm', 
              maxHeight: '297mm', 
              overflow: 'hidden' 
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Page Content Div */}
            <div
              className="h-full w-full"

              // Adding the explicit content styles that were missing
              style={{
                fontFamily: globalSettings.fontFamily,
                padding: globalSettings.pageMargins,
                minHeight: '297mm',
                // Use consistent base styles to match measurement
                fontSize: globalSettings.fontSize || '10pt',
                lineHeight: '1.4'

              }}
            >
              {pageSections.map(section => (
                <ResumeSection
                  key={section.id}
                  section={section}
                  globalSettings={globalSettings}
                  isPreviewMode={true}
                />
              ))}
            </div>
            
            {/* Page number div was removed as requested in original file */}
          </div>
        ))}
      </div>
    </div>
  );
}   