import ReactPlayer from 'react-player/youtube';

interface TrailerPlayerProps {
  videoKey: string;
  muted: boolean;
  playing?: boolean;
}

const TrailerPlayer = ({ videoKey, muted, playing = true }: TrailerPlayerProps) => (
  <ReactPlayer
    url={`https://www.youtube.com/watch?v=${videoKey}`}
    playing={playing}
    loop
    muted={muted}
    width="100%"
    height="100%"
    style={{ position: 'absolute', top: 0, left: 0 }}
    config={{
      playerVars: {
        autoplay: 1,
        controls: 0,
        modestbranding: 1,
        rel: 0,
        playsinline: 1,
      },
    }}
  />
);

export default TrailerPlayer;
