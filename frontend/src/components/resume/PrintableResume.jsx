'use client';

import { forwardRef } from 'react';
import ResumeSection from './ResumeSection';

const PrintableResume = forwardRef(
  ({ sections, globalSettings }, ref) => {

    return (

      <div
        id="printable-resume-root"
        ref={ref}
        style={{
          width: '210mm',
          minHeight: '297mm',
          backgroundColor: '#ffffff',

          fontFamily:
            globalSettings.fontFamily ||
            'Arial, Helvetica, sans-serif',

          fontSize:
            globalSettings.fontSize || '9.5pt',

          lineHeight:
            globalSettings.lineHeight ||
            (globalSettings.compactMode ? '1.2' : '1.5'),

          padding:
            globalSettings.pageMargins || '14mm',

          color:
            globalSettings.primaryColor || '#000000',

          boxSizing: 'border-box',
          overflowWrap: 'anywhere',
        }}
      >

        {sections.map(section => (

          <div key={section.id} className="flow-root">

            <ResumeSection
              section={section}
              globalSettings={globalSettings}
              isPreviewMode={true}
            />

          </div>

        ))}

      </div>

    );

  }
);

PrintableResume.displayName = 'PrintableResume';

export default PrintableResume;