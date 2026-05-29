import heroVideo from '../assets/media/hero-foam-party.mp4';
import glowVideo from '../assets/media/glow-foam-party.mp4';
import foamFieldVideo from '../assets/media/foam-blast.mp4';
import foamWaveVideo from '../assets/media/foam-wave.mp4';
import crowdVideo from '../assets/media/crowd-energy.mp4';
import streetFoamVideo from '../assets/media/foam-party-new-6120.mp4';
import groupPhoto from '../assets/img/a59460cb254f5af721f922b36b017ed0.jpeg';
import foamFamily from '../assets/img/web/IMG_1284.jpg';
import foamJoy from '../assets/img/web/IMG_1292.jpg';
import foamStreetOne from '../assets/img/web/IMG_3190.jpg';
import foamYardPlay from '../assets/img/web/IMG_4107.jpg';
import foamKids from '../assets/img/web/IMG_4122.jpg';
import foamFieldCrowd from '../assets/img/web/IMG_4382.jpg';
import foamHost from '../assets/img/web/IMG_4396.jpg';
import foamGroupFun from '../assets/img/web/IMG_4595.jpg';
import foamCelebration from '../assets/img/web/IMG_6717.jpg';
import foamVictory from '../assets/img/web/IMG_6728.jpg';
import foamWideField from '../assets/img/web/IMG_6907.jpg';
import foamSummerCrew from '../assets/img/web/IMG_7425.jpg';
import foamCloseSmile from '../assets/img/web/IMG_7889.jpg';

export const media = {
  heroVideo,
  glowVideo,
  foamFieldVideo,
  foamWaveVideo,
  crowdVideo,
  streetFoamVideo,
  groupPhoto,
  videoPosters: {
    featured: groupPhoto,
    foamField: foamFieldCrowd,
    street: foamStreetOne,
    crowd: foamWideField,
  },
  gallery: [
    {
      src: foamJoy,
      alt: 'Guest laughing while foam fills a neighborhood street party.',
      label: 'Street Foam Joy',
      featured: true,
    },
    {
      src: foamKids,
      alt: 'Kids playing together in a thick foam area on a sunny day.',
      label: 'Foam Play Zone',
    },
    {
      src: foamFieldCrowd,
      alt: 'Children running through a large field of foam at an outdoor event.',
      label: 'Big Foam Field',
      featured: true,
    },
    {
      src: foamCelebration,
      alt: 'Child throwing arms up while covered in foam outdoors.',
      label: 'Foam Celebration',
    },
    {
      src: foamSummerCrew,
      alt: 'Children and families enjoying foam near the party setup.',
      label: 'Summer Crew',
    },
    {
      src: foamStreetOne,
      alt: 'Foam spraying across a city street during a community event.',
      label: 'Community Blast',
    },
    {
      src: foamYardPlay,
      alt: 'Children playing in foam behind a bright green party fence.',
      label: 'Backyard Energy',
    },
    {
      src: foamFamily,
      alt: 'Family posing together inside a cloud of foam.',
      label: 'Family Foam',
    },
    {
      src: foamHost,
      alt: 'Party host smiling beside foam equipment and kids playing.',
      label: 'Party Host',
    },
    {
      src: foamGroupFun,
      alt: 'Group of kids posing and laughing in a foam party area.',
      label: 'Group Fun',
    },
    {
      src: foamVictory,
      alt: 'Child celebrating on a lawn with foam floating around.',
      label: 'Foam Victory',
    },
    {
      src: foamWideField,
      alt: 'Wide view of a foam field with kids playing in the distance.',
      label: 'Open Foam Field',
    },
    {
      src: foamCloseSmile,
      alt: 'Guest smiling as foam bubbles float in the foreground.',
      label: 'Bubble Smile',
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
      src: streetFoamVideo,
      title: 'Street Foam Energy',
      description: 'Best for showing outdoor crowd movement and real event atmosphere.',
    },
    {
      src: crowdVideo,
      title: 'Crowd Energy',
      description: 'Best for social proof.',
    },
  ],
} as const;
