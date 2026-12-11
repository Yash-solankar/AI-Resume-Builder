'use client';
import { FileText, Save, Download, Loader2 } from 'lucide-react';

export default function EditorTopBar({ 
  resumeTitle, 
  onTitleChange, 
  onSave, 
  onDownload, 
  isSaving, 
  isDownloading 
}) {
  return (
    <div className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-30 shadow-sm">
      <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-4 flex-1 min-w-0">
            <div className="p-1.5 sm:p-2 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex-shrink-0">
              <FileText className="text-white w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <input
                type="text"
                value={resumeTitle}
                onChange={(e) => onTitleChange(e.target.value)}
                placeholder="Untitled Resume"
                className="text-lg sm:text-2xl font-bold text-slate-900 bg-transparent border-none p-0 focus:ring-0 focus:outline-none w-full truncate"
              />
              <p className="text-xs sm:text-sm text-slate-600 hidden sm:block">Dynamic Editor</p>
            </div>
          </div>

          <div className="flex gap-2 sm:gap-3 flex-shrink-0 ml-4">
            <button
              onClick={onSave}
              disabled={isSaving}
              className="flex items-center justify-center gap-1 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-medium rounded-lg transition-all shadow-sm hover:shadow-md active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed min-w-[80px]"
            >
              {isSaving ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <>
                  <Save size={16} className="sm:w-[18px] sm:h-[18px]" />
                  <span>Save</span>
                </>
              )}
            </button>

            <button
              onClick={onDownload}
              disabled={isDownloading}
              className="flex items-center justify-center gap-1 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-medium rounded-lg transition-all shadow-sm hover:shadow-md active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed min-w-[120px]"
            >
              {isDownloading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  <span className="hidden sm:inline">Preparing...</span>
                </>
              ) : (
                <>
                  <Download size={16} className="sm:w-[18px] sm:h-[18px]" />
                  <span className="hidden sm:inline">Download PDF</span>
                  <span className="sm:hidden">PDF</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}