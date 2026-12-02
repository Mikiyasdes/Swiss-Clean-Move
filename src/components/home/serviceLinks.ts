import { WizardServiceId } from '@/lib/homePrototypeCopy';

/**
 * Resolves a Next.js App Router href for any prototype service ID and optional query string.
 */
export function getServiceOfferHref(
  locale: string,
  serviceId: WizardServiceId,
  extraParams?: Record<string, string | number>
): string {
  const query = new URLSearchParams();
  if (extraParams) {
    for (const [key, val] of Object.entries(extraParams)) {
      query.set(key, String(val));
    }
  }

  let basePath = `/${locale}/form`;
  switch (serviceId) {
    case 'combo':
      basePath = `/${locale}/free-offer`;
      break;
    case 'cleaning':
      query.set('service', 'house-cleaning');
      break;
    case 'moving':
      query.set('service', 'relocation');
      break;
    case 'disposal':
      query.set('service', 'disposal');
      break;
    case 'facility':
      query.set('service', 'facility-services');
      break;
    case 'household':
      query.set('service', 'household-helping');
      break;
  }

  const qs = query.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}
