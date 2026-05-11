import React, { useState } from 'react';
import { X, Heart, MessageCircle, Send, Smile } from 'lucide-react';
import { currentUser } from '../data/dummy';
import './PostModal.css';

const PostModal = ({ post, isLiked, onLike, onAddComment, onClose }) => {
  const [comments, setComments] = useState([
    { id: 1, user: { username: 'random_user', profilePic: 'https://i.pravatar.cc/150?u=random' }, text: 'This is amazing! 🔥', time: '1h' },
    { id: 2, user: { username: 'fan_account', profilePic: 'https://i.pravatar.cc/150?u=fan' }, text: 'So true! 😂', time: '30m' }
  ]);
  const [newComment, setNewComment] = useState('');

  const handleAddComment = () => {
    if (!newComment.trim()) return;
    
    setComments([
      ...comments,
      {
        id: Date.now(),
        user: { username: currentUser.username, profilePic: currentUser.profilePic },
        text: newComment,
        time: 'Just now'
      }
    ]);
    setNewComment('');
    if (onAddComment) onAddComment();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <button className="modal-close-btn"><X size={24} /></button>
      
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        {post.image && (
          <div className="modal-image-container">
            <img src={post.image} alt="Post content" className="modal-image" />
          </div>
        )}
        
        <div className="modal-sidebar">
          {/* Header */}
          <div className="modal-header">
            <img src={post.user.profilePic} alt={post.user.username} className="modal-avatar" />
            <span className="modal-username">{post.user.username}</span>
          </div>
          
          {/* Comments Area */}
          <div className="modal-comments">
            <div className="comment-item caption-item">
              <img src={post.user.profilePic} alt={post.user.username} className="comment-avatar" />
              <div className="comment-text-container">
                <span className="comment-username">{post.user.username}</span>
                <span className="comment-text">{post.caption}</span>
              </div>
            </div>
            
            {comments.map(c => (
              <div key={c.id} className="comment-item">
                <img src={c.user.profilePic} alt={c.user.username} className="comment-avatar" />
                <div className="comment-text-container">
                  <span className="comment-username">{c.user.username}</span>
                  <span className="comment-text">{c.text}</span>
                  <div className="comment-meta">
                    <span>{c.time}</span>
                    <span className="comment-reply">Reply</span>
                  </div>
                </div>
                <button className="comment-like-btn"><Heart size={12} /></button>
              </div>
            ))}
          </div>
          
          {/* Modal Actions */}
          <div className="modal-actions-container">
            <div className="modal-actions">
              <button 
                className="icon-btn-small" 
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                onClick={(e) => { e.stopPropagation(); onLike(e); }}
              >
                <Heart size={24} fill={isLiked ? "var(--heart-color)" : "none"} color={isLiked ? "var(--heart-color)" : "currentColor"} />
              </button>
              <MessageCircle size={24} />
            </div>
            <span className="modal-likes">{post.likes.toLocaleString()} likes</span>
            <span className="modal-time">{post.timestamp}</span>
          </div>
          
          {/* Add Comment */}
          <div className="modal-add-comment">
            <Smile size={24} className="smile-icon" />
            <input 
              type="text" 
              placeholder="Add a comment..." 
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddComment()}
            />
            <button 
              className="post-comment-btn" 
              disabled={!newComment.trim()}
              onClick={handleAddComment}
            >
              Post
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostModal;
