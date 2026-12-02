import { WizardServiceId } from '@/lib/homePrototypeCopy';

/**
 * Resolves a Next.js App Router href directly to the dedicated service form route.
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

  switch (serviceId) {
    case 'combo':
      query.set('service', 'combo');
      break;
    case 'cleaning':
      query.set('service', 'house-cleaning');
      break;
    case 'moving':
      query.set('service', 'relocation');
      break;
    case 'window':
      query.set('service', 'window-cleaning');
      break;
    case 'gastronomy':
      query.set('service', 'gastronomy-cleaning');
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

  return `/${locale}/form?${query.toString()}`;
}
