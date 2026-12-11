'use client';
import { motion } from 'framer-motion';
import { AlertCircle, Check, X } from 'lucide-react';
import { useState } from 'react';

export default function ActionApprovalPrompt({ 
  action, 
  onApprove, 
  onReject,
  loading = false 
}) {
  const [isProcessing, setIsProcessing] = useState(false);

  const handleApprove = async () => {
    setIsProcessing(true);
    await onApprove(action.action_id);
  };

  const handleReject = () => {
    onReject();
  };

  const categoryColors = {
    create: 'blue',
    update: 'green',
    delete: 'red',
    read: 'slate'
  };

  const color = categoryColors[action.category] || 'blue';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className="my-3"
    >
      <div className={`rounded-xl border-2 border-${color}-200 bg-${color}-50/50 p-4 shadow-sm`}>
        <div className="flex items-start gap-3 mb-3">
          <div className={`flex-shrink-0 w-10 h-10 rounded-full bg-${color}-100 flex items-center justify-center`}>
            <AlertCircle className={`text-${color}-600`} size={20} />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-slate-900 mb-1">
              Action Approval Required
            </h4>
            <p className="text-sm text-slate-600">
              {action.description}
            </p>
          </div>
        </div>

        <div className={`bg-white border border-${color}-200 rounded-lg p-3 mb-4`}>
          <p className="text-sm text-slate-700">
            <span className="font-semibold">Impact:</span> {action.impact}
          </p>
        </div>

        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleApprove}
            disabled={isProcessing || loading}
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-${color}-600 to-${color}-700 hover:from-${color}-700 hover:to-${color}-800 text-white font-semibold rounded-lg transition-all shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {isProcessing || loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Processing...</span>
              </>
            ) : (
              <>
                <Check size={18} />
                <span>Yes, Continue</span>
              </>
            )}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleReject}
            disabled={isProcessing || loading}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-white hover:bg-slate-50 text-slate-700 font-semibold rounded-lg transition-all border-2 border-slate-200 hover:border-slate-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <X size={18} />
            <span>No, Cancel</span>
          </motion.button>
        </div>

        <p className="text-xs text-slate-500 mt-3 text-center">
          Your approval is required before this action can be performed
        </p>
      </div>
    </motion.div>
  );
}
