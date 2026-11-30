import { describe, it } from 'node:test';
import { expect } from './expect.ts';
import { fillForWhiteText, whiteContrast } from '../lib/contrast.ts';

describe('fillForWhiteText', () => {
  it('keeps dark accents and darkens light ones until white text passes AA', () => {
    expect(fillForWhiteText('#1f7e7a')).toBe('#1f7e7a');
    for (const accent of ['#2AA5A0', '#f59e0b', '#ffffff', '#34d399']) {
      expect(whiteContrast(fillForWhiteText(accent)) >= 4.5).toBe(true);
    }
  });
});
