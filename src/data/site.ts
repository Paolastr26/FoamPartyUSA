const phoneNumber = '+14124075921';
const whatsappMessage = encodeURIComponent(
  'Hi! I would like more information about Foam Party Pittsburgh.'
);

export const site = {
  name: 'Foam Party Pittsburgh',
  legalName: 'Foam Party Pittsburgh LLC.',
  location: 'Pittsburgh, PA',
  established: 'EST. 2024',
  phoneDisplay: '(412) 407-5921',
  phoneHref: `tel:${phoneNumber}`,
  whatsappHref: `https://wa.me/${phoneNumber.replace('+', '')}?text=${whatsappMessage}`,
  directContactHref: `tel:${phoneNumber}`,
  email: 'hello@foampartypgh.com',
  social: {
    instagram: 'https://www.instagram.com/foampartypittsburgh',
    facebook: 'https://www.facebook.com/FoamPartyPittsburgh',
    tiktok: 'https://www.tiktok.com/@foampartypittsburgh',
  },
} as const;
