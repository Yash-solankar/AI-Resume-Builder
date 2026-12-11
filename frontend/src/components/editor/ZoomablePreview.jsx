'use client';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import { X, ZoomIn, ZoomOut, RefreshCw } from 'lucide-react'; // Import icons for controls
import ResumeSection from '@/components/resume/ResumeSection';
import { useEffect } from 'react';

export default function ZoomablePreview({ isOpen, onClose, sections, globalSettings }) {

  // Reset transform when modal opens
  // This requires access to the resetTransform function provided by the library.
  // We handle this inside the render prop function below.
  // We use a ref to call resetTransform externally if needed, but it's cleaner inside.
  // const transformRef = useRef(null);
  // useEffect(() => {
  //   if (isOpen && transformRef.current) {
  //      transformRef.current.resetTransform();
  //   }
  // }, [isOpen]);


  if (!isOpen) return null;

  return (
    // Backdrop - Semi-transparent overlay
    <div
      className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-2 lg:hidden" // Only shown on mobile
      onClick={onClose} // Close on backdrop click
    >
      {/* Zoom/Pan Library Wrapper */}
      <TransformWrapper
        initialScale={0.5} // Start zoomed out
        minScale={0.2}
        maxScale={3}
        limitToBounds={false} // Allow panning outside initial bounds when zoomed
        doubleClick={{ disabled: true }}
        // wheel={{ step: 0.1 }} // Adjust wheel zoom sensitivity if needed
      >
        {({ zoomIn, zoomOut, resetTransform, centerView, instance, ...rest }) => (
          <>
            {/* Controls */}
            <div className="absolute bottom-6 right-4 z-[101] flex flex-col gap-2">
              <button
                onClick={() => zoomIn(0.2)} // Zoom in by 20%
                className="p-3 bg-white/90 backdrop-blur-sm rounded-full text-slate-800 shadow-lg active:scale-95 transition-all"
                title="Zoom In"
              >
                <ZoomIn size={20} />
              </button>
              <button
                onClick={() => zoomOut(0.2)} // Zoom out by 20%
                className="p-3 bg-white/90 backdrop-blur-sm rounded-full text-slate-800 shadow-lg active:scale-95 transition-all"
                title="Zoom Out"
              >
                <ZoomOut size={20} />
              </button>
              <button
                onClick={() => {
                   resetTransform(); // Reset zoom and position
                   // Optional: centerView(0.5) can re-center at a specific scale
                }}
                className="p-3 bg-white/90 backdrop-blur-sm rounded-full text-slate-800 shadow-lg active:scale-95 transition-all"
                title="Reset View"
              >
                <RefreshCw size={18} />
              </button>
            </div>

            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-[101] p-2.5 bg-white/90 backdrop-blur-sm rounded-full text-slate-800 shadow-lg active:scale-95 transition-all"
              title="Close Preview"
            >
              <X size={22} />
            </button>

            {/* Component to be zoomed/panned */}
            <TransformComponent
              // These styles help the library calculate bounds correctly
              wrapperStyle={{ width: '100%', height: '100%', overflow: 'hidden' }}
              contentStyle={{ width: '210mm' }} // Base width of the content
            >
              {/* A4 Page Container */}
              <div
                className="bg-white shadow-xl mx-auto"
                style={{
                  width: '210mm',
                  minHeight: '297mm', // Use minHeight to allow content to potentially grow
                  // No transform/scale here - library handles it
                }}
                // Prevent backdrop click when interacting
                onClick={(e) => e.stopPropagation()}
                onMouseDown={(e) => e.stopPropagation()} // Also stop propagation for mouse down
                onTouchStart={(e) => e.stopPropagation()} // And touch start
              >
                {/* Resume Content */}
                <div
                  className="h-full w-full"
                  style={{
                    fontFamily: globalSettings.fontFamily,
                    padding: globalSettings.pageMargins,
                    // Consider setting base font size/line height if needed
                    // fontSize: '10pt',
                    // lineHeight: '1.4'
                  }}
                >
                  {sections.map(section => (
                    <ResumeSection
                      key={section.id}
                      section={section}
                      globalSettings={globalSettings}
                      isPreviewMode={true} // Disable interactions
                    />
                  ))}
                </div>
              </div>
            </TransformComponent>
          </>
        )}
      </TransformWrapper>
    </div>
  );
}