import type {
  GalleryItem,
  ServiceCategory,
  ServiceCategoryId,
  ServicePackage,
} from '../data/catalog';

export type GalleryFilter = 'all' | ServiceCategoryId;

export interface ContactFormValues {
  name: string;
  contactInfo: string;
  packageId: string;
  projectDetails: string;
}

export interface ContactFormErrors {
  name?: string;
  contactInfo?: string;
  packageId?: string;
  projectDetails?: string;
}

export function filterGalleryItems(
  items: GalleryItem[],
  filter: GalleryFilter,
): GalleryItem[] {
  if (filter === 'all') {
    return items;
  }
  return items.filter((item) => item.categoryId === filter);
}

export function findPackageById(
  categories: ServiceCategory[],
  packageId: string,
): ServicePackage | undefined {
  for (const category of categories) {
    const match = category.packages.find((pkg) => pkg.id === packageId);
    if (match) {
      return match;
    }
  }
  return undefined;
}

export function getAllPackages(
  categories: ServiceCategory[],
): ServicePackage[] {
  return categories.flatMap((category) => category.packages);
}

export function isValidContactChannel(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) {
    return false;
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (emailPattern.test(trimmed)) {
    return true;
  }
  const digitsOnly = trimmed.replace(/[^\d]/g, '');
  return digitsOnly.length >= 10 && digitsOnly.length <= 15;
}

export function validateContactForm(
  values: ContactFormValues,
): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!isValidContactChannel(values.contactInfo)) {
    errors.contactInfo =
      'Enter a valid 10-digit phone number or email address so we can reply.';
  }

  if (!values.packageId.trim()) {
    errors.packageId = 'Please select a service package.';
  }

  if (values.projectDetails.trim().length < 10) {
    errors.projectDetails =
      'Share at least a brief sentence (10+ characters) about what you need.';
  }

  return errors;
}

export function buildWhatsAppUrl(
  whatsappDigits: string,
  options: {
    packageName?: string;
    priceDisplay?: string;
    senderName?: string;
    contactInfo?: string;
    projectDetails?: string;
  },
): string {
  const lines: string[] = ['Hello CodeNest! I would like to discuss a project.'];

  if (options.packageName) {
    const rate = options.priceDisplay ? ` (Starting at ${options.priceDisplay})` : '';
    lines.push(`Package: ${options.packageName}${rate}`);
  }

  if (options.senderName?.trim()) {
    lines.push(`Name: ${options.senderName.trim()}`);
  }

  if (options.contactInfo?.trim()) {
    lines.push(`Contact: ${options.contactInfo.trim()}`);
  }

  if (options.projectDetails?.trim()) {
    lines.push(`Details: ${options.projectDetails.trim()}`);
  }

  const encodedText = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${whatsappDigits}?text=${encodedText}`;
}

export function buildExampleRouteHash(packageId: string): string {
  return `#/example/${encodeURIComponent(packageId)}`;
}

export function parseExamplePackageId(hash: string): string | null {
  const prefix = '#/example/';
  if (!hash.startsWith(prefix)) {
    return null;
  }
  const raw = hash.slice(prefix.length).trim();
  if (!raw) {
    return null;
  }
  try {
    return decodeURIComponent(raw);
  } catch {
    return null;
  }
}

export function isValidHttpUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

