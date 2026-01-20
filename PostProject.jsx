import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Briefcase,
  DollarSign,
  Calendar,
  FileText,
  Tag
} from 'lucide-react';
import { EnhancedHeader } from './EnhancedLiquidNav.jsx';
import { useToast } from './ToastContext.jsx';

const PostProject = ({ userData, userRole, onNavigate, onOpenMessages, onLogout, onPostProject }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    budget: '',
    deadline: '',
    skills: []
  });
  const [skillInput, setSkillInput] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const toast = useToast();

  const handleAddSkill = () => {
    if (skillInput.trim() && formData.skills.length < 8) {
      setFormData(prev => ({
        ...prev,
        skills: [...prev.skills, skillInput.trim()]
      }));
      setSkillInput('');
    }
  };

  const handleRemoveSkill = (index) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description || !formData.budget) {
      toast?.showError('Please fill all required fields');
      return;
    }

    if (!userData?.id) {
      toast?.showError('You must be logged in to post a project');
      return;
    }

    setLoading(true);

    try {
      // Save project to localStorage
      const newProject = {
        id: Date.now(),
        title: formData.title,
        description: formData.description,
        budget: parseInt(formData.budget),
        deadline: formData.deadline || null,
        skills: formData.skills.length > 0 ? formData.skills : [],
        owner_id: userData.id,
        status: 'open',
        applicants: 0,
        postedBy: {
          name: userData.fullName || userData.name || 'Anonymous',
          location: userData.location || 'Myanmar',
          email: userData.email || ''
        },
        postedAt: 'just now',
        created_at: new Date().toISOString()
      };

      // Get existing projects from localStorage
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
      
      projects.push(newProject);
      try {
        localStorage.setItem('projectx_projects', JSON.stringify(projects));
      } catch (storageError) {
        console.warn('Error saving project to localStorage:', storageError);
        toast?.showError('Project saved locally but may not persist.');
      }

      // Also call the local callback for immediate UI update
      if (onPostProject) {
        onPostProject({
          id: newProject.id,
          title: formData.title,
          description: formData.description,
          budget: parseInt(formData.budget),
          deadline: formData.deadline,
          skills: formData.skills,
          postedBy: newProject.postedBy,
          postedAt: newProject.postedAt,
          status: 'open',
          applicants: 0
        });
      }

      toast?.showSuccess('Project posted successfully!');
      setSubmitted(true);
      
      setTimeout(() => {
        onNavigate('projects');
      }, 2000);
    } catch (err) {
      console.error('Error posting project:', err);
      toast?.showError(err.message || 'Failed to post project. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-md text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold mb-3">Project Posted!</h1>
          <p className="text-gray-600 mb-6">
            Your project is now live. Builders will start applying soon.
          </p>
          <button
            onClick={() => onNavigate('projects')}
            className="px-8 py-3 bg-black text-white rounded-full font-medium hover:bg-gray-800"
          >
            Back to Projects
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <EnhancedHeader
        userData={userData}
        userRole={userRole}
        activeTab="post-project"
        onNavigate={onNavigate}
        onOpenMessages={onOpenMessages}
        onLogout={onLogout}
      />

      <div className="max-w-3xl mx-auto px-8 py-12">
        {/* Header */}
        <button
          onClick={() => onNavigate('projects')}
          className="flex items-center gap-2 text-gray-600 hover:text-black mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Projects
        </button>

        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-3">Post a Project</h1>
          <p className="text-xl text-gray-600">
            Describe your project and find builders to help you complete it.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Project Title */}
          <div className="bg-white rounded-2xl border border-gray-200 p-8">
            <label className="flex items-center gap-2 text-lg font-semibold mb-4">
              <Briefcase className="w-5 h-5" />
              Project Title *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g., Build an e-commerce website"
              className="w-full px-6 py-4 border border-gray-200 rounded-xl outline-none focus:border-black text-lg"
              required
            />
          </div>

          {/* Project Description */}
          <div className="bg-white rounded-2xl border border-gray-200 p-8">
            <label className="flex items-center gap-2 text-lg font-semibold mb-4">
              <FileText className="w-5 h-5" />
              Project Description *
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe what you need built, key features, and any specific requirements..."
              rows={8}
              className="w-full px-6 py-4 border border-gray-200 rounded-xl outline-none focus:border-black resize-none text-lg"
              required
            />
            <p className="text-sm text-gray-500 mt-3">
              Be specific about what you need. Good descriptions get better applications.
            </p>
          </div>

          {/* Budget & Deadline */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-gray-200 p-8">
              <label className="flex items-center gap-2 text-lg font-semibold mb-4">
                <DollarSign className="w-5 h-5" />
                Budget (USD) *
              </label>
              <input
                type="number"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                placeholder="e.g., 500"
                className="w-full px-6 py-4 border border-gray-200 rounded-xl outline-none focus:border-black text-lg"
                required
              />
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-8">
              <label className="flex items-center gap-2 text-lg font-semibold mb-4">
                <Calendar className="w-5 h-5" />
                Deadline
              </label>
              <input
                type="date"
                value={formData.deadline}
                onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                className="w-full px-6 py-4 border border-gray-200 rounded-xl outline-none focus:border-black text-lg"
              />
            </div>
          </div>

          {/* Skills Required */}
          <div className="bg-white rounded-2xl border border-gray-200 p-8">
            <label className="flex items-center gap-2 text-lg font-semibold mb-4">
              <Tag className="w-5 h-5" />
              Skills Required
            </label>
            <div className="flex gap-3 mb-4">
              <input
                type="text"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())}
                placeholder="e.g., React, Node.js, Design"
                className="flex-1 px-6 py-3 border border-gray-200 rounded-xl outline-none focus:border-black"
              />
              <button
                type="button"
                onClick={handleAddSkill}
                className="px-6 py-3 bg-gray-100 hover:bg-gray-200 rounded-xl font-medium transition-colors"
              >
                Add
              </button>
            </div>
            {formData.skills.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {formData.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-violet-100 text-violet-700 rounded-full text-sm flex items-center gap-2"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(index)}
                      className="hover:text-violet-900"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Submit Button */}
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="px-8 py-4 border border-gray-200 rounded-full font-medium hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!formData.title || !formData.description || !formData.budget || loading}
              className="flex-1 px-8 py-4 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Posting...' : 'Post Project (Free)'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostProject;
