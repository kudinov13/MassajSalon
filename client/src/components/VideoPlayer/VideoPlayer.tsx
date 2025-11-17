import React from 'react';
import styles from './VideoPlayer.module.css';

interface VideoPlayerProps {
  videoUrl: string;
  title: string;
  description?: string;
  duration?: string;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ 
  videoUrl, 
  title, 
  description, 
  duration 
}) => {
  return (
    <div className={styles.videoPlayer}>
      <div className={styles.videoHeader}>
        <h3>{title}</h3>
        {duration && <span className={styles.duration}>⏱️ {duration}</span>}
      </div>
      
      <div className={styles.videoContainer}>
        <video 
          controls 
          className={styles.video}
          poster="/api/placeholder/800/450"
        >
          <source src={videoUrl} type="video/mp4" />
          Ваш браузер не поддерживает видео элементы.
        </video>
      </div>
      
      {description && (
        <div className={styles.videoDescription}>
          <p>{description}</p>
        </div>
      )}
    </div>
  );
};

export default VideoPlayer;