'use client';
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Eye, ChevronDown, Briefcase, Award, X, Sparkles, TrendingUp, Users, Zap } from 'lucide-react';
import { createNewResume } from '@/lib/api';
import { initialGlobalSettings, initialSections } from '@/lib/sectionTemplates';
import { Loader2 } from 'lucide-react'; // add to existing lucide import

// --- Reusable Dropdown Component ---
const DropdownFilter = ({ label, options, selected, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full px-4 py-3 bg-white/80 backdrop-blur-sm border border-slate-300 rounded-xl shadow-sm text-sm font-medium text-slate-700 hover:bg-white hover:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
      >
        <span>{label}: <span className="font-semibold text-slate-900">{selected}</span></span>
        <ChevronDown className={`w-5 h-5 ml-2 transition-transform ${isOpen ? 'transform rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="absolute z-10 w-full mt-2 bg-white rounded-xl shadow-xl border border-slate-200">
          <ul className="py-1 max-h-60 overflow-y-auto">
            {options.map((option) => (
              <li
                key={option}
                onClick={() => { onSelect(option); setIsOpen(false); }}
                className={`px-4 py-2.5 text-sm cursor-pointer transition-colors ${selected === option ? 'font-semibold bg-blue-50 text-blue-600' : 'text-slate-700 hover:bg-slate-50'}`}
              >
                {option}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
// --- End Dropdown Component ---


// --- Main Page Component ---
const templates = [
  // Professional Templates
  { 
    id: 'classic', 
    name: 'Classic Professional', 
    description: 'Timeless layout perfect for corporate roles and traditional industries.', 
    imageUrl: 'https://placehold.co/400x565/e2e8f0/1e293b?text=Classic+Professional', 
    category: 'Professional', 
    industry: 'Business', 
    level: 'All Levels',
    featured: true,
    tags: ['ATS-Friendly', 'Traditional']
  },
  { 
    id: 'executive', 
    name: 'Executive Elite', 
    description: 'Sophisticated design tailored for C-level and senior leadership roles.', 
    imageUrl: 'https://placehold.co/400x565/fef3c7/1e293b?text=Executive+Elite', 
    category: 'Professional', 
    industry: 'Business', 
    level: 'Executive',
    featured: true,
    tags: ['Premium', 'Leadership']
  },
  { 
    id: 'corporate', 
    name: 'Corporate Standard', 
    description: 'Clean professional design for finance and consulting.', 
    imageUrl: 'https://placehold.co/400x565/dbeafe/1e293b?text=Corporate', 
    category: 'Professional', 
    industry: 'Business', 
    level: 'Mid-Senior',
    tags: ['ATS-Friendly', 'Finance']
  },
  
  // Creative Templates
  { 
    id: 'modern', 
    name: 'Modern Creative', 
    description: 'Stylish and contemporary design for creative professionals.', 
    imageUrl: 'https://placehold.co/400x565/fce7f3/1e293b?text=Modern+Creative', 
    category: 'Creative', 
    industry: 'Design', 
    level: 'Mid-Senior',
    featured: true,
    tags: ['Colorful', 'Portfolio']
  },
  { 
    id: 'creative-bold', 
    name: 'Creative Bold', 
    description: 'Eye-catching design that makes you stand out in marketing and advertising.', 
    imageUrl: 'https://placehold.co/400x565/e0e7ff/1e293b?text=Creative+Bold', 
    category: 'Creative', 
    industry: 'Marketing', 
    level: 'Mid-Senior',
    tags: ['Bold', 'Unique']
  },
  { 
    id: 'artistic', 
    name: 'Artistic Portfolio', 
    description: 'Perfect for designers and artists to showcase their creativity.', 
    imageUrl: 'https://placehold.co/400x565/fef9c3/1e293b?text=Artistic', 
    category: 'Creative', 
    industry: 'Design', 
    level: 'All Levels',
    tags: ['Portfolio', 'Visual']
  },

  // Modern Templates
  { 
    id: 'tech', 
    name: 'Tech Savvy', 
    description: 'Contemporary design optimized for technology and IT professionals.', 
    imageUrl: 'https://placehold.co/400x565/1e293b/ccfbf1?text=Tech+Savvy', 
    category: 'Modern', 
    industry: 'Technology', 
    level: 'All Levels',
    featured: true,
    tags: ['Tech', 'Modern']
  },
  { 
    id: 'startup', 
    name: 'Startup Spirit', 
    description: 'Dynamic and energetic design for startup environments.', 
    imageUrl: 'https://placehold.co/400x565/dcfce7/1e293b?text=Startup', 
    category: 'Modern', 
    industry: 'Technology', 
    level: 'Entry Level',
    tags: ['Dynamic', 'Fresh']
  },
  { 
    id: 'digital', 
    name: 'Digital Native', 
    description: 'Modern layout for digital marketing and social media roles.', 
    imageUrl: 'https://placehold.co/400x565/fae8ff/1e293b?text=Digital', 
    category: 'Modern', 
    industry: 'Marketing', 
    level: 'Mid-Senior',
    tags: ['Digital', 'Marketing']
  },

  // Minimalist Templates
  { 
    id: 'minimalist', 
    name: 'Simple Minimalist', 
    description: 'Sleek, no-fuss design that lets your experience speak.', 
    imageUrl: 'https://placehold.co/400x565/f1f5f9/1e293b?text=Minimalist', 
    category: 'Minimalist', 
    industry: 'General', 
    level: 'Entry Level',
    tags: ['Clean', 'Simple']
  },
  { 
    id: 'zen', 
    name: 'Zen Professional', 
    description: 'Ultra-clean design with perfect balance and whitespace.', 
    imageUrl: 'https://placehold.co/400x565/f0fdf4/1e293b?text=Zen', 
    category: 'Minimalist', 
    industry: 'General', 
    level: 'All Levels',
    tags: ['Minimal', 'Elegant']
  },
  { 
    id: 'essential', 
    name: 'Essential Basic', 
    description: 'Straightforward design focusing on content over style.', 
    imageUrl: 'https://placehold.co/400x565/fff7ed/1e293b?text=Essential', 
    category: 'Minimalist', 
    industry: 'General', 
    level: 'Entry Level',
    tags: ['Basic', 'ATS-Friendly']
  },
];

const filterOptions = {
  category: ['All', 'Professional', 'Creative', 'Modern', 'Minimalist'],
  industry: ['All', 'Business', 'Technology', 'Design', 'Marketing', 'General'],
  level: ['All', 'Entry Level', 'Mid-Senior', 'Executive'],
};

export default function TemplatesPage() {
  const router = useRouter();
  const { isLoggedIn } = useAuth();
  
  const [selectedFilters, setSelectedFilters] = useState({
    category: 'All', industry: 'All', level: 'All',
  });
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(false);

  const [isCreating, setIsCreating] = useState(false);
  const [creatingId, setCreatingId] = useState(null);
  
  const handleTemplateSelect = async (templateId) => {
    if (!isLoggedIn) {
      router.push('/signup');
      return;
    }
    
    setIsCreating(true);
    setCreatingId(templateId);
    
    try {
      const newResumeData = {
        title: `${templates.find(t => t.id === templateId)?.name || 'Untitled'} Resume`,
        content: initialSections,
        settings: initialGlobalSettings,
      };
      const newResume = await createNewResume(newResumeData);
      router.push(`/editor/${newResume._id}`);
    } catch (err) {
      console.error('Failed to create resume:', err);
      alert('Could not create resume. Please try again.');
    } finally {
      setIsCreating(false);
      setCreatingId(null);
    }
  };
  const handleFilterChange = (filterType, value) => {
    setSelectedFilters(prev => ({ ...prev, [filterType]: value }));
  };
  
  const clearFilters = () => {
    setSelectedFilters({ category: 'All', industry: 'All', level: 'All' });
    setShowFeaturedOnly(false);
  };
  
  const filteredTemplates = templates.filter(template => {
    const matchesFilters = 
      (selectedFilters.category === 'All' || template.category === selectedFilters.category) &&
      (selectedFilters.industry === 'All' || template.industry === selectedFilters.industry) &&
      (selectedFilters.level === 'All' || template.level === selectedFilters.level);
    
    const matchesFeatured = !showFeaturedOnly || template.featured;
    
    return matchesFilters && matchesFeatured;
  });

  const activeFiltersCount = Object.values(selectedFilters).filter(v => v !== 'All').length + (showFeaturedOnly ? 1 : 0);
  const featuredTemplates = templates.filter(t => t.featured);

  return (
    <div className="bg-gradient-to-b from-slate-50 via-white to-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
  
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 border border-blue-200 mb-6">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-semibold text-blue-600">{templates.length} Professional Templates</span>
          </div>
          
          <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">
            Choose Your Perfect <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Template</span>
          </h1>
          
          <p className="mt-6 text-xl leading-8 text-slate-600 max-w-2xl mx-auto">
            Select from our professionally crafted resume designs. Each template is optimized for ATS and designed to make you stand out.
          </p>
          
          <div className="mt-8 flex justify-center gap-8 text-sm text-slate-600">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-500" />
              <span>ATS-Optimized</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-500" />
              <span>Easy Customization</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-500" />
              <span>Used by 10K+ professionals</span>
            </div>
          </div>
        </div>
  
        {/* Layout */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
  
          {/* Sidebar */}
          <aside className="lg:w-1/4">
            <div className="sticky top-24 bg-white/80 backdrop-blur-lg p-6 rounded-2xl shadow-xl border border-slate-200">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-slate-900">Filters</h3>
                {activeFiltersCount > 0 && (
                  <button 
                    onClick={clearFilters} 
                    className="text-xs text-blue-600 hover:text-blue-800 font-semibold underline underline-offset-2 transition-colors"
                  >
                    Clear all
                  </button>
                )}
              </div>

              {/* Featured Toggle */}
              <div className="mb-6 p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showFeaturedOnly}
                    onChange={(e) => setShowFeaturedOnly(e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                  />
                  <span className="ml-3 text-sm font-semibold text-slate-700">
                    Show Featured Only
                  </span>
                </label>
                <p className="text-xs text-slate-500 mt-1 ml-7">
                  {featuredTemplates.length} premium templates
                </p>
              </div>
  
              <div className="space-y-4">
                <DropdownFilter 
                  label="Category" 
                  options={filterOptions.category} 
                  selected={selectedFilters.category} 
                  onSelect={(value) => handleFilterChange('category', value)} 
                />
                <DropdownFilter 
                  label="Industry" 
                  options={filterOptions.industry} 
                  selected={selectedFilters.industry} 
                  onSelect={(value) => handleFilterChange('industry', value)} 
                />
                <DropdownFilter 
                  label="Experience" 
                  options={filterOptions.level} 
                  selected={selectedFilters.level} 
                  onSelect={(value) => handleFilterChange('level', value)} 
                />
              </div>
  
              {activeFiltersCount > 0 && (
                <div className="mt-6 pt-6 border-t border-slate-200">
                  <p className="text-xs font-bold text-slate-500 mb-3 uppercase tracking-wide">Active Filters</p>
                  <div className="flex flex-wrap gap-2">
                    {showFeaturedOnly && (
                      <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-800 rounded-full text-xs font-semibold shadow-sm">
                        Featured
                        <button onClick={() => setShowFeaturedOnly(false)} className="ml-0.5 hover:bg-yellow-300 rounded-full p-0.5 transition-colors">
                          <X size={12} />
                        </button>
                      </span>
                    )}
                    {Object.entries(selectedFilters).map(([key, value]) => {
                      if (value === 'All') return null;
                      return (
                        <span key={key} className="inline-flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 rounded-full text-xs font-semibold shadow-sm">
                          {value}
                          <button onClick={() => handleFilterChange(key, 'All')} className="ml-0.5 hover:bg-blue-300 rounded-full p-0.5 transition-colors">
                            <X size={12} />
                          </button>
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Results Count */}
              <div className="mt-6 p-4 bg-slate-50 rounded-xl">
                <p className="text-sm text-slate-600">
                  <span className="font-bold text-slate-900">{filteredTemplates.length}</span> templates match your criteria
                </p>
              </div>
            </div>
          </aside>
  
          {/* Templates Grid */}
          <main className="lg:w-3/4">
            {filteredTemplates.length > 0 ? (
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3">
                {filteredTemplates.map((template) => (
                  <div key={template.id} className="group relative">
                    <div className="relative w-full aspect-[1/1.414] bg-slate-100 rounded-2xl overflow-hidden shadow-lg transform transition-all duration-300 group-hover:scale-105 group-hover:shadow-2xl border border-slate-200">
                      {template.featured && (
                        <div className="absolute top-4 right-4 z-10 px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-xs font-bold rounded-full shadow-lg">
                          ⭐ Featured
                        </div>
                      )}
                      
                      <img 
                        src={template.imageUrl} 
                        alt={template.name} 
                        className="w-full h-full object-cover object-center" 
                      />
                      
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button
    onClick={() => handleTemplateSelect(template.id)}
    disabled={isCreating}
    className="bg-white text-slate-900 font-bold px-8 py-3 rounded-xl shadow-xl hover:bg-slate-100 transition-all transform hover:scale-105 flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
  >
    {creatingId === template.id ? (
      <><Loader2 className="w-5 h-5 animate-spin" /> Creating...</>
    ) : (
      <><Eye className="w-5 h-5" /> Use Template</>
    )}
</button>
                      </div>
                    </div>
                    
                    <div className="mt-4 space-y-2">
                      <h3 className="text-lg font-bold text-slate-800">{template.name}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{template.description}</p>
                      
                      <div className="flex flex-wrap gap-2 pt-2">
                        {template.tags.map(tag => (
                          <span key={tag} className="px-2 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-md">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              // Empty State
              <div className="text-center py-20 bg-white rounded-2xl shadow-lg border border-slate-200">
                <Briefcase className="w-16 h-16 mx-auto text-slate-400 mb-4" />
                <h3 className="text-2xl font-bold text-slate-800 mb-2">No Templates Found</h3>
                <p className="text-slate-600 mb-6">Try adjusting your filters to discover more designs.</p>
                <button 
                  onClick={clearFilters} 
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
