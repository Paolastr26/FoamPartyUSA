import heroVideo from '../assets/media/hero-foam-party.mp4';
import glowVideo from '../assets/media/glow-foam-party.mp4';
import foamFieldVideo from '../assets/media/foam-blast.mp4';
import foamWaveVideo from '../assets/media/foam-wave.mp4';
import crowdVideo from '../assets/media/crowd-energy.mp4';
import streetFoamVideo from '../assets/media/foam-party-new-6120.mp4';
import foamMomentFeatured from '../assets/media/foam-moments/foam-featured.mp4';
import foamMomentSecondary01 from '../assets/media/foam-moments/foam-secondary-01.mp4';
import foamMomentSecondary02 from '../assets/media/foam-moments/foam-secondary-02.mp4';
import foamMomentSecondary03 from '../assets/media/foam-moments/foam-secondary-03.mp4';
import foamMomentSecondary04 from '../assets/media/foam-moments/foam-secondary-04.mp4';
import foamMomentSecondary05 from '../assets/media/foam-moments/foam-secondary-05.mp4';
import foamMomentSecondary06 from '../assets/media/foam-moments/foam-secondary-06.mp4';
import foamMomentSecondary07 from '../assets/media/foam-moments/foam-secondary-07.mp4';
import foamMomentFeaturedPoster from '../assets/media/foam-moments/posters/foam-featured.webp';
import foamMomentSecondary01Poster from '../assets/media/foam-moments/posters/foam-secondary-01.webp';
import foamMomentSecondary02Poster from '../assets/media/foam-moments/posters/foam-secondary-02.webp';
import foamMomentSecondary03Poster from '../assets/media/foam-moments/posters/foam-secondary-03.webp';
import foamMomentSecondary04Poster from '../assets/media/foam-moments/posters/foam-secondary-04.webp';
import foamMomentSecondary05Poster from '../assets/media/foam-moments/posters/foam-secondary-05.webp';
import foamMomentSecondary06Poster from '../assets/media/foam-moments/posters/foam-secondary-06.webp';
import foamMomentSecondary07Poster from '../assets/media/foam-moments/posters/foam-secondary-07.webp';
import groupPhoto from '../assets/img/a59460cb254f5af721f922b36b017ed0.jpeg';
import heroBackground from '../assets/img/web/hero/hero-background-final.webp';
import gallery01 from '../assets/img/web/gallery/gallery-01.webp';
import gallery02 from '../assets/img/web/gallery/gallery-02.webp';
import gallery03 from '../assets/img/web/gallery/gallery-03.webp';
import gallery04 from '../assets/img/web/gallery/gallery-04.webp';
import gallery05 from '../assets/img/web/gallery/gallery-05.webp';
import gallery06 from '../assets/img/web/gallery/gallery-06.webp';
import gallery07 from '../assets/img/web/gallery/gallery-07.webp';
import gallery08 from '../assets/img/web/gallery/gallery-08.webp';
import gallery09 from '../assets/img/web/gallery/gallery-09.webp';
import gallery10 from '../assets/img/web/gallery/gallery-10.webp';
import gallery11 from '../assets/img/web/gallery/gallery-11.webp';
import gallery12 from '../assets/img/web/gallery/gallery-12.webp';
import gallery13 from '../assets/img/web/gallery/gallery-13.webp';
import gallery14 from '../assets/img/web/gallery/gallery-14.webp';
import gallery15 from '../assets/img/web/gallery/gallery-15.webp';
import gallery16 from '../assets/img/web/gallery/gallery-16.webp';
import gallery17 from '../assets/img/web/gallery/gallery-17.webp';
import gallery18 from '../assets/img/web/gallery/gallery-18.webp';
import foamStreetOne from '../assets/img/web/IMG_3190.jpg';
import foamFieldCrowd from '../assets/img/web/IMG_4382.jpg';
import foamWideField from '../assets/img/web/IMG_6907.jpg';

export type ExperienceVideo = {
  id: string;
  titleKey: string;
  descriptionKey: string;
  src: string;
  poster: string;
  orientation: 'vertical' | 'horizontal';
  category: 'community' | 'birthday' | 'festival' | 'glow' | 'other';
  featured?: boolean;
};

export const experienceVideos: ExperienceVideo[] = [
  {
    id: 'foam-featured',
    titleKey: 'foamPartyEnergy',
    descriptionKey: 'foamPartyEnergy',
    src: foamMomentFeatured,
    poster: foamMomentFeaturedPoster,
    orientation: 'vertical',
    category: 'community',
    featured: true,
  },
  {
    id: 'foam-secondary-01',
    titleKey: 'communityFoamRush',
    descriptionKey: 'communityFoamRush',
    src: foamMomentSecondary01,
    poster: foamMomentSecondary01Poster,
    orientation: 'horizontal',
    category: 'community',
  },
  {
    id: 'foam-secondary-02',
    titleKey: 'bigFoamMoment',
    descriptionKey: 'bigFoamMoment',
    src: foamMomentSecondary02,
    poster: foamMomentSecondary02Poster,
    orientation: 'vertical',
    category: 'other',
  },
  {
    id: 'foam-secondary-03',
    titleKey: 'crowdEnergy',
    descriptionKey: 'crowdEnergy',
    src: foamMomentSecondary03,
    poster: foamMomentSecondary03Poster,
    orientation: 'vertical',
    category: 'community',
  },
  {
    id: 'foam-secondary-04',
    titleKey: 'festivalFoamRush',
    descriptionKey: 'festivalFoamRush',
    src: foamMomentSecondary04,
    poster: foamMomentSecondary04Poster,
    orientation: 'horizontal',
    category: 'festival',
  },
  {
    id: 'foam-secondary-05',
    titleKey: 'birthdayFoamFun',
    descriptionKey: 'birthdayFoamFun',
    src: foamMomentSecondary05,
    poster: foamMomentSecondary05Poster,
    orientation: 'vertical',
    category: 'birthday',
  },
  {
    id: 'foam-secondary-06',
    titleKey: 'glowFoamExperience',
    descriptionKey: 'glowFoamExperience',
    src: foamMomentSecondary06,
    poster: foamMomentSecondary06Poster,
    orientation: 'vertical',
    category: 'glow',
  },
  {
    id: 'foam-secondary-07',
    titleKey: 'foamWave',
    descriptionKey: 'foamWave',
    src: foamMomentSecondary07,
    poster: foamMomentSecondary07Poster,
    orientation: 'vertical',
    category: 'glow',
  },
];

export const media = {
  heroVideo,
  glowVideo,
  foamFieldVideo,
  foamWaveVideo,
  crowdVideo,
  streetFoamVideo,
  groupPhoto,
  heroBackground,
  videoPosters: {
    featured: groupPhoto,
    foamField: foamFieldCrowd,
    street: foamStreetOne,
    crowd: foamWideField,
  },
  gallery: [
    {
      src: gallery01,
      alt: 'Smiling guest standing near foam equipment at a community foam party.',
      label: 'Community Setup',
      featured: true,
    },
    {
      src: gallery02,
      alt: 'Crowd cheering as a large cloud of foam fills an outdoor event.',
      label: 'Foam Crowd',
    },
    {
      src: gallery03,
      alt: 'Guest enjoying a playful community foam party moment.',
      label: 'Playful Foam',
      featured: true,
    },
    {
      src: gallery04,
      alt: 'Wide outdoor foam scene with guests gathered around colorful bubbles.',
      label: 'Foam Blast',
    },
    {
      src: gallery05,
      alt: 'Guest smiling inside a bright foam-filled community event.',
      label: 'Foam Smile',
    },
    {
      src: gallery06,
      alt: 'Outdoor community street scene with foam and guests in motion.',
      label: 'Street Energy',
    },
    {
      src: gallery07,
      alt: 'Group of guests playing through a dense foam cloud outdoors.',
      label: 'Foam Rush',
    },
    {
      src: gallery08,
      alt: 'Glow foam moment with bright color and thick bubbles.',
      label: 'Glow Foam',
    },
    {
      src: gallery09,
      alt: 'Group smiling together during a colorful foam party night.',
      label: 'Group Glow',
    },
    {
      src: gallery10,
      alt: 'Guests moving through a bright outdoor foam area.',
      label: 'Foam Run',
    },
    {
      src: gallery11,
      alt: 'Guest celebrating as foam floats through the party area.',
      label: 'Foam Cheer',
    },
    {
      src: gallery12,
      alt: 'Outdoor foam scene with guests playing through bubbles.',
      label: 'Outdoor Foam',
    },
    {
      src: gallery13,
      alt: 'Glow foam crowd scene with lights and bubbles.',
      label: 'Glow Crowd',
    },
    {
      src: gallery14,
      alt: 'Children and families playing together in a foam area.',
      label: 'Family Play',
    },
    {
      src: gallery15,
      alt: 'Foam spray catching colored light during an energetic party moment.',
      label: 'Color Foam',
    },
    {
      src: gallery16,
      alt: 'Guests walking through a thick foam area at an outdoor event.',
      label: 'Foam Field',
    },
    {
      src: gallery17,
      alt: 'Guests gathered in foam during a relaxed outdoor party scene.',
      label: 'Foam Hangout',
    },
    {
      src: gallery18,
      alt: 'Guest playing beneath a burst of glow foam.',
      label: 'Glow Burst',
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
