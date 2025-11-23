import { useEffect, useRef, useState } from "react";

export default function MusicShuffler() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const tracks = [
    "/lofi-beats/Felt the Same.mp3",
    "/lofi-beats/Inhale.mp3",
    "/lofi-beats/No Spirit - Planet 9.mp3",
    "/lofi-beats/space plants.mp3",
    "/lofi-beats/Spend Some Time.mp3",
  ];

  const getRandomTrack = () => {
    const random = Math.floor(Math.random() * tracks.length);
    return tracks[random];
  };

  // initialize currentTrack lazily to avoid calling setState inside an effect
  const [currentTrack, setCurrentTrack] = useState<string>(() =>
    getRandomTrack()
  );
  const [muted, setMuted] = useState(true);
  const [needsUserGesture, setNeedsUserGesture] = useState(false);

  const playRandom = () => {
    setCurrentTrack(getRandomTrack());
  };

  // Try to play and detect whether the browser blocks unmuted autoplay.
  const tryPlay = async (mutedSetting: boolean) => {
    if (!audioRef.current) return;
    audioRef.current.muted = mutedSetting;
    try {
      await audioRef.current.play();
      setNeedsUserGesture(false);
    } catch {
      // Autoplay with sound was blocked
      setNeedsUserGesture(true);
    }
  };

  // Start muted autoplay on mount / when track changes. If unmuted play is allowed, ok;
  // otherwise we will show a button for the user to enable sound.
  useEffect(() => {
    // always try to start playback muted first (allowed by browsers)
    tryPlay(true);
  }, [currentTrack]);

  // When muted state changes because of user click, try to play with the new state.
  useEffect(() => {
    tryPlay(muted);
  }, [muted]);

  const handleEnded = () => {
    playRandom();
  };

  const handleCanPlay = () => {
    if (audioRef.current && !muted) {
      audioRef.current.play().catch(() => {});
    }
  };

  return (
    <>
      <div className="p-4">
        <button
          onClick={() => setMuted(!muted)}
          className="px-4 py-2 rounded-2xl shadow bg-amber-400 border"
        >
          <span className="material-symbols-rounded cursor-pointer">
            {muted ? "no_sound" : "volume_up"}
          </span>
        </button>

        {needsUserGesture && (
          <div className="fixed inset-0 flex items-center justify-center pointer-events-auto">
            <button
              onClick={() => {
                setMuted(false);
              }}
              className="px-6 py-3 bg-amber-400 rounded-2xl shadow-lg"
            >
              شغل
            </button>
          </div>
        )}

        <audio
          ref={audioRef}
          src={currentTrack}
          onEnded={handleEnded}
          autoPlay
          playsInline
          preload="auto"
          style={{ display: "none" }}
        />
      </div>
    </>
  );
}
