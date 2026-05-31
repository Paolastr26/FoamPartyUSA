const phoneNumber = '+14124075921';
const publicEmail = 'foampartypittsburgh@gmail.com';
const whatsappMessage = encodeURIComponent(
  'Hi! I would like more information about Foam Party Pittsburgh.'
);

export const site = {
  name: 'Foam Party Pittsburgh',
  legalName: 'Foam Party Pittsburgh LLC.',
  location: 'Pittsburgh, PA',
  established: 'EST. 2015',
  phoneDisplay: '(412) 407-5921',
  phoneHref: `tel:${phoneNumber}`,
  directContactHref: `tel:${phoneNumber}`,
  publicEmail,
  email: publicEmail,
  emailHref: `mailto:${publicEmail}`,
  whatsappHref: `https://wa.me/${phoneNumber.replace('+', '')}?text=${whatsappMessage}`,
  social: {
    facebook: 'https://www.facebook.com/foampartypgh',
    instagram: 'https://www.instagram.com/foampartypittsburgh',
    tiktok: 'https://www.tiktok.com/@foampartypgh',
    youtube: 'https://www.youtube.com/@foampartypittsburgh1494',
  },
  googleReviewsUrl: 'https://share.google/OM7ieK9SqwS6kLvSj',
} as const;
