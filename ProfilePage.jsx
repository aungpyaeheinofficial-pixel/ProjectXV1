import React, { useRef, useState } from 'react';
import { EnhancedHeader } from './EnhancedLiquidNav.jsx';
import {
  User,
  MapPin,
  Mail,
  Edit3,
  Camera,
  Check,
  X,
  MessageCircle
} from 'lucide-react';

const ProfilePage = ({ userData, userRole, onNavigate, onLogout, onOpenMessages }) => {
  const [isEditing, setIsEditing] = useState(false);
  const avatarInputRef = useRef(null);
  const [avatarError, setAvatarError] = useState('');

  const [profile, setProfile] = useState({
    name: userData?.name || 'Aung Pyae Hein',
    email: userData?.email || 'aungpyaehein@example.com',
    location: userData?.location || 'Yangon, Myanmar',
    bio: 'Builder focused on getting projects done. Available for web development and design projects.',
    telegram: '@aungpyaehein',
    avatarUrl: '',
    pastProjects: [
      { id: 1, title: 'E-commerce Website', description: 'Built online store for local business', completedAt: '2024-01' },
      { id: 2, title: 'Mobile App UI Design', description: 'Designed interface for delivery app', completedAt: '2023-12' },
      { id: 3, title: 'Company Dashboard', description: 'Analytics dashboard for SME', completedAt: '2023-11' }
    ]
  });

  const [editForm, setEditForm] = useState(profile);

  const fileToDataUrl = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.onload = () => resolve(reader.result);
      reader.readAsDataURL(file);
    });

  const handleAvatarFile = async (file) => {
    setAvatarError('');
    if (!file) return;
    if (!file.type?.startsWith('image/')) {
      setAvatarError('Please choose an image file.');
      return;
    }
    const maxBytes = 6 * 1024 * 1024;
    if (file.size > maxBytes) {
      setAvatarError('Image is too large. Please use a file under 6MB.');
      return;
    }
    try {
      const dataUrl = await fileToDataUrl(file);
      setEditForm((prev) => ({ ...prev, avatarUrl: dataUrl }));
    } catch {
      setAvatarError('Could not load that image. Please try another file.');
    }
  };

  const handleSave = () => {
    setProfile(editForm);
    setIsEditing(false);
    setAvatarError('');
  };

  const handleCancel = () => {
    setEditForm(profile);
    setIsEditing(false);
    setAvatarError('');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <EnhancedHeader
        userData={userData}
        userRole={userRole}
        activeTab="profile"
        onNavigate={onNavigate}
        onOpenMessages={onOpenMessages}
        onLogout={onLogout}
        onSettings={() => onNavigate('settings')}
        showPostButton={false}
      />

      {/* Profile Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-8 py-8">
          <div className="flex items-start gap-8">
            {/* Avatar */}
            <div className="relative group flex-shrink-0">
              <input
                ref={avatarInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  e.target.value = '';
                  handleAvatarFile(f);
                }}
              />
              <div className="w-32 h-32 bg-gradient-to-br from-violet-500 to-purple-600 rounded-3xl shadow-xl overflow-hidden flex items-center justify-center ring-4 ring-white">
                {(isEditing ? editForm.avatarUrl : profile.avatarUrl) ? (
                  <img
                    src={(isEditing ? editForm.avatarUrl : profile.avatarUrl)}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-white font-bold text-5xl">
                    {(profile.name?.charAt(0) || 'A').toUpperCase()}
                  </span>
                )}
              </div>
              {isEditing && (
                <button
                  type="button"
                  onClick={() => avatarInputRef.current?.click()}
                  className="absolute inset-0 bg-black/50 rounded-3xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Camera className="w-8 h-8 text-white" />
                </button>
              )}
            </div>

            {/* Info */}
            <div className="flex-1">
              {!isEditing ? (
                <>
                  <h1 className="text-4xl font-bold mb-2">{profile.name}</h1>
                  <div className="flex flex-wrap items-center gap-4 text-gray-500 mb-4">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4" />
                      {profile.location}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Mail className="w-4 h-4" />
                      {profile.email}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MessageCircle className="w-4 h-4" />
                      {profile.telegram}
                    </span>
                  </div>
                  <p className="text-lg text-gray-600 leading-relaxed">{profile.bio}</p>
                </>
              ) : (
                <div className="space-y-3">
                  {avatarError && <p className="text-red-600 text-sm">{avatarError}</p>}
                  <input
                    type="text"
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    className="text-3xl font-bold bg-white border border-gray-200 rounded-xl px-4 py-2 w-full outline-none focus:border-black"
                    placeholder="Your name"
                  />
                  <div className="grid grid-cols-3 gap-3">
                    <input
                      type="text"
                      value={editForm.location}
                      onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                      className="bg-white border border-gray-200 rounded-xl px-4 py-2 outline-none focus:border-black"
                      placeholder="Location"
                    />
                    <input
                      type="email"
                      value={editForm.email}
                      onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                      className="bg-white border border-gray-200 rounded-xl px-4 py-2 outline-none focus:border-black"
                      placeholder="Email"
                    />
                    <input
                      type="text"
                      value={editForm.telegram}
                      onChange={(e) => setEditForm({ ...editForm, telegram: e.target.value })}
                      className="bg-white border border-gray-200 rounded-xl px-4 py-2 outline-none focus:border-black"
                      placeholder="Telegram"
                    />
                  </div>
                  <textarea
                    value={editForm.bio}
                    onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                    rows={3}
                    className="w-full text-lg text-gray-600 bg-white border border-gray-200 rounded-xl p-4 outline-none focus:border-black resize-none"
                    placeholder="Tell us about yourself..."
                  />
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="px-6 py-3 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition-all flex items-center gap-2"
                >
                  <Edit3 className="w-4 h-4" />
                  Edit Profile
                </button>
              ) : (
                <>
                  <button
                    onClick={handleCancel}
                    className="px-6 py-3 bg-white border border-gray-200 rounded-full font-medium hover:bg-gray-50 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    className="px-6 py-3 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition-all flex items-center gap-2"
                  >
                    <Check className="w-4 h-4" />
                    Save
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Past Projects */}
      <div className="max-w-4xl mx-auto px-8 py-10">
        <h2 className="text-2xl font-semibold mb-6">Past Projects</h2>
        <div className="space-y-4">
          {profile.pastProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-lg transition-all"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-gray-600 mb-2">{project.description}</p>
                  <p className="text-sm text-gray-400">Completed: {project.completedAt}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
