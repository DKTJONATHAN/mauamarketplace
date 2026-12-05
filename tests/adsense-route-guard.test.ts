import { describe, expect, it } from 'vitest';
import { isAdSenseEligiblePath } from '../src/components/AdSenseRouteGuard';

describe('isAdSenseEligiblePath', () => {
  it.each(['/advertise', '/privacy', '/refund-policy', '/rules', '/safety', '/terms'])(
    'allows curated informational route %s',
    (path) => expect(isAdSenseEligiblePath(path)).toBe(true),
  );

  it.each([
    '/',
    '/browse',
    '/categories',
    '/category/phones',
    '/listing/example-item-123',
    '/seller/123',
    '/sell',
    '/my-listings',
    '/messages',
    '/account',
    '/login',
    '/unknown',
  ])('excludes user-generated or utility route %s', (path) => {
    expect(isAdSenseEligiblePath(path)).toBe(false);
  });

  it('normalizes a trailing slash', () => {
    expect(isAdSenseEligiblePath('/safety/')).toBe(true);
  });
});
