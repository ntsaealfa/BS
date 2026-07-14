import { X, Settings, User, Bell, CheckSquare, Sparkles, Database } from 'lucide-react';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  brandHue: string;
  setBrandHue: (hue: string) => void;
  compactView: boolean;
  setCompactView: (compact: boolean) => void;
  notificationsEnabled: boolean;
  setNotificationsEnabled: (enabled: boolean) => void;
}

export default function SettingsPanel({
  isOpen,
  onClose,
  brandHue,
  setBrandHue,
  compactView,
  setCompactView,
  notificationsEnabled,
  setNotificationsEnabled
}: SettingsPanelProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-xs">
      <div className="absolute inset-0 overflow-hidden">
        {/* Click outer to close */}
        <div className="absolute inset-0" onClick={onClose} />

            <div className="w-screen max-w-md bg-white rounded-none shadow-2xl border-l border-[#edebe9] flex flex-col justify-between overflow-hidden animate-in slide-in-from-right duration-300">
              
              {/* Header */}
              <div className="px-6 py-5 bg-[var(--color-primary)] text-white flex justify-between items-center">
                <div className="flex items-center gap-2.5">
                  <Settings className="w-5 h-5 text-white/90" />
                  <div>
                    <h3 className="font-semibold text-base leading-none">Intranet Configuration Panel</h3>
                    <p className="text-[10px] text-white/80 mt-1">Configure workspace styles and telemetry settings</p>
                  </div>
                </div>
                <button 
                  onClick={onClose}
                  className="p-1 hover:bg-white/10 rounded-full transition-colors text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Config List */}
              <div className="flex-1 p-6 space-y-6 overflow-y-auto bg-[#f3f2f1]">
                
                {/* Profile card */}
                <div className="p-4 bg-white rounded border border-[#edebe9] space-y-3 shadow-sm">
                  <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest block">Active Telemetry Credentials</span>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[var(--color-primary)] text-white font-extrabold text-sm rounded-full flex items-center justify-center">
                      AE
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[#323130]">Alfa Executive</h4>
                      <p className="text-[10px] text-gray-500">ntsaealfa@gmail.com</p>
                    </div>
                  </div>
                  <div className="text-[10px] text-gray-500 font-medium pt-2 border-t border-[#edebe9] flex justify-between">
                    <span>Tenant License: Enterprise Active</span>
                    <span className="text-[#107c10] font-bold">● Admin Mode</span>
                  </div>
                </div>

                {/* Theme Settings */}
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-[#323130] uppercase tracking-wider flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[var(--color-primary)]" /> Portal Theme Styling
                  </h4>

                  <div className="bg-white p-4 rounded border border-[#edebe9] space-y-4 text-xs text-[#605e5c]">
                    {/* Brand Hue Slider */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-semibold">Brand Highlight Tint</span>
                        <span className="font-mono text-[10px] font-bold text-[var(--color-primary)]">
                          {brandHue === 'purple' ? 'Plum Purple (#8c33b3)' : brandHue === 'blue' ? 'Steel Blue (#2563eb)' : 'Forest Green (#16a34a)'}
                        </span>
                      </div>
                      <div className="flex gap-2">
                        {[
                          { id: 'purple', label: 'Plum Purple', color: 'bg-[#8c33b3]' },
                          { id: 'blue', label: 'Steel Blue', color: 'bg-blue-600' },
                          { id: 'green', label: 'Forest Green', color: 'bg-green-600' }
                        ].map(hue => (
                          <button
                            key={hue.id}
                            onClick={() => setBrandHue(hue.id)}
                            className={`flex-1 py-1.5 rounded border text-[10px] font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                              brandHue === hue.id 
                                ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)]' 
                                : 'bg-[#f3f2f1] hover:bg-[#edebe9] text-[#605e5c]'
                            }`}
                          >
                            <span className={`w-2 h-2 rounded-full ${hue.color}`} />
                            {hue.label.split(' ')[0]}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Compact Grid Switch */}
                    <div className="flex justify-between items-center pt-2">
                      <div>
                        <span className="font-semibold block">Compact View Mode</span>
                        <span className="text-[10px] text-gray-400">Increase density in workspace logs</span>
                      </div>
                      <button
                        onClick={() => setCompactView(!compactView)}
                        className={`w-10 h-6 flex items-center rounded-full p-0.5 transition-all duration-300 cursor-pointer ${
                          compactView ? 'bg-[var(--color-primary)]' : 'bg-gray-300'
                        }`}
                      >
                        <span className={`w-5 h-5 rounded-full bg-white shadow transform transition-all duration-300 ${
                          compactView ? 'translate-x-4' : 'translate-x-0'
                        }`} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Service & Integration Alerts */}
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-[#323130] uppercase tracking-wider flex items-center gap-2">
                    <Bell className="w-4 h-4 text-[var(--color-primary)]" /> System Notification Triggers
                  </h4>

                  <div className="bg-white p-4 rounded border border-[#edebe9] space-y-4 text-xs text-[#605e5c]">
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="font-semibold block">Push Sound Chimes</span>
                        <span className="text-[10px] text-gray-400">Chime when new tickets fail</span>
                      </div>
                      <button
                        onClick={() => setNotificationsEnabled(!notificationsEnabled)}
                        className={`w-10 h-6 flex items-center rounded-full p-0.5 transition-all duration-300 cursor-pointer ${
                          notificationsEnabled ? 'bg-[var(--color-primary)]' : 'bg-gray-300'
                        }`}
                      >
                        <span className={`w-5 h-5 rounded-full bg-white shadow transform transition-all duration-300 ${
                          notificationsEnabled ? 'translate-x-4' : 'translate-x-0'
                        }`} />
                      </button>
                    </div>
                  </div>
                </div>

              </div>

              {/* Footer */}
              <div className="px-6 py-4 bg-white border-t border-[#edebe9] flex justify-between items-center text-xs">
                <span className="text-gray-400 font-mono">Build Version 2.4.1</span>
                <button 
                  onClick={onClose}
                  className="px-5 py-2 bg-[var(--color-primary)] text-white rounded font-bold hover:bg-[var(--color-secondary)] cursor-pointer"
                >
                  Save Settings
                </button>
              </div>

            </div>
          </div>
        </div>
  );
}
