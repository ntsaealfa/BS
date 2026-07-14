import React, { useState } from 'react';
import { X, Calendar, UserPlus, CheckCircle2, AlertTriangle, Cpu, HelpCircle, HardDrive, FileSpreadsheet, Check, Send } from 'lucide-react';
import { Project, Ticket } from '../types';

// Submit Project Modal
interface SubmitProjectProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (project: Omit<Project, 'id' | 'ownerInitials' | 'progress' | 'dateCreated'>) => void;
}

export function SubmitProjectModal({ isOpen, onClose, onSubmit }: SubmitProjectProps) {
  const [name, setName] = useState('');
  const [department, setDepartment] = useState('Operations');
  const [owner, setOwner] = useState('Alfa Executive');
  const [priority, setPriority] = useState<'Low' | 'Medium' | 'High'>('Medium');
  const [status, setStatus] = useState<'Planning' | 'In Progress' | 'On Hold'>('Planning');
  const [description, setDescription] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !description.trim()) return;
    onSubmit({ name, department, owner, priority, status, description });
    // Reset state
    setName('');
    setDescription('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#e1dfdd] animate-in fade-in zoom-in-95 duration-200">
        <div className="px-6 py-4 bg-[#32170d] text-white flex justify-between items-center">
          <div>
            <h3 className="font-display font-bold text-lg">Submit New Enterprise Project</h3>
            <p className="text-[11px] text-[#ffdbce]">Propose low-code and digital transformation solutions</p>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#504440] uppercase tracking-wider mb-1">Project Title *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Procurement Flow Automation"
              className="w-full border border-[#d5c3bd] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#8c33b3]"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#504440] uppercase tracking-wider mb-1">Department</label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full border border-[#d5c3bd] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#8c33b3] bg-white"
              >
                <option value="Operations">Operations</option>
                <option value="Human Resources">Human Resources</option>
                <option value="Finance">Finance</option>
                <option value="IT Support">IT Support</option>
                <option value="Legal">Legal</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#504440] uppercase tracking-wider mb-1">Owner Name</label>
              <input
                type="text"
                required
                value={owner}
                onChange={(e) => setOwner(e.target.value)}
                className="w-full border border-[#d5c3bd] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#8c33b3]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#504440] uppercase tracking-wider mb-1">Priority</label>
              <div className="flex gap-2">
                {(['Low', 'Medium', 'High'] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPriority(p)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                      priority === p
                        ? 'bg-[#32170d] text-white border-[#32170d]'
                        : 'border-[#d5c3bd] text-[#504440] hover:bg-[#f1edeb]'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#504440] uppercase tracking-wider mb-1">Initial Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                className="w-full border border-[#d5c3bd] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#8c33b3] bg-white"
              >
                <option value="Planning">Planning</option>
                <option value="In Progress">In Progress</option>
                <option value="On Hold">On Hold</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#504440] uppercase tracking-wider mb-1">Project Description & Scope *</label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detail the goals, trigger inputs, data connectors, and target audiences of this workflow."
              className="w-full border border-[#d5c3bd] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#8c33b3]"
            />
          </div>

          <div className="pt-2 flex justify-end gap-3 border-t border-[#e6e2e0]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-bold text-[#504440] hover:bg-[#f1edeb] rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-[#8c33b3] hover:bg-[#721199] text-white text-xs font-bold rounded-lg shadow-md transition-all active:scale-95"
            >
              Propose Pipeline
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Request Support Modal
interface RequestSupportProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (ticket: Omit<Ticket, 'id' | 'status' | 'dateCreated'>) => void;
}

export function RequestSupportModal({ isOpen, onClose, onSubmit }: RequestSupportProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'Power Apps' | 'Power Automate' | 'SharePoint' | 'AI Hub' | 'IT'>('Power Automate');
  const [priority, setPriority] = useState<'Low' | 'Medium' | 'High' | 'Critical'>('Medium');
  const [requester, setRequester] = useState('Emily Davis');
  const [description, setDescription] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;
    onSubmit({ title, category, priority, requester, description });
    // Reset state
    setTitle('');
    setDescription('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#e1dfdd] animate-in fade-in zoom-in-95 duration-200">
        <div className="px-6 py-4 bg-[#8c33b3] text-white flex justify-between items-center">
          <div>
            <h3 className="font-display font-bold text-lg">Request Tech Support</h3>
            <p className="text-[11px] text-[#f8d8ff]">Submit an enterprise helpdesk resolution ticket</p>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#504440] uppercase tracking-wider mb-1">Issue Subject / Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Trigger missing on vendor approval database"
              className="w-full border border-[#d5c3bd] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#8c33b3]"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#504440] uppercase tracking-wider mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full border border-[#d5c3bd] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#8c33b3] bg-white"
              >
                <option value="Power Automate">Power Automate</option>
                <option value="Power Apps">Power Apps</option>
                <option value="SharePoint">SharePoint</option>
                <option value="AI Hub">AI Hub</option>
                <option value="IT">IT Support</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#504440] uppercase tracking-wider mb-1">Your Name</label>
              <input
                type="text"
                required
                value={requester}
                onChange={(e) => setRequester(e.target.value)}
                className="w-full border border-[#d5c3bd] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#8c33b3]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#504440] uppercase tracking-wider mb-1">Severity / Priority</label>
            <div className="flex gap-2">
              {(['Low', 'Medium', 'High', 'Critical'] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriority(p)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                    priority === p
                      ? p === 'Critical'
                        ? 'bg-red-600 text-white border-red-600'
                        : 'bg-[#8c33b3] text-white border-[#8c33b3]'
                      : 'border-[#d5c3bd] text-[#504440] hover:bg-[#f1edeb]'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#504440] uppercase tracking-wider mb-1">Error Description & Reproduction steps *</label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What actions triggered the failure? Share error codes, API responses, or tenant IDs if known."
              className="w-full border border-[#d5c3bd] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#8c33b3]"
            />
          </div>

          <div className="pt-2 flex justify-end gap-3 border-t border-[#e6e2e0]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-bold text-[#504440] hover:bg-[#f1edeb] rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-[#8c33b3] hover:bg-[#721199] text-white text-xs font-bold rounded-lg shadow-md transition-all active:scale-95"
            >
              Dispatch Ticket
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Quick Launch App Modal
interface QuickLaunchProps {
  appId: string | null;
  onClose: () => void;
}

export function QuickLaunchModal({ appId, onClose }: QuickLaunchProps) {
  if (!appId) return null;

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [dateValue, setDateValue] = useState('');
  const [descValue, setDescValue] = useState('');

  const renderAppContent = () => {
    switch (appId) {
      case 'leave':
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-indigo-50 text-indigo-800 rounded-xl">
              <Calendar className="w-5 h-5 shrink-0" />
              <p className="text-xs">Submit standard administrative leave, maternity, or wellness days instantly.</p>
            </div>
            {formSubmitted ? (
              <div className="p-6 text-center space-y-2 bg-[#fdf8f6] rounded-xl border border-green-200">
                <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto" />
                <h4 className="font-bold text-sm text-[#32170d]">Leave Request Filed</h4>
                <p className="text-xs text-[#504440]">Your manager Alfa Executive has been notified in Microsoft Teams.</p>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-[#504440] uppercase tracking-wider mb-1">Start Date</label>
                    <input type="date" value={dateValue} onChange={e => setDateValue(e.target.value)} className="w-full border border-[#d5c3bd] rounded-lg p-2 text-xs" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-[#504440] uppercase tracking-wider mb-1">Leave Category</label>
                    <select className="w-full border border-[#d5c3bd] rounded-lg p-2 text-xs bg-white">
                      <option>Annual Leave</option>
                      <option>Sick / Wellness Day</option>
                      <option>Personal Necessity</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-[#504440] uppercase tracking-wider mb-1">Reason / Comments</label>
                  <textarea rows={2} value={descValue} onChange={e => setDescValue(e.target.value)} placeholder="e.g. Annual dental appointment" className="w-full border border-[#d5c3bd] rounded-lg p-2 text-xs" />
                </div>
                <button
                  onClick={() => setFormSubmitted(true)}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2 rounded-lg"
                >
                  File Leave Application
                </button>
              </div>
            )}
          </div>
        );
      case 'visitors':
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-amber-50 text-amber-800 rounded-xl">
              <UserPlus className="w-5 h-5 shrink-0" />
              <p className="text-xs">Register clients, contractors, or interview candidates visiting the physical LBA Enterprise headquarters.</p>
            </div>
            {formSubmitted ? (
              <div className="p-6 text-center space-y-2 bg-[#fdf8f6] rounded-xl border border-green-200">
                <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto" />
                <h4 className="font-bold text-sm text-[#32170d]">Visitor Access Granted</h4>
                <p className="text-xs text-[#504440]">A temporary QR badge and gate permissions code was dispatched to <strong>{inputValue}</strong>.</p>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-[#504440] uppercase tracking-wider mb-1">Guest Full Name</label>
                    <input type="text" value={inputValue} onChange={e => setInputValue(e.target.value)} placeholder="Jane Doe" className="w-full border border-[#d5c3bd] rounded-lg p-2 text-xs" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-[#504440] uppercase tracking-wider mb-1">Guest Organization</label>
                    <input type="text" placeholder="Acme Logistics Inc" className="w-full border border-[#d5c3bd] rounded-lg p-2 text-xs" />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-[#504440] uppercase tracking-wider mb-1">Host Employee Email</label>
                  <input type="email" placeholder="ntsaealfa@gmail.com" className="w-full border border-[#d5c3bd] rounded-lg p-2 text-xs" />
                </div>
                <button
                  onClick={() => setFormSubmitted(true)}
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold py-2 rounded-lg"
                >
                  Log Gate Access Ticket
                </button>
              </div>
            )}
          </div>
        );
      case 'approvals':
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-emerald-50 text-emerald-800 rounded-xl">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <p className="text-xs">Verify corporate ledgers, hardware acquisitions, or document signs currently awaiting executive review.</p>
            </div>
            <div className="space-y-2.5">
              {[
                { id: 'APP-901', title: 'USD 4,200 Azure Subscription renewal', dept: 'IT Operations', date: 'Today' },
                { id: 'APP-902', title: 'Standard operating handbook v3 revision', dept: 'Compliance', date: 'Yesterday' }
              ].map(item => (
                <div key={item.id} className="p-3 bg-[#fdf8f6] border border-[#d5c3bd] rounded-lg flex items-center justify-between">
                  <div>
                    <span className="text-[9px] font-bold text-gray-500 uppercase">{item.id} · {item.dept}</span>
                    <h5 className="font-bold text-xs text-[#32170d]">{item.title}</h5>
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => alert(`${item.id} Approved Successfully`)} className="p-1 bg-green-100 text-green-700 rounded hover:bg-green-200" title="Approve">
                      <Check className="w-4 h-4" />
                    </button>
                    <button onClick={() => alert(`${item.id} Disapproved`)} className="p-1 bg-red-100 text-red-700 rounded hover:bg-red-200" title="Reject">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'helpdesk':
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-purple-50 text-purple-800 rounded-xl">
              <HelpCircle className="w-5 h-5 shrink-0" />
              <p className="text-xs">Quickly run automated hardware self-diagnostics or ping common on-prem servers.</p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => alert('On-prem AD Server: ONLINE (Ping: 14ms)')} className="p-3 bg-[#f7f3f1] hover:bg-[#e6e2e0] rounded-xl text-left border border-[#d5c3bd]">
                <h5 className="font-bold text-xs text-[#32170d]">AD Directory Sync</h5>
                <span className="text-[10px] text-green-600 font-semibold flex items-center gap-1 mt-1">● Online</span>
              </button>
              <button onClick={() => alert('Power BI Embedded instance: STABLE (Cluster: Europe)')} className="p-3 bg-[#f7f3f1] hover:bg-[#e6e2e0] rounded-xl text-left border border-[#d5c3bd]">
                <h5 className="font-bold text-xs text-[#32170d]">Power BI Gateway</h5>
                <span className="text-[10px] text-green-600 font-semibold flex items-center gap-1 mt-1">● Healthy</span>
              </button>
            </div>
          </div>
        );
      case 'assets':
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-[#32170d]/5 text-[#32170d] rounded-xl">
              <HardDrive className="w-5 h-5 shrink-0" />
              <p className="text-xs">View or allocate specialized hardware items (laptops, monitors, developer servers) assigned to your profile.</p>
            </div>
            <div className="space-y-2">
              {[
                { label: 'MacBook Pro 16" (M3 Max, 64GB RAM)', serial: 'LBA-2026-X892', status: 'Assigned to Alfa' },
                { label: 'Dell UltraSharp 34" Curved Monitor', serial: 'LBA-2025-U112', status: 'Assigned to Alfa' }
              ].map((asset, i) => (
                <div key={i} className="p-2.5 bg-white border border-[#d5c3bd] rounded-lg flex justify-between items-center text-xs">
                  <div>
                    <h5 className="font-bold text-[#32170d]">{asset.label}</h5>
                    <span className="text-[10px] text-gray-500 font-mono">Serial: {asset.serial}</span>
                  </div>
                  <span className="px-2 py-0.5 bg-green-100 text-green-800 text-[9px] font-bold rounded-full">
                    {asset.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );
      case 'reports':
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-blue-50 text-blue-800 rounded-xl">
              <FileSpreadsheet className="w-5 h-5 shrink-0" />
              <p className="text-xs">Download or export automated weekly pipeline progress logs in XLSX or PDF format.</p>
            </div>
            <div className="space-y-2">
              <button 
                onClick={() => alert('Generating LBA-Intranet-Report-Q3.xlsx. Download starting shortly.')}
                className="w-full flex items-center justify-between p-2.5 bg-[#f7f3f1] hover:bg-[#e6e2e0] rounded-xl border border-[#d5c3bd] text-xs font-bold text-[#32170d] transition-colors"
              >
                <span>Q3 Corporate Pipeline Log (XLSX)</span>
                <span className="text-[10px] text-gray-500">2.4 MB</span>
              </button>
              <button 
                onClick={() => alert('Generating Power-Platform-Adoption-Audit.pdf. Download starting shortly.')}
                className="w-full flex items-center justify-between p-2.5 bg-[#f7f3f1] hover:bg-[#e6e2e0] rounded-xl border border-[#d5c3bd] text-xs font-bold text-[#32170d] transition-colors"
              >
                <span>Power Platform Adoption Audit (PDF)</span>
                <span className="text-[10px] text-gray-500">1.8 MB</span>
              </button>
            </div>
          </div>
        );
      default:
        return <p className="text-xs text-gray-500">No application module loaded</p>;
    }
  };

  const getTitle = () => {
    switch (appId) {
      case 'leave': return 'Leave Management Station';
      case 'visitors': return 'Visitor Access Registry';
      case 'approvals': return 'Approvals Workstation';
      case 'helpdesk': return 'Helpdesk Hub Quick Tools';
      case 'assets': return 'Allocated Hardware Assets';
      case 'reports': return 'Enterprise Report Exports';
      default: return 'Quick Launch App';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-[#e1dfdd] animate-in fade-in zoom-in-95 duration-200">
        <div className="px-6 py-4 bg-[#32170d] text-white flex justify-between items-center">
          <div>
            <h3 className="font-display font-bold text-sm tracking-wide uppercase">Quick Launcher</h3>
            <h4 className="font-display font-extrabold text-base text-[#ffdbce]">{getTitle()}</h4>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6">
          {renderAppContent()}
        </div>
        <div className="px-6 py-3 bg-[#fdf8f6] border-t border-[#e6e2e0] flex justify-end">
          <button onClick={onClose} className="px-4 py-1.5 bg-[#504440] text-white rounded-lg text-xs font-bold hover:opacity-90">
            Close Panel
          </button>
        </div>
      </div>
    </div>
  );
}
