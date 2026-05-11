import React from 'react';
import './PostSkeleton.css';

const PostSkeleton = () => {
  return (
    <div className="post-skeleton">
      <div className="skeleton-header">
        <div className="skeleton-avatar pulse"></div>
        <div className="skeleton-user-info">
          <div className="skeleton-text pulse w-30"></div>
          <div className="skeleton-text pulse w-20"></div>
        </div>
      </div>
      <div className="skeleton-image pulse"></div>
      <div className="skeleton-actions">
        <div className="skeleton-icon pulse"></div>
        <div className="skeleton-icon pulse"></div>
        <div className="skeleton-icon pulse"></div>
      </div>
      <div className="skeleton-footer">
        <div className="skeleton-text pulse w-40"></div>
        <div className="skeleton-text pulse w-80"></div>
      </div>
    </div>
  );
};

export default PostSkeleton;
