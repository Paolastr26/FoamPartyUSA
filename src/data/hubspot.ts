export const hubspot = {
  portalId: import.meta.env.VITE_HUBSPOT_PORTAL_ID ?? '246350902',
  region: import.meta.env.VITE_HUBSPOT_REGION ?? 'na2',
  promoFormId:
    import.meta.env.VITE_HUBSPOT_PROMO_FORM_ID ??
    'aa716a0c-b191-4ce7-8687-ff254cd58574',
  quoteFormId:
    import.meta.env.VITE_HUBSPOT_QUOTE_FORM_ID ??
    'b073f0ac-d40d-4d02-bb5a-162f3962be6e',
  promoSubscriptionTypeId:
    import.meta.env.VITE_HUBSPOT_PROMO_SUBSCRIPTION_TYPE_ID ?? '2855316655',
} as const;
