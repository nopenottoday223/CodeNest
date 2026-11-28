import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CODENEST_CONTACT,
  GALLERY_ITEMS,
  SERVICE_CATEGORIES,
  STUDIO_LAWS,
} from '../data/catalog';
import { TASK_EXAMPLES, getTaskExample } from '../data/examples';
import {
  buildExampleRouteHash,
  buildWhatsAppUrl,
  filterGalleryItems,
  findPackageById,
  getAllPackages,
  isValidContactChannel,
  isValidHttpUrl,
  parseExamplePackageId,
  validateContactForm,
} from './booking';

test('catalog preserves all 25 packages across 4 categories', () => {
  const allPackages = getAllPackages(SERVICE_CATEGORIES);
  assert.equal(SERVICE_CATEGORIES.length, 4);
  assert.equal(allPackages.length, 25);
});

test('filterGalleryItems returns all items for "all" and narrows by category', () => {
  const all = filterGalleryItems(GALLERY_ITEMS, 'all');
  assert.equal(all.length, GALLERY_ITEMS.length);

  const studentItems = filterGalleryItems(GALLERY_ITEMS, 'student');
  assert.ok(studentItems.length >= 1);
  assert.ok(studentItems.every((item) => item.categoryId === 'student'));
});

test('findPackageById resolves original, expanded, and ₹10 starter package pricing details', () => {
  const pkg = findPackageById(SERVICE_CATEGORIES, 'web-multipage');
  assert.ok(pkg);
  assert.equal(pkg.name, 'Multi-page Website');
  assert.equal(pkg.priceDisplay, '₹499');

  const starterPkg = findPackageById(SERVICE_CATEGORIES, 'add-qr-card');
  assert.ok(starterPkg);
  assert.equal(starterPkg.name, 'Custom QR Code & Contact Card');
  assert.equal(starterPkg.priceDisplay, '₹10');

  const ecomPkg = findPackageById(SERVICE_CATEGORIES, 'web-ecommerce');
  assert.ok(ecomPkg);
  assert.equal(ecomPkg.name, 'E-Commerce Storefront & Catalog');
  assert.equal(ecomPkg.priceDisplay, '₹899 – ₹1,499');

  const deployPkg = findPackageById(SERVICE_CATEGORIES, 'add-deploy');
  assert.ok(deployPkg);
  assert.equal(deployPkg.priceDisplay, '₹99');

  const missing = findPackageById(SERVICE_CATEGORIES, 'non-existent');
  assert.equal(missing, undefined);
});

test('isValidContactChannel accepts valid phones and emails and rejects invalid input', () => {
  assert.equal(isValidContactChannel('+91 90022 11562'), true);
  assert.equal(isValidContactChannel('9002211562'), true);
  assert.equal(isValidContactChannel('client@example.com'), true);
  assert.equal(isValidContactChannel('12345'), false);
  assert.equal(isValidContactChannel('not-an-email'), false);
  assert.equal(isValidContactChannel('   '), false);
});

test('validateContactForm catches empty fields and passes valid submission', () => {
  const invalid = validateContactForm({
    name: 'A',
    contactInfo: '123',
    packageId: '',
    projectDetails: 'hi',
  });
  assert.ok(invalid.name);
  assert.ok(invalid.contactInfo);
  assert.ok(invalid.packageId);
  assert.ok(invalid.projectDetails);

  const valid = validateContactForm({
    name: 'Rohan Sharma',
    contactInfo: '+91 98765 43210',
    packageId: 'web-portfolio',
    projectDetails: 'Need a clean 1-page portfolio website with resume link.',
  });
  assert.deepEqual(valid, {});
});

test('buildWhatsAppUrl encodes selected package, price, and message cleanly', () => {
  const url = buildWhatsAppUrl(CODENEST_CONTACT.whatsappDigits, {
    packageName: 'Timetable Generator',
    priceDisplay: '₹29',
    senderName: 'Ananya',
    projectDetails: 'Need weekly semester schedule layout.',
  });

  assert.ok(url.startsWith('https://wa.me/919002211562?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('Timetable Generator (Starting at ₹29)'));
  assert.ok(decoded.includes('Name: Ananya'));
  assert.ok(decoded.includes('Details: Need weekly semester schedule layout.'));
});

test('example route hash builder and parser round-trip cleanly', () => {
  const hash = buildExampleRouteHash('web-ecommerce');
  assert.equal(hash, '#/example/web-ecommerce');
  assert.equal(parseExamplePackageId(hash), 'web-ecommerce');
  assert.equal(parseExamplePackageId('#pricing'), null);
  assert.equal(parseExamplePackageId('#/example/'), null);
});

test('every single one of the 25 packages has a unique website example spec', () => {
  const allPackages = getAllPackages(SERVICE_CATEGORIES);
  const brands = new Set<string>();
  const domains = new Set<string>();

  for (const pkg of allPackages) {
    const spec = TASK_EXAMPLES[pkg.id];
    assert.ok(spec, `Missing TASK_EXAMPLES entry for ${pkg.id}`);
    assert.equal(spec.packageId, pkg.id);
    assert.ok(spec.brandName.length > 0);
    assert.ok(spec.navLinks.length >= 3);
    assert.equal(
      brands.has(spec.brandName),
      false,
      `Duplicate brandName ${spec.brandName}`,
    );
    assert.equal(
      domains.has(spec.domainSlug),
      false,
      `Duplicate domainSlug ${spec.domainSlug}`,
    );
    brands.add(spec.brandName);
    domains.add(spec.domainSlug);
    assert.equal(getTaskExample(pkg.id).packageId, pkg.id);
  }
});

test('STUDIO_LAWS includes published-app royalties and comprehensive studio policies', () => {
  assert.equal(STUDIO_LAWS.length, 6);
  const royaltyLaw = STUDIO_LAWS.find((l) => l.id === 'law-royalties');
  assert.ok(royaltyLaw);
  assert.ok(royaltyLaw.summary.toLowerCase().includes('royalties'));
});

test('isValidHttpUrl validates http and https demo links only', () => {
  assert.equal(isValidHttpUrl('https://codenest-demo.netlify.app'), true);
  assert.equal(isValidHttpUrl('http://localhost:3000'), true);
  assert.equal(isValidHttpUrl('javascript:alert(1)'), false);
  assert.equal(isValidHttpUrl('not a url'), false);
});

