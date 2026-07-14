import { useState } from 'react';
import { Search, Plus, Filter, CheckCircle2, AlertCircle, Clock, Calendar, CheckSquare, RefreshCw, X, SlidersHorizontal, Info } from 'lucide-react';
import { Project } from '../types';

interface ProjectsViewProps {
  projects: Project[];
  onOpenNewProject: () => void;
  onUpdateProjectStatus: (id: string, status: Project['status']) => void;
}

export default function ProjectsView({
  projects,
  onOpenNewProject,
  onUpdateProjectStatus
}: ProjectsViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [deptFilter, setDeptFilter] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Filter logic
  const filteredProjects = projects.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.owner.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
    const matchesDept = deptFilter === 'All' || p.department === deptFilter;
    
    return matchesSearch && matchesStatus && matchesDept;
  });

  // Departments list for filter
  const departments = Array.from(new Set(projects.map(p => p.department)));

  const getPriorityColor = (priority: Project['priority']) => {
    switch (priority) {
      case 'High': return 'text-red-700 bg-red-50 border-red-100';
      case 'Medium': return 'text-amber-700 bg-amber-50 border-amber-100';
      case 'Low': return 'text-[#0078d4] bg-blue-50 border-blue-100';
    }
  };

  const getStatusBadge = (status: Project['status']) => {
    switch (status) {
      case 'In Progress':
        return 'bg-[var(--color-primary)]/10 text-[var(--color-primary)] border-[var(--color-primary)]/20';
      case 'Completed':
        return 'bg-green-50 text-[#107c10] border-green-200';
      case 'Planning':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'On Hold':
        return 'bg-amber-50 text-amber-700 border-amber-200';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Upper header action section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="font-semibold text-2xl text-[#323130]">Active Solutions Pipeline</h2>
          <p className="text-xs text-[#605e5c]">Monitor development progress, departmental distribution, and solution statuses</p>
        </div>
        <button
          onClick={onOpenNewProject}
          className="bg-[var(--color-primary)] hover:bg-[var(--color-secondary)] text-white px-4 py-2 rounded text-xs font-semibold flex items-center gap-2 shadow-sm transition-all active:scale-95 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Propose Project
        </button>
      </div>

      {/* Search & Multi-filter Controls */}
      <div className="bg-white p-4 rounded border border-[#edebe9] grid grid-cols-1 md:grid-cols-4 gap-3 items-center">
        {/* Search input */}
        <div className="relative md:col-span-2">
          <input
            type="text"
            placeholder="Search projects, owners, or keywords..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-[#edebe9] rounded py-1.5 pl-3 pr-10 text-xs focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)] text-[#323130] placeholder-[#605e5c]"
          />
          <Search className="absolute right-3 top-2.5 w-4 h-4 text-[#605e5c]" />
        </div>

        {/* Status filter dropdown */}
        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full bg-white border border-[#edebe9] rounded py-1.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)] text-[#323130]"
          >
            <option value="All">All Statuses</option>
            <option value="Planning">Planning</option>
            <option value="In Progress">In Progress</option>
            <option value="On Hold">On Hold</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        {/* Department filter dropdown */}
        <div className="relative">
          <select
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            className="w-full bg-white border border-[#edebe9] rounded py-1.5 px-3 text-xs focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)] text-[#323130]"
          >
            <option value="All">All Departments</option>
            {departments.map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Grid: Projects list + Detailed Inspection sidepanel */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Projects Table List */}
        <div className="xl:col-span-2 bg-white rounded border border-[#edebe9] shadow-sm overflow-hidden h-fit">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-[#f3f2f1] text-[11px] font-bold text-[#323130] uppercase tracking-wider border-b border-[#edebe9]">
                <tr>
                  <th className="px-5 py-3">Project Title</th>
                  <th className="px-5 py-3">Department</th>
                  <th className="px-5 py-3">Completion</th>
                  <th className="px-5 py-3">Priority</th>
                  <th className="px-5 py-3 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#edebe9]">
                {filteredProjects.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-5 py-12 text-center text-xs text-[#605e5c]">
                      No projects match your current filters. Propose a new project to start!
                    </td>
                  </tr>
                ) : (
                  filteredProjects.map((p) => (
                    <tr 
                      key={p.id} 
                      onClick={() => setSelectedProject(p)}
                      className={`hover:bg-[#f3f2f1]/50 transition-all cursor-pointer ${
                        selectedProject?.id === p.id ? 'bg-[#f3f2f1] border-l-4 border-l-[var(--color-primary)]' : ''
                      }`}
                    >
                      {/* Name and avatar info */}
                      <td className="px-5 py-4">
                        <div>
                          <h4 className="font-semibold text-xs sm:text-sm text-[#323130] line-clamp-1">{p.name}</h4>
                          <span className="text-[10px] text-[#605e5c] font-mono mt-0.5 block">{p.id} · Owner: {p.owner}</span>
                        </div>
                      </td>

                      {/* Department */}
                      <td className="px-5 py-4 text-xs font-semibold text-[#323130]">
                        {p.department}
                      </td>

                      {/* Progress bar */}
                      <td className="px-5 py-4">
                        <div className="space-y-1">
                          <div className="flex justify-between items-center text-[10px] font-bold text-[#323130]">
                            <span className={`px-1.5 py-0.5 rounded text-[9px] border uppercase ${getStatusBadge(p.status)}`}>
                              {p.status}
                            </span>
                            <span>{p.progress}%</span>
                          </div>
                          <div className="w-full bg-[#edebe9] h-1.5 rounded overflow-hidden">
                            <div 
                              className="bg-[var(--color-primary)] h-full rounded transition-all duration-500" 
                              style={{ width: `${p.progress}%` }}
                            />
                          </div>
                        </div>
                      </td>

                      {/* Priority */}
                      <td className="px-5 py-4">
                        <span className={`px-2 py-0.5 text-[9px] font-semibold rounded border uppercase tracking-wider ${getPriorityColor(p.priority)}`}>
                          {p.priority}
                        </span>
                      </td>

                      {/* Details Trigger */}
                      <td className="px-5 py-4 text-right">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProject(p);
                          }}
                          className="px-2.5 py-1 text-[11px] font-semibold text-[var(--color-primary)] hover:bg-[var(--color-primary)]/10 rounded transition-all"
                        >
                          Inspect
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detailed Inspection Side Panel */}
        <div className="bg-white rounded p-6 border border-[#edebe9] shadow-sm h-fit space-y-6">
          {selectedProject ? (
            <div className="space-y-6 animate-in fade-in zoom-in-95 duration-200">
              {/* Header and close trigger */}
              <div className="flex justify-between items-start border-b border-[#edebe9] pb-4">
                <div>
                  <span className="text-[10px] font-bold text-[var(--color-primary)] uppercase tracking-wider">{selectedProject.department}</span>
                  <h3 className="font-semibold text-base text-[#323130] mt-1 leading-tight">{selectedProject.name}</h3>
                  <span className="text-[10px] text-gray-500 font-mono mt-0.5 block">Record ID: {selectedProject.id}</span>
                </div>
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="p-1 hover:bg-[#f3f2f1] rounded text-gray-500 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Status Update Quick Action */}
              <div className="bg-[#f3f2f1]/40 p-3 rounded border border-[#edebe9] space-y-2">
                <span className="text-[9px] font-bold text-[#605e5c] uppercase block">Transition Status</span>
                <div className="grid grid-cols-2 gap-1.5">
                  {(['Planning', 'In Progress', 'On Hold', 'Completed'] as const).map((st) => (
                    <button
                      key={st}
                      onClick={() => {
                        onUpdateProjectStatus(selectedProject.id, st);
                        setSelectedProject({ ...selectedProject, status: st, progress: st === 'Completed' ? 100 : selectedProject.progress });
                      }}
                      className={`py-1 rounded text-[10px] font-semibold border transition-all cursor-pointer ${
                        selectedProject.status === st
                          ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)]'
                          : 'border-[#edebe9] bg-white hover:bg-[#f3f2f1] text-[#605e5c]'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {/* Scope & Description */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-[#323130] uppercase tracking-wider flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-[var(--color-primary)]" /> Description & Objectives
                </h4>
                <p className="text-xs text-[#605e5c] leading-relaxed bg-white p-3.5 rounded border border-[#edebe9]">
                  {selectedProject.description}
                </p>
              </div>

              {/* Project Metadata Details */}
              <div className="grid grid-cols-2 gap-4 text-xs border-t border-[#edebe9] pt-4">
                <div>
                  <span className="text-[10px] text-[#605e5c] block">Lead Solution Developer</span>
                  <span className="font-semibold text-[#323130] mt-0.5 block">{selectedProject.owner}</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#605e5c] block">Date Initiated</span>
                  <span className="font-semibold text-[#323130] mt-0.5 block flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[var(--color-primary)]" /> {selectedProject.dateCreated}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-[#605e5c] block">Priority Weight</span>
                  <span className="font-semibold text-[#323130] mt-0.5 block uppercase">{selectedProject.priority} Priority</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#605e5c] block">Verification Progress</span>
                  <span className="font-semibold text-[var(--color-primary)] mt-0.5 block">{selectedProject.progress}% Finalized</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-64 flex flex-col items-center justify-center text-center text-gray-400 space-y-2">
              <SlidersHorizontal className="w-8 h-8 text-gray-300" />
              <p className="text-xs font-semibold">Select an enterprise project</p>
              <p className="text-[10px] max-w-[200px]">Click on any pipeline record to audit detailed objective descriptions, assign developers, or advance progress stages.</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
