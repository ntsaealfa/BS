import { useState } from 'react';
import { LayoutGrid, Search, Bell, HelpCircle, Settings, X, Check } from 'lucide-react';
import { PROFILE_AVATAR_URL } from '../data/mockData';

interface HeaderProps {
  searchText: string;
  setSearchText: (text: string) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenSettings: () => void;
  onOpenNewProject: () => void;
  onOpenNewSupport: () => void;
}

export default function Header({
  searchText,
  setSearchText,
  activeTab,
  setActiveTab,
  onOpenSettings,
  onOpenNewProject,
  onOpenNewSupport
}: HeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: '1', text: 'New Project HR Automation Flow was updated', read: false, time: '2h ago' },
    { id: '2', text: 'Critical Ticket TKT-101 created: Flow failing', read: false, time: '3h ago' },
    { id: '3', text: 'Welcome to Lotus Beta Analytics Solutions Hub!', read: true, time: '1d ago' }
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  return (
    <header className="sticky top-0 z-50 w-full shrink-0 flex flex-col">
      
      {/* 1. Office 365 Global Bar */}
      <div className="h-12 bg-[var(--color-primary)] flex items-center px-6 justify-between text-white shadow-sm">
        
        {/* Left: 9-Dot Launcher & Portal Branding */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className="p-1.5 hover:bg-white/10 rounded transition-colors cursor-pointer flex flex-wrap w-6.5 h-6.5 gap-0.5 items-center justify-center opacity-90"
            title="App Launcher"
          >
            <div className="w-1.5 h-1.5 bg-white rounded-xs"></div>
            <div className="w-1.5 h-1.5 bg-white rounded-xs"></div>
            <div className="w-1.5 h-1.5 bg-white rounded-xs"></div>
            <div className="w-1.5 h-1.5 bg-white rounded-xs"></div>
            <div className="w-1.5 h-1.5 bg-white rounded-xs"></div>
            <div className="w-1.5 h-1.5 bg-white rounded-xs"></div>
            <div className="w-1.5 h-1.5 bg-white rounded-xs"></div>
            <div className="w-1.5 h-1.5 bg-white rounded-xs"></div>
            <div className="w-1.5 h-1.5 bg-white rounded-xs"></div>
          </button>
          
          <button 
            onClick={() => setActiveTab('dashboard')}
            className="text-white font-semibold text-base tracking-wide hover:opacity-90 transition-opacity"
          >
            SharePoint
          </button>
        </div>

        {/* Middle: Integrated SharePoint Search Bar */}
        <div className="flex-1 max-w-xl px-8 hidden sm:block">
          <div className="relative">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
              <Search className="w-4 h-4 text-white/80" />
            </div>
            <input
              type="text"
              placeholder="Search in SharePoint..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="w-full h-8 bg-white/15 text-white placeholder-white/60 border-0 rounded px-10 text-xs focus:bg-white focus:text-[#323130] focus:placeholder-[#605e5c] focus:outline-none focus:ring-1 focus:ring-white/20 transition-all"
            />
            {searchText && (
              <button 
                onClick={() => setSearchText('')} 
                className="absolute right-3 top-2 text-white/80 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Right: Notification dropdown, Settings, Support & User Account Avatar */}
        <div className="flex items-center gap-3">
          
          {/* Notification Menu */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-1.5 hover:bg-white/10 transition-colors rounded relative cursor-pointer"
              title="Notifications"
            >
              <Bell className="w-5 h-5 text-white" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white text-[#323130] rounded shadow-xl border border-[#edebe9] z-50 py-2 animate-in fade-in slide-in-from-top-1 duration-150">
                <div className="px-4 py-2 border-b border-[#edebe9] flex justify-between items-center bg-[#f3f2f1]">
                  <span className="font-semibold text-xs text-[#323130]">Notifications</span>
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllRead}
                      className="text-[10px] text-[var(--color-primary)] font-semibold hover:underline flex items-center gap-1"
                    >
                      <Check className="w-3.5 h-3.5" /> Mark all read
                    </button>
                  )}
                </div>

                <div className="max-h-60 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <p className="text-center text-xs text-[#605e5c] py-6">No notifications</p>
                  ) : (
                    notifications.map(n => (
                      <div
                        key={n.id}
                        className={`px-4 py-2.5 hover:bg-[#f3f2f1] transition-colors border-b border-[#edebe9] last:border-b-0 flex gap-2 items-start ${
                          !n.read ? 'bg-[#f3f2f1]/40' : ''
                        }`}
                      >
                        <div className="flex-1">
                          <p className="text-xs text-[#323130] leading-tight font-medium">{n.text}</p>
                          <span className="text-[10px] text-[#605e5c] mt-0.5 block">{n.time}</span>
                        </div>
                        <button
                          onClick={() => deleteNotification(n.id)}
                          className="text-[#a19f9d] hover:text-[#a4262c] p-0.5 rounded hover:bg-gray-100"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Help shortcuts */}
          <button
            onClick={onOpenNewSupport}
            className="p-1.5 hover:bg-white/10 transition-colors rounded cursor-pointer"
            title="Request Support"
          >
            <HelpCircle className="w-5 h-5 text-white" />
          </button>

          {/* Portal Settings shortcut */}
          <button
            onClick={onOpenSettings}
            className="p-1.5 hover:bg-white/10 transition-colors rounded cursor-pointer"
            title="Portal Settings"
          >
            <Settings className="w-5 h-5 text-white" />
          </button>

          {/* User Account avatar badge */}
          <div className="flex items-center gap-2 border-l border-white/20 pl-3">
            <img
              src={PROFILE_AVATAR_URL}
              alt="JD"
              className="w-8 h-8 rounded-full border border-white/30 object-cover hover:ring-2 hover:ring-white/50 transition-all cursor-pointer"
              title="Alfa Executive (ntsaealfa@gmail.com)"
            />
          </div>

        </div>
      </div>

      {/* 2. Site Header */}
      <div className="h-16 bg-white border-b border-[#edebe9] flex items-center px-6 justify-between">
        
        {/* Left: SharePoint Site Logo, Title & horizontal navigation tabs */}
        <div className="flex items-center gap-6">
          <div className="w-10 h-10 bg-[var(--color-primary)] rounded flex items-center justify-center text-white font-extrabold text-lg shadow-sm">
            L
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight text-[#323130]">Lotus Beta Analytics</h1>
            <p className="text-[10px] text-[#605e5c] font-medium uppercase tracking-wide">Business Solutions Hub</p>
          </div>

          {/* Horizontal navigation tabs (Desktop) */}
          <nav className="hidden lg:flex items-center ml-8 text-xs font-semibold gap-1 self-stretch">
            {[
              { id: 'dashboard', label: 'Home' },
              { id: 'projects', label: 'Active Projects' },
              { id: 'tickets', label: 'Support Center' },
              { id: 'metrics', label: 'System Adoption' },
              { id: 'sop', label: 'SOP Library' }
            ].map(item => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`h-16 px-4 flex items-center border-b-2 transition-all cursor-pointer relative ${
                    isActive
                      ? 'border-[var(--color-primary)] text-[var(--color-primary)] font-bold'
                      : 'border-transparent text-[#323130] hover:text-[var(--color-primary)] hover:border-gray-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right side Actions: Submit project button inside Site Header context */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenNewProject}
            className="bg-[var(--color-primary)] hover:bg-[var(--color-secondary)] text-white text-xs font-bold px-4 py-2 rounded shadow-sm transition-all active:scale-95 cursor-pointer"
          >
            Submit Project
          </button>
        </div>

      </div>

    </header>
  );
}
