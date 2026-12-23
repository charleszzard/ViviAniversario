import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

const VIDEO_ID = 'NIBTu18ZItY';
const DEFAULT_VOLUME = 25;

export interface BackgroundMusicHandle {
  play: () => void;
}

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  setVolume: (volume: number) => void;
  mute: () => void;
  unMute: () => void;
  isMuted: () => boolean;
  destroy: () => void;
}

interface YTEvent {
  data: number;
  target: YTPlayer;
}

interface YTGlobal {
  Player: new (
    element: HTMLElement,
    options: {
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: YTEvent) => void;
        onStateChange?: (event: YTEvent) => void;
        onError?: (event: YTEvent) => void;
      };
    },
  ) => YTPlayer;
  PlayerState: {
    PLAYING: number;
    PAUSED: number;
    ENDED: number;
  };
}

declare global {
  interface Window {
    YT?: YTGlobal;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const BackgroundMusic = forwardRef<BackgroundMusicHandle, { visible: boolean }>(
  function BackgroundMusic({ visible }, ref) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const playerRef = useRef<YTPlayer | null>(null);
    const readyRef = useRef(false);
    const playingRef = useRef(false);
    const userMutedRef = useRef(false);
    const volumeRef = useRef(DEFAULT_VOLUME);

    const [muted, setMuted] = useState(false);
    const [volume, setVolume] = useState(DEFAULT_VOLUME);
    const [erro, setErro] = useState(false);

    function ensurePlaying() {
      const player = playerRef.current;
      if (!player || !readyRef.current || userMutedRef.current) return;
      try {
        player.unMute();
        player.setVolume(volumeRef.current);
        player.playVideo();
      } catch {
        // Ignora caso o navegador bloqueie antes de interação do usuário
      }
    }

    useImperativeHandle(ref, () => ({
      play: () => {
        userMutedRef.current = false;
        setMuted(false);
        ensurePlaying();
      },
    }));

    useEffect(() => {
      let mounted = true;

      function createPlayer() {
        if (!mounted || !containerRef.current || !window.YT?.Player || playerRef.current) return;

        containerRef.current.innerHTML = '';
        const host = document.createElement('div');
        containerRef.current.appendChild(host);

        playerRef.current = new window.YT.Player(host, {
          videoId: VIDEO_ID,
          playerVars: {
            autoplay: 1,
            mute: 0,
            controls: 0,
            loop: 1,
            playlist: VIDEO_ID,
            playsinline: 1,
            rel: 0,
            enablejsapi: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              if (!mounted) return;
              readyRef.current = true;
              event.target.setVolume(volumeRef.current);
              if (!userMutedRef.current) {
                try {
                  event.target.unMute();
                  event.target.playVideo();
                } catch {
                  // Será iniciado na primeira interação do usuário
                }
              }
            },
            onStateChange: (event) => {
              if (!mounted || !window.YT?.PlayerState) return;
              if (event.data === window.YT.PlayerState.PLAYING) {
                playingRef.current = true;
                if (!userMutedRef.current) {
                  try {
                    event.target.unMute();
                    event.target.setVolume(volumeRef.current);
                  } catch {
                    // Ignora
                  }
                }
              } else if (
                event.data === window.YT.PlayerState.PAUSED ||
                event.data === window.YT.PlayerState.ENDED
              ) {
                playingRef.current = false;
              }
            },
            onError: () => {
              if (!mounted) return;
              setErro(true);
              playingRef.current = false;
            },
          },
        });
      }

      if (window.YT?.Player) {
        createPlayer();
      } else {
        const previousReady = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => {
          previousReady?.();
          createPlayer();
        };

        if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
          const script = document.createElement('script');
          script.src = 'https://www.youtube.com/iframe_api';
          script.async = true;
          document.head.appendChild(script);
        }
      }

      // Garante início na primeira interação caso o navegador bloqueie autoplay inicial
      function handleFirstInteraction() {
        if (!userMutedRef.current && !playingRef.current) {
          ensurePlaying();
        }
      }

      window.addEventListener('pointerdown', handleFirstInteraction, { passive: true });
      window.addEventListener('touchstart', handleFirstInteraction, { passive: true });
      window.addEventListener('click', handleFirstInteraction, { passive: true });
      window.addEventListener('keydown', handleFirstInteraction, { passive: true });

      return () => {
        mounted = false;
        window.removeEventListener('pointerdown', handleFirstInteraction);
        window.removeEventListener('touchstart', handleFirstInteraction);
        window.removeEventListener('click', handleFirstInteraction);
        window.removeEventListener('keydown', handleFirstInteraction);
        playerRef.current?.destroy();
        playerRef.current = null;
        readyRef.current = false;
        playingRef.current = false;
        if (containerRef.current) {
          containerRef.current.innerHTML = '';
        }
      };
    }, []);

    function toggleMute() {
      const player = playerRef.current;
      const nextMuted = !muted;
      userMutedRef.current = nextMuted;
      setMuted(nextMuted);

      if (!player || !readyRef.current) return;

      if (nextMuted) {
        player.mute();
      } else {
        player.unMute();
        player.setVolume(volumeRef.current > 0 ? volumeRef.current : DEFAULT_VOLUME);
        if (volumeRef.current === 0) {
          volumeRef.current = DEFAULT_VOLUME;
          setVolume(DEFAULT_VOLUME);
        }
        player.playVideo();
      }
    }

    function handleVolumeChange(nextVolume: number) {
      volumeRef.current = nextVolume;
      setVolume(nextVolume);
      const isNowMuted = nextVolume === 0;
      userMutedRef.current = isNowMuted;
      setMuted(isNowMuted);

      const player = playerRef.current;
      if (!player || !readyRef.current) return;

      if (isNowMuted) {
        player.mute();
      } else {
        player.unMute();
        player.setVolume(nextVolume);
        player.playVideo();
      }
    }

    return (
      <>
        <div
          aria-hidden="true"
          className="fixed -bottom-4 -right-4 w-[200px] h-[200px] opacity-[0.001] pointer-events-none overflow-hidden"
        >
          <div ref={containerRef} />
        </div>

        {visible && !erro && (
          <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex items-center gap-2 rounded-full bg-white/85 backdrop-blur px-3 py-1.5 sm:px-3.5 sm:py-2 shadow-lg border border-white">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? 'Ativar som' : 'Silenciar música'}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-pastel-rose/70 text-pink-600 transition hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-300"
            >
              {!muted && volume > 0 ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>
            <input
              type="range"
              min={0}
              max={100}
              value={muted ? 0 : volume}
              onChange={(e) => handleVolumeChange(Number(e.target.value))}
              aria-label="Volume da música"
              className="hidden sm:block w-20 accent-pink-400 cursor-pointer"
            />
          </div>
        )}
      </>
    );
  },
);

export default BackgroundMusic;
