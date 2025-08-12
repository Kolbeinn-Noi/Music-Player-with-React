import React, { useRef, useState } from 'react';

const App = () => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSong, setCurrentSong] = useState(0);

  const songs = [
    { title: 'Embrace - evgeny', img: 'https://cdn.pixabay.com/gradients/addfa4-909cf2_200x200.png', src: '/embrace-364091.mp3' },
    { title: 'Jungle Waves - DIMMYSAD', img: 'https://cdn.pixabay.com/audio/2025/05/21/12-47-01-748_200x200.jpg' , src: 'jungle-waves-drumampbass-electronic-inspiring-promo-345013.mp3' },
    { title: 'Gorila - Alex_MakeMusic', img: 'https://cdn.pixabay.com/audio/2025/03/19/20-23-35-428_200x200.png', src: 'gorila-315977.mp3'}
  ];

  const PlayAndPauseToggle = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch((err) => {
        console.error("Error playing audio:", err);
      });
    }

    setIsPlaying(!isPlaying);
  };

  const handleNextSong = () => {
    let lastSong = currentSong + 1;
    if (lastSong < 0) lastSong = songs.length + 1;
    setCurrentSong(lastSong);
    setIsPlaying(false);
  };

  const handleLastSong = () => {
    let lastSong = currentSong - 1;
    if (lastSong >= songs.length) lastSong = 0;
    setCurrentSong(lastSong);
    setIsPlaying(false);
  };

  return (
    <main className="bg-gray-700 min-h-screen flex items-center justify-center">
      <div className="flex flex-col items-center gap-4 bg-gray-800 p-4 w-125 h-120 rounded-md">
        <audio
          ref={audioRef}
          src={songs[currentSong].src}
          preload="auto"
        />

        <img src={songs[currentSong].img} className="rounded-md mt-4" />

        <p className="text-white font-semibold text-lg">
          Now Playing: {songs[currentSong].title}
        </p>
        <button
          onClick={PlayAndPauseToggle}
          className="bg-white text-black px-4 py-2 rounded-md"
        >
          {isPlaying ? 'Pause' : 'Play'}
        </button>

        <button
          onClick={handleNextSong}
          className="bg-white text-black px-4 py-2 rounded-md"
        >
          Skip
        </button>
        <button
          onClick={handleLastSong}
          className="bg-white text-black px-4 py-2 rounded-md"
        >
          Previous
        </button>
      </div>
    </main>
  );
};

export default App;
