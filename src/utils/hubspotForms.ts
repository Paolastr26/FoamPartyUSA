interface HubSpotField {
  name: string;
  value: string | number | boolean | null | undefined;
}

interface HubSpotLegalConsentOptions {
  consent: {
    consentToProcess: boolean;
    text: string;
    communications: Array<{
      value: boolean;
      subscriptionTypeId: number;
      text: string;
    }>;
  };
}

interface SubmitHubSpotFormOptions {
  portalId: string;
  formId: string;
  fields: HubSpotField[];
  pageName: string;
  legalConsentOptions?: HubSpotLegalConsentOptions;
}

function getCookie(name: string) {
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : undefined;
}

export async function submitHubSpotForm({
  portalId,
  formId,
  fields,
  pageName,
  legalConsentOptions,
}: SubmitHubSpotFormOptions) {
  const endpoint = `https://api.hsforms.com/submissions/v3/integration/submit/${portalId}/${formId}`;
  const hutk = getCookie('hubspotutk');

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      submittedAt: Date.now(),
      fields: fields
        .filter((field) => field.value !== undefined && field.value !== null && `${field.value}`.trim() !== '')
        .map((field) => ({
          name: field.name,
          value: `${field.value}`,
        })),
      context: {
        hutk,
        pageUri: window.location.href,
        pageName,
      },
      ...(legalConsentOptions ? { legalConsentOptions } : {}),
    }),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`HubSpot form submit failed: ${response.status} ${errorBody}`);
  }

  return response.json();
}
