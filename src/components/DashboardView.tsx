import { useState } from 'react';
import { 
  Rocket, 
  AppWindow, 
  Bug, 
  CheckCircle2, 
  Sparkles, 
  Zap, 
  Grid, 
  ArrowRight, 
  CalendarDays, 
  Users, 
  UserCheck, 
  HelpCircle, 
  HardDrive, 
  BarChart, 
  FileText, 
  BookOpen, 
  Video,
  ExternalLink,
  Plus,
  RefreshCw,
  MoreVertical,
  ChevronRight
} from 'lucide-react';
import { Project, Ticket, SOP, Update } from '../types';
import { HERO_BACKGROUND_URL } from '../data/mockData';

interface DashboardViewProps {
  projects: Project[];
  tickets: Ticket[];
  sops: SOP[];
  updates: Update[];
  onOpenNewProject: () => void;
  onOpenNewSupport: () => void;
  setActiveTab: (tab: string) => void;
  onLaunchQuickApp: (appId: string) => void;
  onSelectSOP: (sop: SOP) => void;
  onSelectUpdate: (update: Update) => void;
}

export default function DashboardView({
  projects,
  tickets,
  sops,
  updates,
  onOpenNewProject,
  onOpenNewSupport,
  setActiveTab,
  onLaunchQuickApp,
  onSelectSOP,
  onSelectUpdate
}: DashboardViewProps) {
  const [refreshing, setRefreshing] = useState(false);

  // Compute live statistics based on state
  const activeProjectsCount = projects.filter(p => p.status === 'In Progress').length;
  const planningCount = projects.filter(p => p.status === 'Planning').length;
  const completedCount = projects.filter(p => p.status === 'Completed').length;
  const openTicketsCount = tickets.filter(t => t.status !== 'Resolved').length;

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 800);
  };

  // Get status badge styling
  const getStatusBadge = (status: Project['status']) => {
    switch (status) {
      case 'In Progress':
        return 'bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-[10px] font-semibold rounded px-2.5 py-0.5 uppercase tracking-wider';
      case 'Completed':
        return 'bg-[#107c10]/10 text-[#107c10] text-[10px] font-semibold rounded px-2.5 py-0.5 uppercase tracking-wider';
      case 'Planning':
        return 'bg-blue-100 text-blue-800 text-[10px] font-semibold rounded px-2.5 py-0.5 uppercase tracking-wider';
      case 'On Hold':
        return 'bg-amber-100 text-amber-800 text-[10px] font-semibold rounded px-2.5 py-0.5 uppercase tracking-wider';
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* 1. Hero Section */}
      <section className="relative rounded overflow-hidden h-[360px] flex items-center p-6 sm:p-12 shadow-sm border border-[#edebe9]">
        <div className="absolute inset-0 z-0">
          <div 
            className="w-full h-full bg-cover bg-center transition-transform duration-700 hover:scale-105"
            style={{ backgroundImage: `url(${HERO_BACKGROUND_URL})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#002d50] via-[#004d80]/90 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-3xl text-white space-y-5">
          <h2 className="text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-white">
            Welcome to the Lotus Beta Analytics Business Solutions Hub
          </h2>
          <p className="text-sm sm:text-base opacity-90 font-medium max-w-2xl">
            Empowering our organization through innovative Power Platform and integrated AI Business Solutions.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={onOpenNewSupport}
              className="px-5 py-2.5 bg-[var(--color-primary)] hover:bg-[var(--color-secondary)] text-white rounded font-bold text-xs shadow-sm transition-all active:scale-95 cursor-pointer"
            >
              Request Support
            </button>
            <button
              onClick={onOpenNewProject}
              className="px-5 py-2.5 bg-white text-[var(--color-primary)] hover:bg-[#f3f2f1] rounded font-bold text-xs border border-[#edebe9] shadow-sm transition-all active:scale-95 cursor-pointer"
            >
              Submit Project
            </button>
            <button
              onClick={() => setActiveTab('metrics')}
              className="px-5 py-2.5 bg-white/15 hover:bg-white/25 text-white border border-white/20 backdrop-blur-md rounded font-bold text-xs transition-all active:scale-95 cursor-pointer"
            >
              View Dashboard
            </button>
          </div>
        </div>
      </section>

      {/* 2. KPIs / Team Dashboard */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Card 1: Active Projects */}
        <div className="bg-white p-6 rounded shadow-sm border border-[#edebe9] flex items-center gap-4 hover:shadow transition-all">
          <div className="w-12 h-12 bg-[var(--color-primary)]/10 text-[var(--color-primary)] rounded flex items-center justify-center">
            <Rocket className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] text-[#605e5c] font-semibold uppercase tracking-wider">Active Projects</p>
            <h3 className="text-2xl font-semibold text-[#323130] mt-1">{activeProjectsCount}</h3>
          </div>
        </div>

        {/* Card 2: Apps in Production */}
        <div className="bg-white p-6 rounded shadow-sm border border-[#edebe9] flex items-center gap-4 hover:shadow transition-all">
          <div className="w-12 h-12 bg-[#f3f2f1] text-[#323130] rounded flex items-center justify-center">
            <AppWindow className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] text-[#605e5c] font-semibold uppercase tracking-wider">Apps in Production</p>
            <h3 className="text-2xl font-semibold text-[#323130] mt-1">{planningCount + completedCount + 10}</h3>
          </div>
        </div>

        {/* Card 3: Open Support Tickets */}
        <div className="bg-white p-6 rounded shadow-sm border border-[#edebe9] flex items-center gap-4 hover:shadow border-l-4 border-l-[#a4262c] transition-all">
          <div className="w-12 h-12 bg-red-50 text-[#a4262c] rounded flex items-center justify-center">
            <Bug className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] text-[#605e5c] font-semibold uppercase tracking-wider">Open Support</p>
            <h3 className="text-2xl font-semibold text-[#a4262c] mt-1">{openTicketsCount}</h3>
          </div>
        </div>

        {/* Card 4: Completed Solutions */}
        <div className="bg-white p-6 rounded shadow-sm border border-[#edebe9] flex items-center gap-4 hover:shadow transition-all">
          <div className="w-12 h-12 bg-green-50 text-[#107c10] rounded flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] text-[#605e5c] font-semibold uppercase tracking-wider">Completed Apps</p>
            <h3 className="text-2xl font-semibold text-[#323130] mt-1">{completedCount + 40}</h3>
          </div>
        </div>
      </section>

      {/* 3. Main Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Project Portfolio & Power Platform AI Center */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Project Portfolio */}
          <section className="bg-white rounded shadow-sm border border-[#edebe9] overflow-hidden">
            <div className="px-6 py-4 border-b border-[#edebe9] flex justify-between items-center">
              <h3 className="font-semibold text-base text-[#323130]">Project Portfolio</h3>
              <button 
                onClick={() => setActiveTab('projects')}
                className="text-xs font-semibold text-[var(--color-primary)] hover:underline flex items-center gap-1 cursor-pointer"
              >
                View All <ChevronRight className="w-3 h-3" />
              </button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-[#f3f2f1] text-[10px] font-semibold text-[#605e5c] uppercase tracking-wider border-b border-[#edebe9]">
                  <tr>
                    <th className="px-6 py-3">Project Name</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3">Owner</th>
                    <th className="px-6 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#edebe9]">
                  {projects.slice(0, 3).map((p) => (
                    <tr key={p.id} className="hover:bg-[#f3f2f1]/50 transition-colors group">
                      <td className="px-6 py-4 font-semibold text-xs text-[#323130]">
                        {p.name}
                      </td>
                      <td className="px-6 py-4">
                        <span className={getStatusBadge(p.status)}>
                          {p.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-xs font-medium text-[#605e5c]">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded bg-[var(--color-primary)]/10 text-[var(--color-primary)] font-bold text-[9px] flex items-center justify-center">
                            {p.ownerInitials}
                          </div>
                          <span>{p.owner}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button 
                          onClick={() => setActiveTab('projects')}
                          className="p-1.5 text-gray-400 hover:text-[var(--color-primary)] rounded hover:bg-gray-100"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Power Platform & AI Center */}
          <section className="space-y-4">
            <h3 className="font-semibold text-base text-[#323130] px-1">Power Platform &amp; AI Center</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              {/* AI Hub */}
              <div 
                onClick={() => setActiveTab('dashboard')}
                className="bg-gradient-to-br from-[#002d50] to-[#0078d4] text-white p-6 rounded flex flex-col justify-between h-48 border border-[#edebe9] group cursor-pointer hover:shadow-lg transition-all relative overflow-hidden"
              >
                <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:opacity-20 transition-all text-white">
                  <Sparkles className="w-32 h-32" />
                </div>
                <div>
                  <div className="w-10 h-10 bg-white/10 rounded flex items-center justify-center text-white mb-4">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <h4 className="font-semibold text-sm mb-1 text-white">AI Hub</h4>
                  <p className="text-xs text-white/90">Custom Copilot solutions for enterprise workflows.</p>
                </div>
                <span className="font-semibold text-xs flex items-center gap-1 hover:gap-2 transition-all text-white">
                  Explore <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>

              {/* Power Automate */}
              <div 
                onClick={() => {
                  alert('Launching Power Automate Flow Editor in a secure browser sandbox...');
                }}
                className="bg-white p-6 rounded flex flex-col justify-between h-48 border border-[#edebe9] hover:border-[#107c10] group cursor-pointer hover:shadow-sm transition-all"
              >
                <div>
                  <div className="w-10 h-10 bg-[#107c10]/10 rounded flex items-center justify-center text-[#107c10] mb-4">
                    <Zap className="w-5 h-5" />
                  </div>
                  <h4 className="font-semibold text-sm text-[#323130] mb-1">Power Automate</h4>
                  <p className="text-xs text-[#605e5c] leading-relaxed">Streamline repetitive tasks with intelligent triggers.</p>
                </div>
                <span className="text-[#107c10] font-semibold text-xs flex items-center gap-1">
                  Launch <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </div>

              {/* Power Apps */}
              <div 
                onClick={onOpenNewProject}
                className="bg-white p-6 rounded flex flex-col justify-between h-48 border border-[#edebe9] hover:border-[#5c2d91] group cursor-pointer hover:shadow-sm transition-all"
              >
                <div>
                  <div className="w-10 h-10 bg-[#5c2d91]/10 rounded flex items-center justify-center text-[#5c2d91] mb-4">
                    <Grid className="w-5 h-5" />
                  </div>
                  <h4 className="font-semibold text-sm text-[#323130] mb-1">Power Apps</h4>
                  <p className="text-xs text-[#605e5c] leading-relaxed">Rapid low-code custom database forms platform.</p>
                </div>
                <span className="text-[#5c2d91] font-semibold text-xs flex items-center gap-1">
                  Build <Plus className="w-3.5 h-3.5" />
                </span>
              </div>

            </div>
          </section>

        </div>

        {/* Right Column: Quick Launcher, Knowledge Center, Updates */}
        <div className="space-y-8">
          
          {/* Quick Launcher Grid */}
          <section className="bg-white p-6 rounded shadow-sm border border-[#edebe9]">
            <h3 className="font-semibold text-[#323130] text-sm mb-4">Quick Launcher</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { id: 'leave', label: 'Leave MGMT', icon: CalendarDays, color: 'text-indigo-600 bg-indigo-50' },
                { id: 'visitors', label: 'Visitors', icon: Users, color: 'text-amber-600 bg-amber-50' },
                { id: 'approvals', label: 'Approvals', icon: UserCheck, color: 'text-emerald-600 bg-emerald-50' },
                { id: 'helpdesk', label: 'Helpdesk', icon: HelpCircle, color: 'text-purple-600 bg-purple-50' },
                { id: 'assets', label: 'Assets', icon: HardDrive, color: 'text-rose-600 bg-rose-50' },
                { id: 'reports', label: 'Reports', icon: BarChart, color: 'text-blue-600 bg-blue-50' }
              ].map(item => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => onLaunchQuickApp(item.id)}
                    className="p-4 bg-white hover:bg-[#f3f2f1] rounded transition-all group flex flex-col items-center text-center cursor-pointer border border-[#edebe9] active:scale-95"
                  >
                    <div className={`p-2 rounded ${item.color} mb-2 transition-transform group-hover:scale-110`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] font-semibold text-[#323130]">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Knowledge Center */}
          <section className="bg-white p-6 rounded border border-[#edebe9] shadow-sm">
            <h3 className="font-semibold text-sm text-[#323130] mb-4">Knowledge Center</h3>
            <div className="space-y-1.5">
              {sops.map((sop) => {
                const isSOP = sop.category === 'Standard Operating Procedures';
                const isGuide = sop.category === 'User Training Guides';
                
                let Icon = BookOpen;
                if (isSOP) Icon = FileText;
                if (isGuide) Icon = BookOpen;
                if (sop.category === 'Video Walkthroughs') Icon = Video;

                return (
                  <button
                    key={sop.id}
                    onClick={() => onSelectSOP(sop)}
                    className="w-full flex items-center justify-between p-2 hover:bg-[#f3f2f1] rounded transition-all group text-left cursor-pointer border border-transparent hover:border-[#edebe9]"
                  >
                    <span className="flex items-center gap-3 text-xs font-semibold text-[#323130]">
                      <span className="p-1.5 rounded bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
                        <Icon className="w-3.5 h-3.5" />
                      </span>
                      {sop.title}
                    </span>
                    <ChevronRight className="w-4 h-4 text-[var(--color-primary)] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                );
              })}
            </div>
          </section>

          {/* Latest Updates */}
          <section className="space-y-4">
            <div className="flex justify-between items-center px-1">
              <h3 className="font-semibold text-sm text-[#323130]">Latest Updates</h3>
              <button 
                onClick={handleRefresh}
                className={`p-1.5 hover:bg-[#edebe9] rounded text-gray-500 hover:text-[var(--color-primary)] transition-all cursor-pointer ${refreshing ? 'animate-spin' : ''}`}
                title="Refresh news feed"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              {updates.map((update) => (
                <article 
                  key={update.id}
                  onClick={() => onSelectUpdate(update)}
                  className="bg-white p-3 rounded border border-[#edebe9] hover:border-[var(--color-primary)] hover:shadow transition-all group cursor-pointer flex gap-3.5"
                >
                  <div className="w-16 h-16 rounded bg-[#f3f2f1] overflow-hidden shrink-0">
                    <img 
                      src={update.image} 
                      alt={update.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex-1 space-y-1">
                    <span className="text-[9px] font-bold text-[var(--color-primary)] uppercase tracking-wider">
                      {update.category}
                    </span>
                    <h4 className="text-xs font-semibold text-[#323130] group-hover:text-[var(--color-primary)] transition-colors leading-snug">
                      {update.title}
                    </h4>
                    <p className="text-[10px] text-[#605e5c] line-clamp-2 leading-relaxed">
                      {update.snippet}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>

        </div>

      </div>

    </div>
  );
}
