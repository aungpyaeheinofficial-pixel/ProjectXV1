import React, { useState, useEffect } from 'react';
import { ToastProvider } from './ToastContext.jsx';
import ProjectXLanding from './ProjectXLanding.jsx';
import ProjectXAuth from './ProjectXAuth.jsx';
import ProjectFeed from './ProjectFeed.jsx';
import MyWork from './MyWork.jsx';
import ProfilePage from './ProfilePage.jsx';
import SettingsPage from './SettingsPage.jsx';
import ProjectOwnerDashboard from './ProjectOwnerDashboard.jsx';
import PostProject from './PostProject.jsx';

const App = () => {
  const [currentView, setCurrentView] = useState('landing'); // 'landing', 'auth', 'projects', 'my-work', 'profile', 'settings', 'employer', 'post-project'
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userData, setUserData] = useState(null);
  const [userRole, setUserRole] = useState('job_seeker'); // Always job_seeker by default
  const [isMessagesOpen, setIsMessagesOpen] = useState(false);
  const [postedProjects, setPostedProjects] = useState([]); // Store user's posted projects
  const [loading, setLoading] = useState(false); // No need for initial auth check

  // Check for existing session in localStorage on mount
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('projectx_user');
      if (savedUser) {
        try {
          const user = JSON.parse(savedUser);
          if (user && user.id && user.email) {
            setIsAuthenticated(true);
            setUserData(user);
            setCurrentView('projects'); // Auto-navigate to projects if authenticated
          } else {
            // Invalid user data, remove it
            localStorage.removeItem('projectx_user');
          }
        } catch (error) {
          console.error('Error loading saved user:', error);
          localStorage.removeItem('projectx_user');
        }
      }
    } catch (error) {
      // localStorage might not be available (e.g., in private browsing)
      console.warn('localStorage not available:', error);
    }
  }, []);

  // Handle authentication completion
  const handleAuthComplete = (user) => {
    setIsAuthenticated(true);
    setUserData(user);
    setUserRole('job_seeker');
    setCurrentView('projects'); // Land on Browse Projects page
  };

  // Handle navigation between pages
  const handleNavigate = (view) => {
    setCurrentView(view);
  };

  // Handle logout
  const handleLogout = () => {
    try {
      localStorage.removeItem('projectx_user');
    } catch (error) {
      console.warn('Error clearing localStorage:', error);
    }
    setIsAuthenticated(false);
    setUserData(null);
    setUserRole('job_seeker');
    setCurrentView('landing');
  };

  const handleOpenMessages = () => setIsMessagesOpen(true);
  const handleCloseMessages = () => setIsMessagesOpen(false);

  // Handle posting a new project
  const handlePostProject = (projectData) => {
    const newProject = {
      id: Date.now(),
      ...projectData,
      postedBy: {
        name: userData?.fullName || userData?.name || 'Anonymous',
        location: userData?.location || 'Myanmar'
      },
      postedAt: 'just now',
      status: 'open',
      applicants: 0
    };
    setPostedProjects([newProject, ...postedProjects]);
  };

  // Show loading state while checking session
  if (loading) {
    return (
      <ToastProvider>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-black border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading...</p>
          </div>
        </div>
      </ToastProvider>
    );
  }

  // Render based on current view
  if (currentView === 'landing') {
    return (
      <ToastProvider>
        <ProjectXLanding onGetStarted={() => setCurrentView('auth')} />
      </ToastProvider>
    );
  }

  if (currentView === 'auth') {
    return (
      <ToastProvider>
        <ProjectXAuth
          onBack={() => setCurrentView('landing')}
          onAuthComplete={handleAuthComplete}
        />
      </ToastProvider>
    );
  }

  // All other views require authentication
  if (!isAuthenticated) {
    return (
      <ToastProvider>
        <ProjectXLanding onGetStarted={() => setCurrentView('auth')} />
      </ToastProvider>
    );
  }

  // Main app views (authenticated)
  return (
    <ToastProvider>
      {currentView === 'projects' && (
        <ProjectFeed
          userData={userData}
          userRole={userRole}
          onNavigate={handleNavigate}
          onOpenMessages={handleOpenMessages}
          onLogout={handleLogout}
          postedProjects={postedProjects}
        />
      )}

      {currentView === 'my-work' && (
        <MyWork
          userData={userData}
          userRole={userRole}
          onNavigate={handleNavigate}
          onOpenMessages={handleOpenMessages}
          onLogout={handleLogout}
        />
      )}

      {currentView === 'profile' && (
        <ProfilePage
          userData={userData}
          userRole={userRole}
          onNavigate={handleNavigate}
          onOpenMessages={handleOpenMessages}
          onLogout={handleLogout}
        />
      )}

      {currentView === 'settings' && (
        <SettingsPage
          userData={userData}
          userRole={userRole}
          onNavigate={handleNavigate}
          onOpenMessages={handleOpenMessages}
          onLogout={handleLogout}
        />
      )}

      {currentView === 'employer' && (
        <ProjectOwnerDashboard
          userData={userData}
          userRole={userRole}
          onNavigate={handleNavigate}
          onOpenMessages={handleOpenMessages}
          onLogout={handleLogout}
        />
      )}

      {currentView === 'post-project' && (
        <PostProject
          userData={userData}
          userRole={userRole}
          onNavigate={handleNavigate}
          onOpenMessages={handleOpenMessages}
          onLogout={handleLogout}
          onPostProject={handlePostProject}
        />
      )}

      {/* Messaging Drawer - Placeholder for future */}
      {isMessagesOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center" onClick={handleCloseMessages}>
          <div className="bg-white rounded-3xl p-8 max-w-md" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-2xl font-bold mb-4">Messages</h2>
            <p className="text-gray-600 mb-6">Coming soon! For now, use email or Telegram to contact project owners and builders.</p>
            <button
              onClick={handleCloseMessages}
              className="w-full py-3 bg-black text-white rounded-full font-medium hover:bg-gray-800"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </ToastProvider>
  );
};

export default App;
