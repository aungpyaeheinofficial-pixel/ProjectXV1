import React, { useState } from 'react';
import { HiringModeHeader } from './EnhancedLiquidNav.jsx';
import {
  Plus,
  Clock,
  CheckCircle,
  XCircle,
  Users,
  DollarSign,
  Calendar,
  Mail,
  MessageCircle,
  Eye,
  X
} from 'lucide-react';

// Mock data
const MOCK_PROJECTS = [
  {
    id: 1,
    title: 'E-commerce Website Development',
    budget: 1200,
    deadline: '2024-03-15',
    status: 'open',
    postedAt: '2024-01-15',
    applicants: [
      { id: 1, name: 'Ko Zaw', email: 'kozaw@example.com', telegram: '@kozaw', proposedBudget: 1100, timeline: '3 weeks', message: 'I have 5 years experience in React and Node.js. Built similar e-commerce platforms before.' },
      { id: 2, name: 'Aung Aung', email: 'aungaung@example.com', telegram: '@aungaung', proposedBudget: 1200, timeline: '4 weeks', message: 'Full-stack developer with e-commerce experience. Can provide portfolio links.' }
    ]
  },
  {
    id: 2,
    title: 'Mobile App UI Design',
    budget: 600,
    deadline: '2024-02-28',
    status: 'in_progress',
    postedAt: '2024-01-10',
    selectedBuilder: { name: 'Ma Thandar', email: 'thandar@example.com', telegram: '@thandar' },
    applicants: []
  },
  {
    id: 3,
    title: 'Company Website Redesign',
    budget: 800,
    deadline: '2024-03-01',
    status: 'completed',
    postedAt: '2024-01-05',
    completedAt: '2024-01-18',
    selectedBuilder: { name: 'Kyaw Swar', email: 'kyawswar@example.com', telegram: '@kyawswar' },
    applicants: []
  }
];

const ProjectOwnerDashboard = ({ userData, userRole, onNavigate, onOpenMessages, onLogout }) => {
  const [projects, setProjects] = useState(MOCK_PROJECTS);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showApplicantsModal, setShowApplicantsModal] = useState(false);

  const openProjects = projects.filter(p => p.status === 'open');
  const inProgressProjects = projects.filter(p => p.status === 'in_progress');
  const completedProjects = projects.filter(p => p.status === 'completed');

  const handleViewApplicants = (project) => {
    setSelectedProject(project);
    setShowApplicantsModal(true);
  };

  const handleSelectBuilder = (projectId, applicantId) => {
    // In real app, would update backend
    setProjects(projects.map(p => {
      if (p.id === projectId) {
        const selectedApplicant = p.applicants.find(a => a.id === applicantId);
        return {
          ...p,
          status: 'in_progress',
          selectedBuilder: {
            name: selectedApplicant.name,
            email: selectedApplicant.email,
            telegram: selectedApplicant.telegram
          },
          applicants: [] // Clear applicants after selection
        };
      }
      return p;
    }));
    setShowApplicantsModal(false);
    setSelectedProject(null);
    alert('Builder selected! You can now contact them to start the project.');
  };

  const handleMarkCompleted = (projectId) => {
    setProjects(projects.map(p =>
      p.id === projectId
        ? { ...p, status: 'completed', completedAt: new Date().toISOString().split('T')[0] }
        : p
    ));
  };

  const getStatusBadge = (status) => {
    const configs = {
      open: { bg: 'bg-blue-100', text: 'text-blue-700', label: 'Open', icon: Clock },
      in_progress: { bg: 'bg-amber-100', text: 'text-amber-700', label: 'In Progress', icon: Users },
      completed: { bg: 'bg-green-100', text: 'text-green-700', label: 'Completed', icon: CheckCircle }
    };
    const config = configs[status];
    const Icon = config.icon;
    return (
      <span className={`${config.bg} ${config.text} px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1.5`}>
        <Icon className="w-4 h-4" />
        {config.label}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <HiringModeHeader
        userData={userData}
        userRole={userRole}
        onNavigate={onNavigate}
        onOpenMessages={onOpenMessages}
        onLogout={onLogout}
        onSettings={() => onNavigate('settings')}
      />

      <div className="max-w-7xl mx-auto px-8 py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-4xl font-bold mb-2">My Projects</h1>
            <p className="text-xl text-gray-600">Manage your posted projects and applications</p>
          </div>
          <button
            onClick={() => onNavigate('post-project')}
            className="px-6 py-3 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition-all flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Post New Project
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 mb-10">
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <div className="text-3xl font-bold text-blue-600 mb-1">{openProjects.length}</div>
            <div className="text-gray-600">Open Projects</div>
          </div>
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <div className="text-3xl font-bold text-amber-600 mb-1">{inProgressProjects.length}</div>
            <div className="text-gray-600">In Progress</div>
          </div>
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <div className="text-3xl font-bold text-green-600 mb-1">{completedProjects.length}</div>
            <div className="text-gray-600">Completed</div>
          </div>
        </div>

        {/* Projects List */}
        <div className="space-y-6">
          {projects.map((project) => (
            <div key={project.id} className="bg-white rounded-2xl border border-gray-200 p-8">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-2xl font-semibold">{project.title}</h3>
                    {getStatusBadge(project.status)}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-gray-500 mb-4">
                    <span className="flex items-center gap-1.5">
                      <DollarSign className="w-4 h-4" />
                      <span className="font-semibold text-gray-900">${project.budget}</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" />
                      Deadline: {project.deadline}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4" />
                      Posted: {project.postedAt}
                    </span>
                  </div>

                  {/* Status-specific info */}
                  {project.status === 'open' && project.applicants.length > 0 && (
                    <div className="bg-blue-50 rounded-xl p-4 mb-4">
                      <p className="text-blue-900 font-medium">
                        {project.applicants.length} builder{project.applicants.length !== 1 ? 's' : ''} applied
                      </p>
                    </div>
                  )}

                  {project.status === 'in_progress' && project.selectedBuilder && (
                    <div className="bg-amber-50 rounded-xl p-4 mb-4">
                      <p className="text-amber-900">
                        <strong>Working with:</strong> {project.selectedBuilder.name}
                      </p>
                      <div className="flex gap-3 mt-2 text-sm">
                        <a href={`mailto:${project.selectedBuilder.email}`} className="text-amber-700 hover:underline flex items-center gap-1">
                          <Mail className="w-3.5 h-3.5" />
                          {project.selectedBuilder.email}
                        </a>
                        <span className="text-amber-700 flex items-center gap-1">
                          <MessageCircle className="w-3.5 h-3.5" />
                          {project.selectedBuilder.telegram}
                        </span>
                      </div>
                    </div>
                  )}

                  {project.status === 'completed' && project.selectedBuilder && (
                    <div className="bg-green-50 rounded-xl p-4 mb-4">
                      <p className="text-green-900">
                        <strong>Completed by:</strong> {project.selectedBuilder.name} on {project.completedAt}
                      </p>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-3 ml-6">
                  {project.status === 'open' && project.applicants.length > 0 && (
                    <button
                      onClick={() => handleViewApplicants(project)}
                      className="px-5 py-2.5 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition-colors flex items-center gap-2"
                    >
                      <Eye className="w-4 h-4" />
                      View Applicants
                    </button>
                  )}
                  {project.status === 'in_progress' && (
                    <button
                      onClick={() => handleMarkCompleted(project.id)}
                      className="px-5 py-2.5 bg-green-600 text-white rounded-full font-medium hover:bg-green-700 transition-colors flex items-center gap-2"
                    >
                      <CheckCircle className="w-4 h-4" />
                      Mark as Completed
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}

          {projects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-gray-500 mb-6">You haven't posted any projects yet.</p>
              <button
                onClick={() => onNavigate('post-project')}
                className="px-8 py-3 bg-black text-white rounded-full font-medium hover:bg-gray-800 inline-flex items-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Post Your First Project
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Applicants Modal */}
      {showApplicantsModal && selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowApplicantsModal(false)} />
          <div className="relative bg-white rounded-3xl max-w-4xl w-full shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <button
                onClick={() => setShowApplicantsModal(false)}
                className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>

              <h2 className="text-3xl font-bold mb-2">Applicants</h2>
              <p className="text-xl text-gray-600 mb-8">{selectedProject.title}</p>

              <div className="space-y-6">
                {selectedProject.applicants.map((applicant) => (
                  <div key={applicant.id} className="border border-gray-200 rounded-2xl p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold mb-2">{applicant.name}</h3>
                        <div className="flex gap-4 text-sm text-gray-600 mb-3">
                          <span className="flex items-center gap-1">
                            <Mail className="w-4 h-4" />
                            {applicant.email}
                          </span>
                          <span className="flex items-center gap-1">
                            <MessageCircle className="w-4 h-4" />
                            {applicant.telegram}
                          </span>
                        </div>
                        <div className="flex gap-4 mb-4">
                          <span className="text-sm">
                            <strong>Proposed Budget:</strong> ${applicant.proposedBudget}
                          </span>
                          <span className="text-sm">
                            <strong>Timeline:</strong> {applicant.timeline}
                          </span>
                        </div>
                        <div className="bg-gray-50 rounded-xl p-4">
                          <p className="text-gray-700">{applicant.message}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleSelectBuilder(selectedProject.id, applicant.id)}
                        className="ml-6 px-6 py-3 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition-colors"
                      >
                        Select
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectOwnerDashboard;
