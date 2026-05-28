export const hubspot = {
  portalId: import.meta.env.VITE_HUBSPOT_PORTAL_ID ?? '51528496',
  region: import.meta.env.VITE_HUBSPOT_REGION ?? 'na1',
  promoFormId:
    import.meta.env.VITE_HUBSPOT_PROMO_FORM_ID ??
    '3a2c8fa3-e771-4b87-a6eb-5c42f896e1ea',
  quoteFormId:
    import.meta.env.VITE_HUBSPOT_QUOTE_FORM_ID ??
    '79212f92-45d9-4478-b678-104976a0df34',
} as const;
