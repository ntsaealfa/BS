import { useState, useEffect } from 'react';
import { Search, BookOpen, FileText, Video, Eye, Calendar, User, Download, ChevronRight, Bookmark, ThumbsUp } from 'lucide-react';
import { SOP } from '../types';

interface SOPViewProps {
  sops: SOP[];
  selectedSopFromDashboard: SOP | null;
  clearSelectedSop: () => void;
}

export default function SOPView({
  sops,
  selectedSopFromDashboard,
  clearSelectedSop
}: SOPViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedSopId, setSelectedSopId] = useState<string | null>(sops[0]?.id || null);
  const [bookmarked, setBookmarked] = useState<string[]>([]);
  const [liked, setLiked] = useState<string[]>([]);

  // Capture selections navigated from home dashboard
  useEffect(() => {
    if (selectedSopFromDashboard) {
      setSelectedSopId(selectedSopFromDashboard.id);
      setSelectedCategory('All');
      clearSelectedSop();
    }
  }, [selectedSopFromDashboard, clearSelectedSop]);

  const activeSop = sops.find(s => s.id === selectedSopId) || sops[0];

  // Filter logic
  const filteredSops = sops.filter(s => {
    const matchesSearch = s.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          s.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          s.author.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || s.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const getCategoryIcon = (category: SOP['category']) => {
    switch (category) {
      case 'Standard Operating Procedures':
        return <FileText className="w-5 h-5 text-[var(--color-primary)]" />;
      case 'User Training Guides':
        return <BookOpen className="w-5 h-5 text-[var(--color-primary)]" />;
      case 'Video Walkthroughs':
        return <Video className="w-5 h-5 text-[var(--color-primary)]" />;
    }
  };

  const toggleBookmark = (id: string) => {
    setBookmarked(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const toggleLike = (id: string) => {
    setLiked(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Dynamic Upper Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="font-semibold text-2xl text-[#323130]">Knowledge &amp; Resource Hub</h2>
          <p className="text-xs text-[#605e5c]">Read organizational handbooks, verify technical deployment prerequisites, or review training videos</p>
        </div>
      </div>

      {/* Multi-Filter Search Header */}
      <div className="bg-white p-4 rounded border border-[#edebe9] flex flex-col md:flex-row justify-between gap-4 items-center">
        {/* Category triggers */}
        <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
          {['All', 'Standard Operating Procedures', 'User Training Guides', 'Video Walkthroughs'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[var(--color-primary)] text-white shadow-sm'
                  : 'bg-white text-[#605e5c] hover:bg-[#f3f2f1] border border-[#edebe9]'
              }`}
            >
              {cat === 'All' ? 'All Resources' : cat.split(' ')[0] + ' ' + (cat.split(' ')[1] || '')}
            </button>
          ))}
        </div>

        {/* Search bar */}
        <div className="relative w-full md:w-82">
          <input
            type="text"
            placeholder="Search documentation or walkthroughs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-[#edebe9] rounded py-1.5 pl-3 pr-10 text-xs focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)] text-[#323130] placeholder-[#605e5c]"
          />
          <Search className="absolute right-3 top-2.5 w-4 h-4 text-[#605e5c]" />
        </div>
      </div>

      {/* Main Split Layout: Documents Index on Left, Active Document Reader on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side: Document list index */}
        <div className="lg:col-span-1.2 space-y-3 max-h-[550px] overflow-y-auto pr-1">
          {filteredSops.length === 0 ? (
            <div className="bg-white p-12 text-center rounded border border-[#edebe9] text-xs text-[#605e5c]">
              No documents match your query. Try different filter terms.
            </div>
          ) : (
            filteredSops.map(sop => (
              <div
                key={sop.id}
                onClick={() => setSelectedSopId(sop.id)}
                className={`p-4 bg-white rounded border transition-all cursor-pointer text-left flex gap-3.5 items-start ${
                  selectedSopId === sop.id
                    ? 'border-[var(--color-primary)] ring-1 ring-[var(--color-primary)] shadow-sm bg-[var(--color-primary)]/5'
                    : 'border-[#edebe9] hover:border-gray-400'
                }`}
              >
                <div className="p-2 bg-[var(--color-primary)]/10 rounded shrink-0">
                  {getCategoryIcon(sop.category)}
                </div>
                <div className="space-y-1.5 flex-1 min-w-0">
                  <span className="text-[9px] font-bold text-[var(--color-primary)] uppercase tracking-wider block">
                    {sop.category}
                  </span>
                  <h4 className="font-semibold text-xs sm:text-sm text-[#323130] leading-tight truncate">{sop.title}</h4>
                  <p className="text-[11px] text-[#605e5c] line-clamp-2 leading-relaxed">
                    {sop.description}
                  </p>
                  
                  <div className="flex items-center gap-3 text-[10px] text-gray-500 pt-1">
                    <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5 text-[var(--color-primary)]" /> {sop.readCount}</span>
                    <span>•</span>
                    <span>Size: {sop.size}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Right Side: Active Document Reader */}
        <div className="lg:col-span-1.8 bg-white border border-[#edebe9] rounded p-6 shadow-sm flex flex-col justify-between min-h-[480px]">
          {activeSop ? (
            <div className="flex flex-col h-full justify-between space-y-6 animate-in fade-in duration-200">
              
              <div className="space-y-4">
                {/* ID Header metadata */}
                <div className="flex justify-between items-start border-b border-[#edebe9] pb-4">
                  <div>
                    <span className="text-[10px] font-bold text-[var(--color-primary)] uppercase tracking-wider">{activeSop.category}</span>
                    <h3 className="font-semibold text-lg text-[#323130] mt-1 leading-snug">{activeSop.title}</h3>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 items-center text-xs text-gray-500 mt-2">
                      <span className="flex items-center gap-1"><User className="w-3.5 h-3.5 text-[var(--color-primary)]" /> Lead: {activeSop.author}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-[var(--color-primary)]" /> Updated: {activeSop.lastUpdated}</span>
                    </div>
                  </div>

                  <div className="flex gap-1.5">
                    {/* Bookmark */}
                    <button
                      onClick={() => toggleBookmark(activeSop.id)}
                      className={`p-2 rounded border transition-all cursor-pointer ${
                        bookmarked.includes(activeSop.id)
                          ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)]'
                          : 'bg-white border-[#edebe9] text-[#605e5c] hover:bg-[#f3f2f1]'
                      }`}
                      title="Bookmark SOP"
                    >
                      <Bookmark className="w-4 h-4" />
                    </button>
                    {/* Like */}
                    <button
                      onClick={() => toggleLike(activeSop.id)}
                      className={`p-2 rounded border transition-all cursor-pointer ${
                        liked.includes(activeSop.id)
                          ? 'bg-rose-500 text-white border-rose-500'
                          : 'bg-white border-[#edebe9] text-[#605e5c] hover:bg-[#f3f2f1]'
                      }`}
                      title="Endorse SOP"
                    >
                      <ThumbsUp className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Inline HTML-based Reading Manual */}
                <div className="bg-[#f3f2f1]/40 p-6 rounded border border-[#edebe9] text-xs leading-relaxed text-[#323130] space-y-4 max-h-[340px] overflow-y-auto font-sans">
                  {activeSop.contentMarkdown ? (
                    <div className="space-y-4 text-xs">
                      <h4 className="font-semibold text-sm text-[#323130] border-b border-[#edebe9] pb-1">1. Intranet Document Guidelines</h4>
                      <p>All active compliance directories, files, spreadsheets, and instructional flowcharts uploaded to the LBA Business Solutions Hub must pass through strict administrative vetting gateways before public distribution.</p>
                      
                      <h4 className="font-semibold text-sm text-[#323130] border-b border-[#edebe9] pb-1">2. Low-Code Production Standards</h4>
                      <p>When implementing canvas apps, custom widgets, or automations, developers must avoid hardcoding user profile IDs. Standard database synchronization should prioritize Drizzle-SQL or Firestore environments for high durability and performance.</p>
                      
                      <h4 className="font-semibold text-sm text-[#323130] border-b border-[#edebe9] pb-1">3. Privacy and Information Guardrails</h4>
                      <p>No user passwords or tenant keys should be stored in cleartext. Always employ full-stack server-side proxies (/api) to query external resources, keeping client credentials secure.</p>
                    </div>
                  ) : (
                    <p className="italic text-gray-500">Document manual loading failure. Contact the systems administrator.</p>
                  )}
                </div>
              </div>

              {/* Download CTA action bar */}
              <div className="pt-4 border-t border-[#edebe9] flex justify-between items-center bg-[#f3f2f1]/60 p-4 rounded border border-[#edebe9]">
                <div>
                  <span className="text-[10px] text-gray-500">Document Size: {activeSop.size}</span>
                  <p className="text-xs font-semibold text-[#323130]">Available in High Quality PDF Format</p>
                </div>
                <button
                  onClick={() => alert(`Starting download of high-quality document handbook: ${activeSop.title}.pdf`)}
                  className="bg-[var(--color-primary)] hover:bg-[var(--color-secondary)] text-white px-4 py-2 rounded text-xs font-bold flex items-center gap-1.5 shadow transition-all active:scale-95 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Download File
                </button>
              </div>

            </div>
          ) : (
            <div className="h-64 flex flex-col items-center justify-center text-center text-gray-400 space-y-2">
              <BookOpen className="w-8 h-8 text-gray-300" />
              <p className="text-xs font-semibold">Select an Article</p>
              <p className="text-[10px] max-w-[200px]">Click any standard manual on the left index to inspect complete procedural rules and download training handbooks.</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
