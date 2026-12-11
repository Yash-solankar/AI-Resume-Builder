'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { getUserResumes, createNewResume, deleteResume } from '@/lib/api';
import { initialGlobalSettings, initialSections } from '@/lib/sectionTemplates';
import { FileText, Plus, Trash2, Loader2, FileWarning } from 'lucide-react';

export default function MyResumesPage() {
  const router = useRouter();
  const { isLoggedIn, loading: authLoading } = useAuth();
  const [resumes, setResumes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!authLoading && !isLoggedIn) {
      router.push('/login');
    }
  }, [isLoggedIn, authLoading, router]);

  useEffect(() => {
    if (isLoggedIn) {
      const fetchResumes = async () => {
        try {
          setIsLoading(true);
          const data = await getUserResumes();
          setResumes(data);
          setError(null);
        } catch (err) {
          console.error(err);
          setError('Failed to load resumes. Please try again.');
        } finally {
          setIsLoading(false);
        }
      };
      fetchResumes();
    }
  }, [isLoggedIn]);

  const handleCreateNew = async () => {
    try {
      const newResumeData = {
        title: 'Untitled Resume',
        content: initialSections,
        settings: initialGlobalSettings,
      };
      const newResume = await createNewResume(newResumeData);
      router.push(`/editor/${newResume._id}`);
    } catch (err) {
      console.error(err);
      setError('Failed to create a new resume.');
    }
  };

  const handleDelete = async (resumeId) => {
    if (window.confirm('Are you sure you want to delete this resume?')) {
      try {
        await deleteResume(resumeId);
        setResumes(resumes.filter(r => r._id !== resumeId));
      } catch (err) {
        console.error(err);
        setError('Failed to delete resume.');
      }
    }
  };

  const handleOpenResume = (resumeId) => {
    router.push(`/editor/${resumeId}`);
  };

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
          <p className="text-slate-600 font-medium">Loading your resumes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-slate-900">My Resumes</h1>
          <button
            onClick={handleCreateNew}
            className="flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-lg transition-all shadow-sm hover:shadow-md active:scale-95"
          >
            <Plus size={20} />
            Create New Resume
          </button>
        </div>

        {error && (
          <div className="mb-4 p-4 bg-red-100 border border-red-300 text-red-800 rounded-lg">
            {error}
          </div>
        )}

        {resumes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {resumes.map((resume) => (
              <div
                key={resume._id}
                className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1"
              >
                <div 
                  className="p-6 h-48 flex flex-col justify-between cursor-pointer"
                  onClick={() => handleOpenResume(resume._id)}
                >
                  <div>
                    <FileText className="w-8 h-8 text-blue-600 mb-2" />
                    <h3 className="text-lg font-bold text-slate-900 truncate">
                      {resume.title || 'Untitled Resume'}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-500">
                    Last updated: {new Date(resume.updatedAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="p-4 bg-slate-50 border-t border-slate-200">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(resume._id);
                    }}
                    className="flex items-center gap-2 text-sm text-red-600 hover:text-red-800 font-medium"
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center p-12 bg-white/80 rounded-2xl shadow-xl border border-slate-200">
            <FileWarning className="w-16 h-16 text-slate-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-slate-800 mb-2">No resumes found</h3>
            <p className="text-slate-500 mb-6">Click "Create New Resume" to get started.</p>
          </div>
        )}
      </div>
    </div>
  );
}