import heroVideo from '../assets/media/hero-foam-party.mp4';
import glowVideo from '../assets/media/glow-foam-party.mp4';
import foamFieldVideo from '../assets/media/foam-blast.mp4';
import foamWaveVideo from '../assets/media/foam-wave.mp4';
import crowdVideo from '../assets/media/crowd-energy.mp4';
import groupPhoto from '../assets/img/a59460cb254f5af721f922b36b017ed0.jpeg';
import foamSmileOne from '../assets/img/IMG_6848.JPG';
import foamSmileTwo from '../assets/img/IMG_6849.JPG';
import foamCloseup from '../assets/img/IMG_6850.JPG';
import foamEvent from '../assets/img/IMG_6851.JPG';
import foamSmileThree from '../assets/img/IMG_6852.JPG';

export const media = {
  heroVideo,
  glowVideo,
  foamFieldVideo,
  foamWaveVideo,
  crowdVideo,
  groupPhoto,
  gallery: [
    {
      src: groupPhoto,
      alt: 'Large community foam party group photo in Pittsburgh.',
      label: 'Community Event',
      featured: true,
    },
    {
      src: foamSmileThree,
      alt: 'Child smiling at a foam party with bubbles around her.',
      label: 'Birthday Joy',
    },
    {
      src: foamEvent,
      alt: 'Children playing in a thick foam area during an outdoor event.',
      label: 'Foam Zone',
    },
    {
      src: foamSmileOne,
      alt: 'Child laughing while covered in foam at an outdoor party.',
      label: 'Backyard Party',
    },
    {
      src: foamSmileTwo,
      alt: 'Child smiling under a layer of foam during a summer event.',
      label: 'Summer Fun',
    },
    {
      src: foamCloseup,
      alt: 'Close-up of a child covered with foam bubbles.',
      label: 'Foam Moment',
    },
  ],
  videoClips: [
    {
      src: heroVideo,
      title: 'Daytime Foam Party',
      description: 'Best for the hero: bright, playful, and instantly clear.',
    },
    {
      src: glowVideo,
      title: 'Glow Foam Party',
      description: 'Best for a premium/high-impact video section.',
    },
    {
      src: foamFieldVideo,
      title: 'Foam Blast',
      description: 'Best for motion proof and texture.',
    },
    {
      src: foamWaveVideo,
      title: 'Foam Field',
      description: 'Best as a supporting reel.',
    },
    {
      src: crowdVideo,
      title: 'Crowd Energy',
      description: 'Best for social proof.',
    },
  ],
} as const;
