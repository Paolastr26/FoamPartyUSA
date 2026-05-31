export type CustomerReview = {
  id: string;
  firstName: string;
  excerpt: string;
  source: 'Google';
};

// TODO: Add only manually selected and client-approved Google Review excerpts.
export const customerReviews: CustomerReview[] = [];
