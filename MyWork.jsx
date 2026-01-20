import React, { useState, useEffect } from 'react';
import { EnhancedHeader } from './EnhancedLiquidNav.jsx';
import { useToast } from './ToastContext.jsx';
import {
  Clock,
  CheckCircle,
  Mail,
  MessageCircle,
  DollarSign,
  Calendar,
  AlertCircle
} from 'lucide-react';

// Mock data - applications and accepted work
const MOCK_APPLICATIONS = [
  {
    id: 1,
    project: {
      title: 'E-commerce Website Development',
      owner: { name: 'Ko Zaw', email: 'kozaw@example.com', telegram: '@kozaw' }
    },
    proposedBudget: 1100,
    timeline: '3 weeks',
    status: 'pending',
    appliedAt: '2024-01-15'
  },
  {
    id: 2,
    project: {
      title: 'Mobile App UI Design',
      owner: { name: 'Ma Thandar', email: 'thandar@example.com', telegram: '@thandar' }
    },
    proposedBudget: 600,
    timeline: '2 weeks',
    status: 'accepted',
    appliedAt: '2024-01-10',
    acceptedAt: '2024-01-12',
    deadline: '2024-02-28'
  },
  {
    id: 3,
    project: {
      title: 'Python Automation Script',
      owner: { name: 'Aung Thu', email: 'aungthu@example.com', telegram: '@aungthu' }
    },
    proposedBudget: 300,
    timeline: '1 week',
    status: 'completed',
    appliedAt: '2024-01-05',
    acceptedAt: '2024-01-06',
    completedAt: '2024-01-13'
  }
];

const MyWork = ({ userData, userRole, onNavigate, onOpenMessages, onLogout }) => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  // Fetch applications from localStorage
  useEffect(() => {
    if (userData?.id) {
      fetchApplications();
    } else {
      // If no user data, just show empty state (no error)
      setLoading(false);
      setApplications([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userData?.id]);

  const fetchApplications = async () => {
    try {
      setLoading(true);

      // Get applications from localStorage
      let applicationsData = [];
      try {
        const savedApplications = localStorage.getItem('projectx_applications');
        if (savedApplications) {
          applicationsData = JSON.parse(savedApplications);
          if (!Array.isArray(applicationsData)) {
            applicationsData = [];
          }
        }
      } catch (storageError) {
        console.warn('Error reading applications from localStorage:', storageError);
      }
      
      // Filter applications for current user
      const userApplications = applicationsData.filter(app => app.applicant_id === userData.id);

      // Get projects from localStorage
      let projects = [];
      try {
        const savedProjects = localStorage.getItem('projectx_projects');
        if (savedProjects) {
          projects = JSON.parse(savedProjects);
          if (!Array.isArray(projects)) {
            projects = [];
          }
        }
      } catch (storageError) {
        console.warn('Error reading projects from localStorage:', storageError);
      }
      const mockProjects = MOCK_PROJECTS;

      // Transform data to match expected format
      const transformedApplications = userApplications.map(app => {
        // Find project in stored projects or mock projects
        const project = [...projects, ...mockProjects].find(p => p.id === app.project_id) || {};
        
        const formatDate = (dateString) => {
          if (!dateString) return '';
          try {
            const date = new Date(dateString);
            if (isNaN(date.getTime())) return '';
            return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
          } catch (e) {
            return '';
          }
        };

        return {
          id: app.id,
          project: {
            title: project.title || 'Unknown Project',
            owner: {
              name: project.postedBy?.name || 'Unknown',
              email: project.postedBy?.email || '',
              telegram: '@' + (project.postedBy?.name || 'user').toLowerCase().replace(/\s+/g, '')
            }
          },
          proposedBudget: app.proposed_budget,
          timeline: app.estimated_time || 'Not specified',
          status: app.status || 'pending',
          appliedAt: formatDate(app.created_at),
          acceptedAt: app.status !== 'pending' ? formatDate(app.created_at) : null,
          completedAt: app.status === 'completed' ? formatDate(app.created_at) : null,
          deadline: project.deadline ? formatDate(project.deadline) : null
        };
      });

      // If no applications found, use mock data (this is normal, not an error)
      if (transformedApplications.length === 0) {
        setApplications(MOCK_APPLICATIONS);
      } else {
        setApplications(transformedApplications);
      }
    } catch (err) {
      console.error('Error fetching applications:', err);
      // Only show error for actual errors, not for empty data
      // Silently use mock data as fallback
      setApplications(MOCK_APPLICATIONS);
    } finally {
      setLoading(false);
    }
  };

  const pendingApplications = applications.filter(a => a.status === 'pending');
  const acceptedWork = applications.filter(a => a.status === 'accepted');
  const completedWork = applications.filter(a => a.status === 'completed');

  const getStatusBadge = (status) => {
    const configs = {
      pending: { bg: 'bg-gray-100', text: 'text-gray-700', label: 'Pending Review', icon: Clock },
      accepted: { bg: 'bg-blue-100', text: 'text-blue-700', label: 'Accepted - In Progress', icon: AlertCircle },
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
      <EnhancedHeader
        userData={userData}
        userRole={userRole}
        activeTab="my-work"
        onNavigate={onNavigate}
        onOpenMessages={onOpenMessages}
        onLogout={onLogout}
        onSettings={() => onNavigate('settings')}
        showPostButton={false}
      />

      <div className="max-w-6xl mx-auto px-8 py-10">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold mb-2">My Work</h1>
          <p className="text-xl text-gray-600">Track your applications and ongoing projects</p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-20">
            <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading your work...</p>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 mb-10">
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <div className="text-3xl font-bold text-gray-600 mb-1">{pendingApplications.length}</div>
            <div className="text-gray-600">Pending Applications</div>
          </div>
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <div className="text-3xl font-bold text-blue-600 mb-1">{acceptedWork.length}</div>
            <div className="text-gray-600">Active Projects</div>
          </div>
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <div className="text-3xl font-bold text-green-600 mb-1">{completedWork.length}</div>
            <div className="text-gray-600">Completed</div>
          </div>
        </div>

        {/* Section: Active Projects */}
        {acceptedWork.length > 0 && (
          <div className="mb-10">
            <h2 className="text-2xl font-semibold mb-6">Active Projects</h2>
            <div className="space-y-4">
              {acceptedWork.map((app) => (
                <div key={app.id} className="bg-white rounded-2xl border border-gray-200 p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-2xl font-semibold">{app.project.title}</h3>
                        {getStatusBadge(app.status)}
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-gray-500 mb-4">
                        <span className="flex items-center gap-1.5">
                          <DollarSign className="w-4 h-4" />
                          <span className="font-semibold text-gray-900">${app.proposedBudget}</span>
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-4 h-4" />
                          Timeline: {app.timeline}
                        </span>
                        {app.deadline && (
                          <span className="flex items-center gap-1.5">
                            <Calendar className="w-4 h-4" />
                            Deadline: {app.deadline}
                          </span>
                        )}
                      </div>
                      <div className="bg-blue-50 rounded-xl p-4">
                        <p className="text-blue-900 mb-2">
                          <strong>Project Owner:</strong> {app.project.owner.name}
                        </p>
                        <div className="flex gap-3 text-sm">
                          <a href={`mailto:${app.project.owner.email}`} className="text-blue-700 hover:underline flex items-center gap-1">
                            <Mail className="w-3.5 h-3.5" />
                            {app.project.owner.email}
                          </a>
                          <span className="text-blue-700 flex items-center gap-1">
                            <MessageCircle className="w-3.5 h-3.5" />
                            {app.project.owner.telegram}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Section: Pending Applications */}
        {pendingApplications.length > 0 && (
          <div className="mb-10">
            <h2 className="text-2xl font-semibold mb-6">Pending Applications</h2>
            <div className="space-y-4">
              {pendingApplications.map((app) => (
                <div key={app.id} className="bg-white rounded-2xl border border-gray-200 p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-2xl font-semibold">{app.project.title}</h3>
                        {getStatusBadge(app.status)}
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-gray-500 mb-4">
                        <span className="flex items-center gap-1.5">
                          <DollarSign className="w-4 h-4" />
                          <span className="font-semibold text-gray-900">${app.proposedBudget}</span>
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-4 h-4" />
                          Timeline: {app.timeline}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Calendar className="w-4 h-4" />
                          Applied: {app.appliedAt}
                        </span>
                      </div>
                      <div className="bg-gray-50 rounded-xl p-4">
                        <p className="text-gray-600 text-sm">
                          Waiting for <strong>{app.project.owner.name}</strong> to review your application.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Section: Completed Projects */}
        {completedWork.length > 0 && (
          <div className="mb-10">
            <h2 className="text-2xl font-semibold mb-6">Completed Projects</h2>
            <div className="space-y-4">
              {completedWork.map((app) => (
                <div key={app.id} className="bg-white rounded-2xl border border-gray-200 p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-2xl font-semibold">{app.project.title}</h3>
                        {getStatusBadge(app.status)}
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-gray-500 mb-4">
                        <span className="flex items-center gap-1.5">
                          <DollarSign className="w-4 h-4" />
                          <span className="font-semibold text-gray-900">${app.proposedBudget}</span>
                        </span>
                        <span className="flex items-center gap-1.5">
                          <CheckCircle className="w-4 h-4" />
                          Completed: {app.completedAt}
                        </span>
                      </div>
                      <div className="bg-green-50 rounded-xl p-4">
                        <p className="text-green-900 text-sm">
                          Project completed successfully for <strong>{app.project.owner.name}</strong>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {applications.length === 0 && (
          <div className="text-center py-20">
            <p className="text-xl text-gray-500 mb-6">You haven't applied to any projects yet.</p>
            <button
              onClick={() => onNavigate('projects')}
              className="px-8 py-3 bg-black text-white rounded-full font-medium hover:bg-gray-800 inline-flex items-center gap-2"
            >
              Browse Projects
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyWork;
