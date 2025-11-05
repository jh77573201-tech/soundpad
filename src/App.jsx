import React, { useState } from 'react';

export default function App() {
  const defaultSounds = [
    'https://actions.google.com/sounds/v1/human_voices/human_laughter.ogg',
    'https://actions.google.com/sounds/v1/human_voices/applause.ogg',
    'https://actions.google.com/sounds/v1/vehicles/car_horn.ogg',
    'https://actions.google.com/sounds/v1/explosions/explosion.ogg',
    'https://actions.google.com/sounds/v1/human_voices/go_yell.ogg',
    'https://actions.google.com/sounds/v1/bells/bell_ring.ogg'
  ];

  const [sounds, setSounds] = useState(() => {
    const saved = localStorage.getItem('soundpad_sounds');
    return saved ? JSON.parse(saved) : defaultSounds;
  });

  const [audios, setAudios] = useState(sounds.map((src) => new Audio(src)));

  const playSound = (index) => {
    const audio = audios[index];
    audio.pause(); // Cancela el sonido actual si está sonando
    audio.currentTime = 0; // Reinicia desde el inicio
    audio.play(); // Reproduce nuevamente
  };

  const handleFileUpload = (event, index) => {
    const file = event.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      const newSounds = [...sounds];
      newSounds[index] = url;
      setSounds(newSounds);
      localStorage.setItem('soundpad_sounds', JSON.stringify(newSounds));

      const newAudios = [...audios];
      newAudios[index] = new Audio(url);
      setAudios(newAudios);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white p-4">
      <h1 className="text-3xl font-bold mb-6">Simulador de Control Bluetooth - SoundPad</h1>
      <div className="grid grid-cols-3 gap-4">
        {sounds.map((sound, index) => (
          <div key={index} className="bg-gray-800 p-4 rounded-2xl shadow-lg flex flex-col items-center">
            <button
              onClick={() => playSound(index)}
              className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-full mb-2 text-lg font-semibold"
            >
              Botón {index + 1}
            </button>
            <label className="text-sm text-gray-300 cursor-pointer">
              Cargar sonido
              <input
                type="file"
                accept="audio/*"
                className="hidden"
                onChange={(e) => handleFileUpload(e, index)}
              />
            </label>
          </div>
        ))}
      </div>
      <p className="text-gray-400 mt-6 text-sm text-center max-w-md">
        ⚙️ Cada clic reinicia el sonido desde el inicio. Puedes cargar tus propios MP3 y se guardarán automáticamente.
      </p>
    </div>
  );
}
