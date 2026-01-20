import React, { useState, useEffect } from 'react';
import { EnhancedHeader } from './EnhancedLiquidNav.jsx';
import { useToast } from './ToastContext.jsx';
import {
  Search,
  Filter,
  DollarSign,
  Calendar,
  MapPin,
  Tag,
  X,
  Clock,
  Send
} from 'lucide-react';

// Mock project data
const MOCK_PROJECTS = [
  {
    id: 1,
    title: 'E-commerce Website Development',
    description: 'Need a modern e-commerce website with payment integration, product catalog, and admin dashboard. Should be mobile-responsive and SEO-friendly.',
    budget: 1200,
    deadline: '2024-03-15',
    skills: ['React', 'Node.js', 'MongoDB'],
    postedBy: { name: 'Ko Zaw', location: 'Yangon' },
    postedAt: '2 days ago',
    status: 'open',
    applicants: 5
  },
  {
    id: 2,
    title: 'Mobile App UI/UX Design',
    description: 'Design modern UI/UX for a food delivery mobile app. Need Figma designs with component library and interactive prototypes.',
    budget: 600,
    deadline: '2024-02-28',
    skills: ['Figma', 'UI/UX Design', 'Mobile Design'],
    postedBy: { name: 'Ma Thandar', location: 'Mandalay' },
    postedAt: '5 days ago',
    status: 'open',
    applicants: 12
  },
  {
    id: 3,
    title: 'Company Website Redesign',
    description: 'Redesign existing company website with modern look. Need both design and frontend development. WordPress or custom solution.',
    budget: 800,
    deadline: '2024-03-01',
    skills: ['WordPress', 'Web Design', 'CSS'],
    postedBy: { name: 'Aung Thu', location: 'Yangon' },
    postedAt: '1 week ago',
    status: 'open',
    applicants: 8
  },
  {
    id: 4,
    title: 'Python Data Scraping Script',
    description: 'Build a Python script to scrape product data from e-commerce sites. Should handle pagination, export to CSV, and run scheduled.',
    budget: 300,
    deadline: '2024-02-20',
    skills: ['Python', 'Web Scraping', 'BeautifulSoup'],
    postedBy: { name: 'Kyaw Swar', location: 'Yangon' },
    postedAt: '3 days ago',
    status: 'open',
    applicants: 3
  },
  {
    id: 5,
    title: 'Social Media Marketing Campaign',
    description: 'Need social media marketing expert for product launch campaign. Facebook, Instagram, TikTok content creation and ads management.',
    budget: 400,
    deadline: '2024-02-25',
    skills: ['Social Media Marketing', 'Content Creation', 'Facebook Ads'],
    postedBy: { name: 'Ei Thandar', location: 'Naypyitaw' },
    postedAt: '4 days ago',
    status: 'open',
    applicants: 15
  }
];

const ProjectFeed = ({ userData, userRole, onNavigate, onOpenMessages, onLogout, postedProjects = [] }) => {
  const [projects, setProjects] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const toast = useToast();
  const [applyForm, setApplyForm] = useState({
    message: '',
    proposedBudget: '',
    estimatedTime: ''
  });

  // Load projects from localStorage or use mock data
  useEffect(() => {
    fetchProjects();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [postedProjects]);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      setError(null);

      // Get projects from localStorage
      let storedProjects = [];
      try {
        const savedProjects = localStorage.getItem('projectx_projects');
        if (savedProjects) {
          storedProjects = JSON.parse(savedProjects);
          // Validate that it's an array
          if (!Array.isArray(storedProjects)) {
            storedProjects = [];
          }
        }
      } catch (storageError) {
        console.warn('Error reading from localStorage:', storageError);
        // Continue with empty array
      }

      // Combine with mock data and posted projects
      const allProjects = [...postedProjects, ...storedProjects, ...MOCK_PROJECTS];
      
      // Remove duplicates by id
      const uniqueProjects = allProjects.filter((project, index, self) =>
        index === self.findIndex((p) => p.id === project.id)
      );

      setProjects(uniqueProjects);
    } catch (err) {
      console.error('Error fetching projects:', err);
      // Only show error for unexpected errors, not for empty data
      // Silently use fallback data
      setProjects([...postedProjects, ...MOCK_PROJECTS]);
    } finally {
      setLoading(false);
    }
  };

  const filteredProjects = projects.filter(project =>
    project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    project.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleApply = (project) => {
    setSelectedProject(project);
    setApplyForm({
      message: '',
      proposedBudget: project.budget.toString(),
      estimatedTime: ''
    });
    setShowApplyModal(true);
  };

  const handleViewDetails = (project) => {
    setSelectedProject(project);
    setShowDetailsModal(true);
  };

  const handleSubmitApplication = async () => {
    if (!applyForm.message || !applyForm.proposedBudget || !selectedProject || !userData?.id) {
      toast?.showError('Please fill all required fields');
      return;
    }

    try {
      // Save application to localStorage
      let applications = [];
      try {
        const savedApplications = localStorage.getItem('projectx_applications');
        if (savedApplications) {
          applications = JSON.parse(savedApplications);
          if (!Array.isArray(applications)) {
            applications = [];
          }
        }
      } catch (storageError) {
        console.warn('Error reading applications from localStorage:', storageError);
      }
      
      const newApplication = {
        id: Date.now(),
        project_id: selectedProject.id,
        applicant_id: userData.id,
        message: applyForm.message,
        proposed_budget: parseInt(applyForm.proposedBudget),
        estimated_time: applyForm.estimatedTime || null,
        status: 'pending',
        created_at: new Date().toISOString()
      };

      applications.push(newApplication);
      try {
        localStorage.setItem('projectx_applications', JSON.stringify(applications));
      } catch (storageError) {
        console.warn('Error saving application to localStorage:', storageError);
        toast?.showError('Application saved locally but may not persist.');
      }

      // Update project applicant count
      const updatedProjects = projects.map(p => 
        p.id === selectedProject.id 
          ? { ...p, applicants: (p.applicants || 0) + 1 }
          : p
      );
      setProjects(updatedProjects);

      // Update localStorage projects
      try {
        const savedProjects = localStorage.getItem('projectx_projects');
        const storedProjects = savedProjects ? JSON.parse(savedProjects) : [];
        if (Array.isArray(storedProjects)) {
          const updatedStoredProjects = storedProjects.map(p => 
            p.id === selectedProject.id 
              ? { ...p, applicants: (p.applicants || 0) + 1 }
              : p
          );
          localStorage.setItem('projectx_projects', JSON.stringify(updatedStoredProjects));
        }
      } catch (storageError) {
        console.warn('Error updating projects in localStorage:', storageError);
      }

      toast?.showSuccess('Application submitted! Project owner will review and contact you.');
      setShowApplyModal(false);
      setApplyForm({ message: '', proposedBudget: '', estimatedTime: '' });
      setSelectedProject(null);
    } catch (err) {
      console.error('Error submitting application:', err);
      toast?.showError(err.message || 'Failed to submit application. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <EnhancedHeader
        userData={userData}
        userRole={userRole}
        activeTab="projects"
        onNavigate={onNavigate}
        onOpenMessages={onOpenMessages}
        onLogout={onLogout}
        onSettings={() => onNavigate('settings')}
        showPostButton={false}
      />

      <div className="max-w-6xl mx-auto px-8 py-10">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold mb-3">Browse Projects</h1>
          <p className="text-xl text-gray-600">
            Find projects that match your skills and start working
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects by title, description, or skills..."
              className="w-full pl-14 pr-6 py-4 bg-white border border-gray-200 rounded-2xl outline-none focus:border-black text-lg"
            />
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-20">
            <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading projects...</p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="bg-red-50 border-2 border-red-200 text-red-700 px-6 py-4 rounded-2xl mb-6">
            <p className="font-semibold mb-1">Error loading projects</p>
            <p className="text-sm">{error}</p>
          </div>
        )}

        {/* Projects List */}
        {!loading && (
          <div className="space-y-4">
            {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-2xl border border-gray-200 p-8 hover:shadow-lg transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>

                  {/* Meta Info */}
                  <div className="flex flex-wrap items-center gap-4 text-gray-500 mb-4">
                    <span className="flex items-center gap-1.5">
                      <DollarSign className="w-4 h-4" />
                      <span className="font-semibold text-gray-900">${project.budget}</span>
                    </span>
                    {project.deadline && (
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        {project.deadline}
                      </span>
                    )}
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4" />
                      {project.postedBy.location}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4" />
                      {project.postedAt}
                    </span>
                  </div>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2">
                    {project.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-violet-100 text-violet-700 rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Apply Button */}
                <button
                  onClick={() => handleApply(project)}
                  className="ml-6 px-6 py-3 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition-colors flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Apply
                </button>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center gap-4">
                  <div className="text-sm text-gray-500">
                    Posted by <span className="font-medium text-gray-900">{project.postedBy.name}</span>
                  </div>
                  <button
                    onClick={() => handleViewDetails(project)}
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                  >
                    View Details →
                  </button>
                </div>
                <div className="text-sm text-gray-500">
                  {project.applicants} applicant{project.applicants !== 1 ? 's' : ''}
                </div>
              </div>
            </div>
            ))}
          </div>
        )}

        {!loading && filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <p className="text-xl text-gray-500">No projects found matching your search.</p>
          </div>
        )}
      </div>

      {/* Apply Modal */}
      {showApplyModal && selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowApplyModal(false)} />
          <div className="relative bg-white rounded-3xl max-w-2xl w-full shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <button
                onClick={() => setShowApplyModal(false)}
                className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>

              <h2 className="text-3xl font-bold mb-2">Apply for Project</h2>
              <p className="text-xl text-gray-600 mb-8">{selectedProject.title}</p>

              {/* Application Form */}
              <div className="space-y-6">
                {/* Message */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Why are you a good fit? *
                  </label>
                  <textarea
                    value={applyForm.message}
                    onChange={(e) => setApplyForm({ ...applyForm, message: e.target.value })}
                    placeholder="Explain your experience and why you're the right person for this project..."
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-black resize-none"
                  />
                </div>

                {/* Budget & Time */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Your Price (USD) *
                    </label>
                    <input
                      type="number"
                      value={applyForm.proposedBudget}
                      onChange={(e) => setApplyForm({ ...applyForm, proposedBudget: e.target.value })}
                      placeholder="500"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-black"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Timeline (e.g., "2 weeks")
                    </label>
                    <input
                      type="text"
                      value={applyForm.estimatedTime}
                      onChange={(e) => setApplyForm({ ...applyForm, estimatedTime: e.target.value })}
                      placeholder="2 weeks"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-black"
                    />
                  </div>
                </div>

                {/* Contact Info */}
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-sm text-gray-600">
                    If selected, the project owner will contact you via <strong>{userData?.email || 'your email'}</strong> or Telegram.
                  </p>
                </div>

                {/* Submit */}
                <div className="flex gap-4 pt-4">
                  <button
                    onClick={() => setShowApplyModal(false)}
                    className="px-6 py-3 border border-gray-200 rounded-full font-medium hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSubmitApplication}
                    disabled={!applyForm.message || !applyForm.proposedBudget}
                    className="flex-1 px-6 py-3 bg-black text-white rounded-full font-medium hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Submit Application
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Project Details Modal */}
      {showDetailsModal && selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowDetailsModal(false)} />
          <div className="relative bg-white rounded-3xl max-w-3xl w-full shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <button
                onClick={() => setShowDetailsModal(false)}
                className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header */}
              <div className="mb-6">
                <h2 className="text-3xl font-bold mb-3">{selectedProject.title}</h2>
                <div className="flex items-center gap-2 text-gray-500">
                  <Clock className="w-4 h-4" />
                  <span>Posted {selectedProject.postedAt}</span>
                  <span className="mx-2">•</span>
                  <span>{selectedProject.applicants} applicants</span>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3">Project Description</h3>
                <p className="text-gray-700 leading-relaxed">{selectedProject.description}</p>
              </div>

              {/* Budget & Deadline */}
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="flex items-center gap-2 text-gray-600 mb-1">
                    <DollarSign className="w-4 h-4" />
                    <span className="text-sm font-medium">Budget</span>
                  </div>
                  <p className="text-2xl font-bold">${selectedProject.budget}</p>
                </div>
                {selectedProject.deadline && (
                  <div className="bg-gray-50 rounded-xl p-4">
                    <div className="flex items-center gap-2 text-gray-600 mb-1">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm font-medium">Deadline</span>
                    </div>
                    <p className="text-xl font-semibold">{selectedProject.deadline}</p>
                  </div>
                )}
              </div>

              {/* Skills Required */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3">Skills Required</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-violet-100 text-violet-700 rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Project Owner */}
              <div className="mb-8 pb-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold mb-3">Project Owner</h3>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg">
                      {selectedProject.postedBy.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{selectedProject.postedBy.name}</p>
                    <div className="flex items-center gap-1 text-gray-500 text-sm">
                      <MapPin className="w-3 h-3" />
                      {selectedProject.postedBy.location}
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4">
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="px-6 py-3 border border-gray-200 rounded-full font-medium hover:bg-gray-50"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    setShowDetailsModal(false);
                    handleApply(selectedProject);
                  }}
                  className="flex-1 px-6 py-3 bg-black text-white rounded-full font-medium hover:bg-gray-800 flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Apply for this Project
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectFeed;
