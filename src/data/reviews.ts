export type CustomerReview = {
  id: string;
  firstName: string;
  excerpt: string;
  rating: number;
  source: 'Google';
};

export const customerReviews: CustomerReview[] = [
  {
    id: 'mike',
    firstName: 'Mike',
    rating: 5,
    source: 'Google',
    excerpt: 'Mark was amazing and so helpful. Kids had an amazing time.',
  },
  {
    id: 'alysia',
    firstName: 'Alysia',
    rating: 5,
    source: 'Google',
    excerpt:
      'He arrived ahead of scheduled time, started early so we would not be affected by weather. All around the best experience!',
  },
  {
    id: 'jon',
    firstName: 'Jon',
    rating: 5,
    source: 'Google',
    excerpt:
      'We have used them twice for foam parties. The kids who attended are still talking about the first one we threw 3 plus years ago.',
  },
  {
    id: 'leslie',
    firstName: 'Leslie',
    rating: 5,
    source: 'Google',
    excerpt:
      'What an outstanding addition to our neighborhood block party! A professional with party spirit!',
  },
  {
    id: 'alexzandra',
    firstName: 'Alexzandra',
    rating: 5,
    source: 'Google',
    excerpt:
      "This was absolutely wonderful, the kids were going crazy in the foam! It's the perfect add in to any event, party or school function!",
  },
  {
    id: 'mary',
    firstName: 'Mary',
    rating: 5,
    source: 'Google',
    excerpt:
      "Mark Gibson rocked our retreat center's 80th Anniversary for about 200 people! The foam party was a total and thorough memory maker.",
  },
];
