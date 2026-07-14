import { useState } from 'react';
import { Globe, Share2, HelpCircle, X, ChevronRight, Download } from 'lucide-react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import DashboardView from './components/DashboardView';
import ProjectsView from './components/ProjectsView';
import SupportView from './components/SupportView';
import MetricsView from './components/MetricsView';
import SOPView from './components/SOPView';
import SettingsPanel from './components/SettingsPanel';
import { 
  SubmitProjectModal, 
  RequestSupportModal, 
  QuickLaunchModal 
} from './components/Modals';

import { 
  INITIAL_PROJECTS, 
  INITIAL_TICKETS, 
  INITIAL_SOPS, 
  INITIAL_UPDATES 
} from './data/mockData';
import { Project, Ticket, SOP, Update } from './types';

export default function App() {
  // Navigation & Primary Page View
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [searchText, setSearchText] = useState<string>('');

  // Collections States
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [tickets, setTickets] = useState<Ticket[]>(INITIAL_TICKETS);
  const [sops] = useState<SOP[]>(INITIAL_SOPS);
  const [updates] = useState<Update[]>(INITIAL_UPDATES);

  // Modal flag states
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [isSupportModalOpen, setIsSupportModalOpen] = useState(false);
  const [quickAppId, setQuickAppId] = useState<string | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Selected Detail views (for modals)
  const [selectedSop, setSelectedSop] = useState<SOP | null>(null);
  const [selectedUpdate, setSelectedUpdate] = useState<Update | null>(null);

  // Custom styling settings states
  const [brandHue, setBrandHue] = useState<string>('blue'); // 'purple' | 'blue' | 'green'
  const [compactView, setCompactView] = useState<boolean>(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState<boolean>(true);

  // Submit Project Handler
  const handleSubmitProject = (newProj: Omit<Project, 'id' | 'ownerInitials' | 'progress' | 'dateCreated'>) => {
    const nextId = `PRJ-0${projects.length + 1}`;
    const initials = newProj.owner
      .split(' ')
      .map((name) => name[0])
      .join('')
      .toUpperCase();

    const createdProject: Project = {
      ...newProj,
      id: nextId,
      ownerInitials: initials,
      progress: newProj.status === 'Completed' ? 100 : 0,
      dateCreated: new Date().toISOString().split('T')[0]
    };

    setProjects([createdProject, ...projects]);
  };

  // Update Project Status Handler
  const handleUpdateProjectStatus = (id: string, status: Project['status']) => {
    setProjects(prev =>
      prev.map(p => {
        if (p.id === id) {
          return { 
            ...p, 
            status, 
            progress: status === 'Completed' ? 100 : p.progress 
          };
        }
        return p;
      })
    );
  };

  // Submit Support Ticket Handler
  const handleRequestSupport = (newTicket: Omit<Ticket, 'id' | 'status' | 'dateCreated'>) => {
    const nextId = `TKT-${100 + tickets.length + 1}`;
    
    const createdTicket: Ticket = {
      ...newTicket,
      id: nextId,
      status: 'Open',
      dateCreated: new Date().toISOString().split('T')[0]
    };

    setTickets([createdTicket, ...tickets]);
  };

  // Update Ticket Status Handler
  const handleUpdateTicketStatus = (id: string, status: Ticket['status']) => {
    setTickets(prev =>
      prev.map(t => (t.id === id ? { ...t, status } : t))
    );
  };

  // Delete Support Ticket Handler
  const handleDeleteTicket = (id: string) => {
    setTickets(prev => prev.filter(t => t.id !== id));
  };

  // Handler to navigate and open SOP details from Home Dashboard
  const handleSelectSOP = (sop: SOP) => {
    setSelectedSop(sop);
    setActiveTab('sop');
  };

  // Set standard accent theme colors based on Settings brandHue
  const getBrandHueClass = () => {
    switch (brandHue) {
      case 'blue': return '[--color-primary:#0078d4] [--color-secondary:#005a9e]';
      case 'green': return '[--color-primary:#107c10] [--color-secondary:#0b5a0b]';
      case 'purple': return '[--color-primary:#5c2d91] [--color-secondary:#4a2475]';
      default: return '[--color-primary:#0078d4] [--color-secondary:#005a9e]';
    }
  };

  return (
    <div className={`min-h-screen flex flex-col bg-[#f3f2f1] font-sans antialiased text-[#323130] ${getBrandHueClass()}`}>
      
      {/* Dynamic Navigation Header */}
      <Header
        searchText={searchText}
        setSearchText={setSearchText}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenNewProject={() => setIsProjectModalOpen(true)}
        onOpenNewSupport={() => setIsSupportModalOpen(true)}
      />

      {/* Main Structural Grid */}
      <div className="flex-1 max-w-[1440px] w-full mx-auto relative flex">
        
        {/* Left Side Navigation (Hidden on mobile) */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onOpenNewProject={() => setIsProjectModalOpen(true)}
          onOpenSettings={() => setIsSettingsOpen(true)}
        />

        {/* Core View Container (Indents to account for Sidebar) */}
        <main className="flex-1 lg:ml-64 p-6 sm:p-8 min-w-0">
          
          {/* Active Router Tab */}
          {activeTab === 'dashboard' && (
            <DashboardView
              projects={projects}
              tickets={tickets}
              sops={sops}
              updates={updates}
              onOpenNewProject={() => setIsProjectModalOpen(true)}
              onOpenNewSupport={() => setIsSupportModalOpen(true)}
              setActiveTab={setActiveTab}
              onLaunchQuickApp={(appId) => setQuickAppId(appId)}
              onSelectSOP={handleSelectSOP}
              onSelectUpdate={(update) => setSelectedUpdate(update)}
            />
          )}

          {activeTab === 'projects' && (
            <ProjectsView
              projects={projects}
              onOpenNewProject={() => setIsProjectModalOpen(true)}
              onUpdateProjectStatus={handleUpdateProjectStatus}
            />
          )}

          {activeTab === 'tickets' && (
            <SupportView
              tickets={tickets}
              onOpenNewSupport={() => setIsSupportModalOpen(true)}
              onUpdateTicketStatus={handleUpdateTicketStatus}
              onDeleteTicket={handleDeleteTicket}
            />
          )}

          {activeTab === 'metrics' && (
            <MetricsView />
          )}

          {activeTab === 'sop' && (
            <SOPView
              sops={sops}
              selectedSopFromDashboard={selectedSop}
              clearSelectedSop={() => setSelectedSop(null)}
            />
          )}

        </main>
      </div>

      {/* Corporate Footer */}
      <footer className="w-full bg-white py-6 px-8 mt-auto flex flex-col md:flex-row justify-between items-center gap-4 border-t border-[#edebe9] z-10 text-[11px] text-[#605e5c]">
        <div className="flex flex-col items-center md:items-start gap-0.5">
          <span className="font-semibold text-[#323130] text-xs">LBA Business Solutions Hub</span>
          <p className="text-gray-500">© 2026 Lotus Beta Analytics. All rights reserved.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-6 font-medium">
          <button onClick={() => alert('Opening Privacy Policy compliance document...')} className="hover:text-[var(--color-primary)] hover:underline">Privacy &amp; Cookies</button>
          <button onClick={() => alert('Opening Terms of Service terms and conditions...')} className="hover:text-[var(--color-primary)] hover:underline">Terms of Use</button>
          <button onClick={() => setActiveTab('tickets')} className="hover:text-[var(--color-primary)] hover:underline">Contact Support</button>
          <button onClick={() => alert('Accessing secure LDAP company directory...')} className="hover:text-[var(--color-primary)] hover:underline">Internal Directory</button>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            System Status: <span className="text-[#107c10] font-semibold">Healthy</span>
            <span className="w-2 h-2 rounded-full bg-[#107c10]" />
          </span>
          <div className="flex gap-1 border-l border-[#edebe9] pl-3">
            <button onClick={() => alert('Toggling default browser locale setting...')} className="p-1.5 hover:bg-[#f3f2f1] rounded text-[#605e5c] hover:text-[var(--color-primary)] transition-all cursor-pointer" title="Locale Setting">
              <Globe className="w-4 h-4" />
            </button>
            <button onClick={() => alert('Shareable link copied to clipboard!')} className="p-1.5 hover:bg-[#f3f2f1] rounded text-[#605e5c] hover:text-[var(--color-primary)] transition-all cursor-pointer" title="Share Portal Link">
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </footer>

      {/* -------------------- OVERLAYS & DIALOGS -------------------- */}

      {/* 1. Submit Project Dialog */}
      <SubmitProjectModal
        isOpen={isProjectModalOpen}
        onClose={() => setIsProjectModalOpen(false)}
        onSubmit={handleSubmitProject}
      />

      {/* 2. Dispatch Support Dialog */}
      <RequestSupportModal
        isOpen={isSupportModalOpen}
        onClose={() => setIsSupportModalOpen(false)}
        onSubmit={handleRequestSupport}
      />

      {/* 3. Quick Launcher Micro-apps */}
      <QuickLaunchModal
        appId={quickAppId}
        onClose={() => setQuickAppId(null)}
      />

      {/* 4. Slides Configuration Settings Panel */}
      <SettingsPanel
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        brandHue={brandHue}
        setBrandHue={setBrandHue}
        compactView={compactView}
        setCompactView={setCompactView}
        notificationsEnabled={notificationsEnabled}
        setNotificationsEnabled={setNotificationsEnabled}
      />

      {/* 5. Clickable Updates Detail View Dialog */}
      {selectedUpdate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#e1dfdd] animate-in fade-in zoom-in-95 duration-200">
            <div className="relative h-48 bg-[#f3f2f1] overflow-hidden">
              <img src={selectedUpdate.image} alt={selectedUpdate.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <button 
                onClick={() => setSelectedUpdate(null)} 
                className="absolute top-4 right-4 p-2 bg-black/40 text-white rounded-full hover:bg-black/60 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-4 left-6 text-white">
                <span className="text-[9px] font-bold text-white uppercase tracking-wider bg-[var(--color-primary)] px-2.5 py-0.5 rounded">
                  {selectedUpdate.category}
                </span>
                <h3 className="font-semibold text-lg mt-1.5">{selectedUpdate.title}</h3>
              </div>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="flex justify-between items-center text-xs text-[#605e5c]">
                <span>By {selectedUpdate.author}</span>
                <span>Published {selectedUpdate.datePublished}</span>
              </div>
              <p className="text-xs text-[#323130] leading-relaxed">
                {selectedUpdate.description}
              </p>
            </div>
            
            <div className="px-6 py-4 bg-[#f3f2f1] border-t border-[#edebe9] flex justify-end">
              <button 
                onClick={() => setSelectedUpdate(null)} 
                className="px-5 py-2 bg-[var(--color-primary)] text-white rounded text-xs font-semibold hover:bg-[var(--color-secondary)] cursor-pointer"
              >
                Acknowledge Update
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
