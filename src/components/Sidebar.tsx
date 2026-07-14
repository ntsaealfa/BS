import { 
  LayoutDashboard, 
  FolderGit2, 
  TicketCheck, 
  BarChart3, 
  BookOpen, 
  Layers, 
  HelpCircle, 
  Settings, 
  PlusCircle 
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenNewProject: () => void;
  onOpenSettings: () => void;
}

export default function Sidebar({
  activeTab,
  setActiveTab,
  onOpenNewProject,
  onOpenSettings
}: SidebarProps) {
  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
      description: 'Hub Overview'
    },
    {
      id: 'projects',
      label: 'Active Projects',
      icon: FolderGit2,
      description: 'LBA Pipeline'
    },
    {
      id: 'tickets',
      label: 'Support Requests',
      icon: TicketCheck,
      description: 'Resolutions Panel'
    },
    {
      id: 'metrics',
      label: 'Metrics & Data',
      icon: BarChart3,
      description: 'Analytics Hub'
    },
    {
      id: 'sop',
      label: 'SOP Library',
      icon: BookOpen,
      description: 'Document Repository'
    }
  ];

  return (
    <aside className="hidden lg:flex flex-col fixed left-0 top-28 h-[calc(100vh-112px)] z-40 bg-[#f3f2f1] border-r border-[#edebe9] w-64 p-4 shrink-0 justify-between">
      <div className="space-y-6">
        {/* Solutions Hub Workspace Logo */}
        <div className="flex items-center gap-3 px-2 py-1">
          <div className="w-10 h-10 bg-[var(--color-primary)] rounded flex items-center justify-center text-white shadow-inner transition-transform hover:scale-105">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-semibold text-[#323130] text-sm leading-none">Solutions Hub</h2>
            <p className="font-sans text-[11px] text-[#605e5c] font-medium mt-1">LBA Enterprise</p>
          </div>
        </div>

        {/* Navigation Section */}
        <nav className="space-y-1">
          {menuItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded text-left transition-all group relative cursor-pointer ${
                  isActive
                    ? 'border-l-4 border-[var(--color-primary)] text-[var(--color-primary)] font-bold bg-[var(--color-primary)]/10 translate-x-1'
                    : 'text-[#605e5c] hover:bg-[#edebe9] hover:text-[#323130] border-l-4 border-transparent'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${
                  isActive ? 'text-[var(--color-primary)]' : 'text-[#605e5c] group-hover:text-[var(--color-primary)]'
                }`} />
                <div className="flex flex-col">
                  <span className="text-xs font-semibold">{item.label}</span>
                  <span className="text-[10px] text-[#605e5c] font-normal leading-none mt-0.5">
                    {item.description}
                  </span>
                </div>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Side Controls */}
      <div className="pt-4 border-t border-[#edebe9] space-y-2">
        {/* Prominent project creator button */}
        <button
          onClick={onOpenNewProject}
          className="w-full bg-[var(--color-primary)] hover:bg-[var(--color-secondary)] text-white py-2 px-4 rounded font-semibold text-xs flex items-center justify-center gap-2 shadow transition-all active:scale-95 cursor-pointer"
        >
          <PlusCircle className="w-4 h-4 text-white" />
          Submit Project
        </button>

        {/* Helpdesk navigation option */}
        <button
          onClick={() => setActiveTab('tickets')}
          className={`w-full flex items-center gap-3 px-4 py-2 rounded text-left transition-all text-xs font-semibold cursor-pointer ${
            activeTab === 'tickets'
              ? 'text-[var(--color-primary)] bg-[var(--color-primary)]/10'
              : 'text-[#605e5c] hover:bg-[#edebe9]'
          }`}
        >
          <HelpCircle className="w-4 h-4 text-[var(--color-primary)]" />
          <span>Helpdesk Portal</span>
        </button>

        {/* Settings button */}
        <button
          onClick={onOpenSettings}
          className="w-full flex items-center gap-3 px-4 py-2 rounded text-left transition-all text-xs font-semibold text-[#605e5c] hover:bg-[#edebe9] cursor-pointer"
        >
          <Settings className="w-4 h-4 text-[var(--color-primary)]" />
          <span>Portal Settings</span>
        </button>
      </div>
    </aside>
  );
}
