import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { getAllUsers, currentUser, postsData } from '../data/dummy';
import { Calendar, MapPin, Link as LinkIcon, Edit2, X } from 'lucide-react';
import Post from '../components/Post';
import './Profile.css';

const Profile = () => {
  const { username } = useParams();
  
  // Find user by username, default to current user
  const user = username 
    ? getAllUsers().find(u => u.username === username) || currentUser
    : currentUser;
    
  const isOwnProfile = user.username === currentUser.username;
  
  const [activeTab, setActiveTab] = useState('posts');
  const [isFollowing, setIsFollowing] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  
  // State for edit form
  const [editForm, setEditForm] = useState({
    fullName: user.fullName,
    bio: user.bio
  });

  const userPosts = postsData.filter(post => post.user.username === user.username);
  
  const tabs = [
    { id: 'posts', label: 'Posts' },
    { id: 'replies', label: 'Replies' },
    { id: 'highlights', label: 'Highlights' },
    { id: 'media', label: 'Media' },
    { id: 'links', label: 'Links' }
  ];

  const handleSaveProfile = () => {
    // In a real app, this would make an API call
    // For now, we'll just close the modal. State won't persist without context/redux.
    setIsEditModalOpen(false);
  };

  return (
    <div className="profile-page">
      <div className="profile-header-image"></div>
      
      <div className="profile-info-container">
        <div className="profile-actions-row">
          <img src={user.profilePic} alt={user.fullName} className="profile-avatar-large" />
          {isOwnProfile ? (
            <button className="edit-profile-btn" onClick={() => setIsEditModalOpen(true)}>Edit profile</button>
          ) : (
            <button 
              className={`follow-profile-btn ${isFollowing ? 'following' : ''}`}
              onClick={() => setIsFollowing(!isFollowing)}
            >
              {isFollowing ? 'Following' : 'Follow'}
            </button>
          )}
        </div>
        
        <div className="profile-details">
          <h2 className="profile-name">{isOwnProfile ? editForm.fullName : user.fullName}</h2>
          <span className="profile-username">@{user.username}</span>
          
          <p className="profile-bio">{isOwnProfile ? editForm.bio : user.bio}</p>
          
          <div className="profile-meta">
            <span className="meta-item"><MapPin size={16} /> New York, USA</span>
            <span className="meta-item"><LinkIcon size={16} /> <a href="#">linktr.ee/{user.username}</a></span>
            <span className="meta-item"><Calendar size={16} /> Joined September 2018</span>
          </div>
          
          <div className="profile-stats">
            <span className="stat-item"><strong>{user.following}</strong> Following</span>
            <span className="stat-item"><strong>{user.followers}</strong> Followers</span>
          </div>
        </div>
      </div>
      
      <div className="profile-tabs">
        {tabs.map(tab => (
          <button 
            key={tab.id}
            className={`profile-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      
      <div className="profile-content">
        {activeTab === 'posts' && (
          <div className="profile-posts-grid">
            {userPosts.length > 0 ? (
               userPosts.map(post => <Post key={post.id} post={post} />)
            ) : (
              <div className="empty-state">
                <h3>No posts yet</h3>
                <p>When {user.fullName} posts something, it will show up here.</p>
              </div>
            )}
          </div>
        )}
        
        {activeTab !== 'posts' && (
          <div className="empty-state">
             <h3>Nothing to see here yet</h3>
             <p>This section is empty.</p>
          </div>
        )}
      </div>

      {/* Edit Profile Modal */}
      {isEditModalOpen && (
        <div className="edit-modal-overlay">
          <div className="edit-modal">
            <div className="edit-modal-header">
              <div className="header-left">
                <button className="close-icon-btn" onClick={() => setIsEditModalOpen(false)}>
                  <X size={24} />
                </button>
                <h2>Edit profile</h2>
              </div>
              <button className="save-btn" onClick={handleSaveProfile}>Save</button>
            </div>
            
            <div className="edit-modal-body">
              <div className="edit-cover-photo"></div>
              <div className="edit-avatar-section">
                <img src={user.profilePic} alt="Avatar" className="edit-avatar" />
              </div>
              
              <div className="edit-input-group">
                <label>Name</label>
                <input 
                  type="text" 
                  value={editForm.fullName} 
                  onChange={e => setEditForm({...editForm, fullName: e.target.value})}
                />
              </div>
              
              <div className="edit-input-group">
                <label>Bio</label>
                <textarea 
                  value={editForm.bio}
                  onChange={e => setEditForm({...editForm, bio: e.target.value})}
                  rows={3}
                ></textarea>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
