import React, { useState } from 'react';
import { Heart, MessageCircle, Repeat2, Bookmark, MoreHorizontal } from 'lucide-react';
import PostModal from './PostModal';
import './Post.css';

const Post = ({ post }) => {
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [isSaved, setIsSaved] = useState(post.isSaved);
  const [likeCount, setLikeCount] = useState(post.likes);
  const [commentCount, setCommentCount] = useState(post.comments);
  const [isReposted, setIsReposted] = useState(false);
  const [repostCount, setRepostCount] = useState(12);
  const [showHeartAnim, setShowHeartAnim] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleLike = (e) => {
    e.stopPropagation();
    setIsLiked(!isLiked);
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  const handleSave = (e) => {
    e.stopPropagation();
    setIsSaved(!isSaved);
  };

  const handleRepost = (e) => {
    e.stopPropagation();
    setIsReposted(!isReposted);
    setRepostCount(prev => isReposted ? prev - 1 : prev + 1);
  };

  const handleAddComment = () => {
    setCommentCount(prev => prev + 1);
  };

  const handleDoubleClick = (e) => {
    e.stopPropagation();
    if (!post.image) return; // Only heart pop if there's an image
    if (!isLiked) {
      setIsLiked(true);
      setLikeCount(prev => prev + 1);
    }
    setShowHeartAnim(true);
    setTimeout(() => setShowHeartAnim(false), 1000);
  };

  return (
    <>
      <article className="post" onClick={() => setIsModalOpen(true)}>
        <div className="post-avatar-container">
          <img src={post.user.profilePic} alt={post.user.username} className="post-avatar" />
        </div>
        
        <div className="post-content-container">
          {/* Post Header */}
          <div className="post-header">
            <div className="post-user-info">
              <span className="post-name">{post.user.username}</span>
              <span className="post-username">@{post.user.username}</span>
              <span className="post-dot">·</span>
              <span className="post-time">{post.timestamp}</span>
            </div>
            <button className="icon-btn-small" onClick={(e) => e.stopPropagation()}><MoreHorizontal size={18} /></button>
          </div>

          {/* Post Text */}
          <div className="post-caption">
            {post.caption}
          </div>

          {/* Post Image */}
          {post.image && (
            <div className="post-image-container" onDoubleClick={handleDoubleClick}>
              <img src={post.image} alt="Post content" className="post-image" />
              {showHeartAnim && <Heart className="heart-anim" fill="white" color="white" size={80} />}
            </div>
          )}

          {/* Post Actions */}
          <div className="post-actions">
            <div className="action-item reply" onClick={(e) => { e.stopPropagation(); setIsModalOpen(true); }}>
              <div className="action-icon-bg"><MessageCircle size={18} /></div>
              <span>{commentCount.toLocaleString()}</span>
            </div>
            <div className={`action-item repost ${isReposted ? 'reposted' : ''}`} onClick={handleRepost}>
              <div className="action-icon-bg"><Repeat2 size={18} color={isReposted ? "var(--accent-color)" : "currentColor"} /></div>
              <span style={{color: isReposted ? "var(--accent-color)" : "inherit"}}>{repostCount.toLocaleString()}</span>
            </div>
            <div className={`action-item like ${isLiked ? 'liked' : ''}`} onClick={handleLike}>
              <div className="action-icon-bg">
                <Heart size={18} fill={isLiked ? "var(--heart-color)" : "none"} className={isLiked ? "heart-pop" : ""} />
              </div>
              <span>{likeCount.toLocaleString()}</span>
            </div>
            <div className={`action-item save ${isSaved ? 'saved' : ''}`} onClick={handleSave}>
              <div className="action-icon-bg">
                <Bookmark size={18} fill={isSaved ? "currentColor" : "none"} />
              </div>
            </div>
          </div>
        </div>
      </article>

      {isModalOpen && (
        <PostModal 
          post={{...post, likes: likeCount, comments: commentCount}} 
          isLiked={isLiked}
          onLike={handleLike}
          onAddComment={handleAddComment}
          onClose={() => setIsModalOpen(false)} 
        />
      )}
    </>
  );
};

export default Post;
