'use client';

import {
  FileText,
  Save,
  Download,
  Loader2,
  Minimize2,
} from 'lucide-react';

export default function EditorTopBar({
  resumeTitle,
  onTitleChange,
  onSave,
  onDownload,
  onFitToPage,
  isSaving,
  isDownloading,
  isFitting = false,
}) {

  return (

    <div className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-30 shadow-sm">

      <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">

        <div className="flex flex-wrap items-center justify-between gap-3">

          {/* Resume Title */}
          <div className="flex items-center gap-2 sm:gap-4 flex-1 min-w-[150px]">

            <div className="p-2 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg shrink-0">

              <FileText className="text-white w-5 h-5" />

            </div>

            <div className="flex-1 min-w-0">

              <input
                type="text"
                value={resumeTitle}
                onChange={e =>
                  onTitleChange(e.target.value)
                }
                placeholder="Untitled Resume"
                className="text-lg sm:text-2xl font-bold text-slate-900 bg-transparent border-none focus:outline-none w-full truncate"
              />

              <p className="text-xs text-slate-500 hidden sm:block">
                Dynamic Editor
              </p>

            </div>

          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2 shrink-0">

            {/* New Fit Button */}
            <button
              type="button"
              onClick={onFitToPage}
              disabled={
                isFitting ||
                isSaving ||
                isDownloading
              }
              className="flex items-center gap-2 px-3 sm:px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white text-xs sm:text-sm font-medium rounded-lg disabled:opacity-50"
            >

              {isFitting
                ? <Loader2 size={16} className="animate-spin" />
                : <Minimize2 size={16} />
              }

              <span className="hidden sm:inline">
                {isFitting ? 'Fitting...' : 'Fit to One Page'}
              </span>

              <span className="sm:hidden">
                Fit
              </span>

            </button>

            {/* Save */}
            <button
              onClick={onSave}
              disabled={isSaving || isFitting}
              className="flex items-center gap-2 px-3 sm:px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-medium rounded-lg disabled:opacity-50"
            >

              {isSaving
                ? <Loader2 size={16} className="animate-spin" />
                : <Save size={16} />
              }

              Save

            </button>

            {/* PDF Download */}
            <button
              onClick={onDownload}
              disabled={isDownloading || isFitting}
              className="flex items-center gap-2 px-3 sm:px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-medium rounded-lg disabled:opacity-50"
            >

              {isDownloading
                ? <Loader2 size={16} className="animate-spin" />
                : <Download size={16} />
              }

              <span className="hidden sm:inline">
                Download PDF
              </span>

              <span className="sm:hidden">
                PDF
              </span>

            </button>

          </div>

        </div>

      </div>

    </div>

  );
}