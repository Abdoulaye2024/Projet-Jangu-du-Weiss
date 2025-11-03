// src/components/VideoPlayer.tsx
import React, { useRef } from 'react';

interface VideoPlayerProps {
  videoUrl: string;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ videoUrl }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlay = () => {
    videoRef.current?.play();
  };

  const handlePause = () => {
    videoRef.current?.pause();
  };

  const handleStop = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.pause();
    }
  };

  return (
    <div className="video-player bg-black rounded-lg overflow-hidden">
      <video 
        ref={videoRef}
        controls 
        className="w-full h-auto max-w-4xl mx-auto"
        poster="/video-poster.jpg" 
      >
        <source src={videoUrl} type="video/mp4" />
        Votre navigateur ne supporte pas la lecture de vidéos.
      </video>

      <div className="bg-gray-800 p-4 flex justify-center space-x-4">
        <button 
          className="bg-green-500 text-white px-6 py-2 rounded-lg text-lg font-bold"
          onClick={handlePlay}
        >
          ▶ Jouer
        </button>
        <button 
          className="bg-red-500 text-white px-6 py-2 rounded-lg text-lg font-bold"
          onClick={handlePause}
        >
          ⏸ Pause
        </button>
        <button 
          className="bg-yellow-500 text-white px-6 py-2 rounded-lg text-lg font-bold"
          onClick={handleStop}
        >
          ⏹ Arrêter
        </button>
      </div>
    </div>
  );
};

export default VideoPlayer;
