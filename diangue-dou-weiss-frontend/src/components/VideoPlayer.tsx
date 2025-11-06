// // src/components/VideoPlayer.tsx
// import React, { useRef } from 'react';

// interface VideoPlayerProps {
//   videoUrl: string;
// }

// const VideoPlayer: React.FC<VideoPlayerProps> = ({ videoUrl }) => {
//   const videoRef = useRef<HTMLVideoElement>(null);

//   const handlePlay = () => {
//     videoRef.current?.play();
//   };

//   const handlePause = () => {
//     videoRef.current?.pause();
//   };

//   const handleStop = () => {
//     if (videoRef.current) {
//       videoRef.current.currentTime = 0;
//       videoRef.current.pause();
//     }
//   };

//   return (
//     <div className="video-player bg-black rounded-lg overflow-hidden">
//       <video 
//         ref={videoRef}
//         controls 
//         className="w-full h-auto max-w-4xl mx-auto"
//         poster="/video-poster.jpg" 
//       >
//         <source src={videoUrl} type="video/mp4" />
//         Votre navigateur ne supporte pas la lecture de vidéos.
//       </video>

//       <div className="bg-gray-800 p-4 flex justify-center space-x-4">
//         <button 
//           className="bg-green-500 text-white px-6 py-2 rounded-lg text-lg font-bold"
//           onClick={handlePlay}
//         >
//           ▶ Jouer
//         </button>
//         <button 
//           className="bg-red-500 text-white px-6 py-2 rounded-lg text-lg font-bold"
//           onClick={handlePause}
//         >
//           ⏸ Pause
//         </button>
//         <button 
//           className="bg-yellow-500 text-white px-6 py-2 rounded-lg text-lg font-bold"
//           onClick={handleStop}
//         >
//           ⏹ Arrêter
//         </button>
//       </div>
//     </div>
//   );
// };

// export default VideoPlayer;

// src/components/VideoPlayer.tsx
import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Course } from '../types';

const VideoPlayer: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [course, setCourse] = useState<Course | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [playbackRate, setPlaybackRate] = useState(1);

  useEffect(() => {
    if (location.state && location.state.course) {
      setCourse(location.state.course);
    } else {
      // Rediriger si pas de cours
      navigate('/mes-cours');
    }
  }, [location, navigate]);

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
      setDuration(videoRef.current.duration || 0);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.volume = newVolume;
      setVolume(newVolume);
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  if (!course) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Chargement...</span>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="min-vh-100 text-white"
      style={{
        background: 'linear-gradient(135deg, #dc3545 0%, #007bff 100%)',
      }}
    >
      {/* Header */}
      <div className="container py-4">
        <div className="d-flex align-items-center mb-4">
          <button 
            className="btn btn-outline-light me-3"
            onClick={() => navigate('/mes-cours')}
          >
            <i className="bi bi-arrow-left"></i>
          </button>
          <div>
            <h1 className="h3 mb-1">{course.titre}</h1>
            <p className="text-white-50 mb-0">{course.description}</p>
          </div>
        </div>

        {/* Player Container */}
        <div className="row justify-content-center">
          <div className="col-12 col-lg-10 col-xl-8">
            {/* Video Player */}
            <div className="card shadow-lg border-0">
              <div className="card-body p-0 bg-dark rounded-3 overflow-hidden">
                <video
                  ref={videoRef}
                  src={course.video_url}
                  className="w-100"
                  style={{ maxHeight: '70vh' }}
                  onTimeUpdate={handleTimeUpdate}
                  onLoadedMetadata={handleTimeUpdate}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                />
                
                {/* Controls */}
                <div className="p-3 bg-dark">
                  {/* Progress Bar */}
                  <div className="mb-3">
                    <input
                      type="range"
                      className="form-range"
                      min="0"
                      max={duration || 0}
                      value={currentTime}
                      onChange={handleSeek}
                      style={{ cursor: 'pointer' }}
                    />
                    <div className="d-flex justify-content-between text-white-50 small">
                      <span>{formatTime(currentTime)}</span>
                      <span>{formatTime(duration)}</span>
                    </div>
                  </div>

                  {/* Control Buttons */}
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center">
                      {/* Play/Pause */}
                      <button
                        className="btn btn-outline-light btn-sm me-3"
                        onClick={handlePlayPause}
                      >
                        <i className={`bi ${isPlaying ? 'bi-pause' : 'bi-play-fill'}`}></i>
                      </button>

                      {/* Volume */}
                      <div className="d-flex align-items-center me-3">
                        <i className="bi bi-volume-up text-white-50 me-2"></i>
                        <input
                          type="range"
                          className="form-range"
                          min="0"
                          max="1"
                          step="0.1"
                          value={volume}
                          onChange={handleVolumeChange}
                          style={{ width: '80px' }}
                        />
                      </div>

                      {/* Playback Speed */}
                      <select
                        className="form-select form-select-sm bg-dark text-white border-secondary"
                        value={playbackRate}
                        onChange={(e) => {
                          const rate = parseFloat(e.target.value);
                          setPlaybackRate(rate);
                          if (videoRef.current) {
                            videoRef.current.playbackRate = rate;
                          }
                        }}
                        style={{ width: 'auto' }}
                      >
                        <option value="0.5">0.5x</option>
                        <option value="0.75">0.75x</option>
                        <option value="1">1x</option>
                        <option value="1.25">1.25x</option>
                        <option value="1.5">1.5x</option>
                        <option value="2">2x</option>
                      </select>
                    </div>

                    {/* Fullscreen */}
                    <button
                      className="btn btn-outline-light btn-sm"
                      onClick={() => {
                        if (videoRef.current) {
                          if (videoRef.current.requestFullscreen) {
                            videoRef.current.requestFullscreen();
                          }
                        }
                      }}
                    >
                      <i className="bi bi-arrows-fullscreen"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Course Info */}
            <div className="row mt-4">
              <div className="col-12">
                <div 
                  className="card border-0 text-dark"
                  style={{
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(10px)'
                  }}
                >
                  <div className="card-body">
                    <h5 className="card-title">À propos de ce cours</h5>
                    <p className="card-text">{course.description}</p>
                    
                    <div className="row text-center mt-4">
                      <div className="col-4">
                        <div className="border-end">
                          <div className="fw-bold text-primary">30 min</div>
                          <small className="text-muted">Durée</small>
                        </div>
                      </div>
                      <div className="col-4">
                        <div className="border-end">
                          <div className="fw-bold text-success">HD</div>
                          <small className="text-muted">Qualité</small>
                        </div>
                      </div>
                      <div className="col-4">
                        <div>
                          <div className="fw-bold text-warning">Français</div>
                          <small className="text-muted">Langue</small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="row mt-4">
              <div className="col-12">
                <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                  <button 
                    className="btn btn-outline-light me-md-2"
                    onClick={() => navigate('/mes-cours')}
                  >
                    <i className="bi bi-arrow-left me-2"></i>
                    Retour aux cours
                  </button>
                  <button 
                    className="btn btn-warning"
                    onClick={() => navigate(`/quiz/${course.id}`, { state: { course } })}
                  >
                    <i className="bi bi-question-circle me-2"></i>
                    Passer le quiz
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;