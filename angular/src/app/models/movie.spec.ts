import { hasValue, posterUrl, typeLabel } from './movie';

describe('movie helpers', () => {
  it('should hide a missing poster', () => {
    expect(posterUrl('N/A')).toBeNull();
    expect(posterUrl('')).toBeNull();
    expect(posterUrl(null)).toBeNull();
    expect(posterUrl('https://example.test/poster.jpg')).toBe('https://example.test/poster.jpg');
  });

  it('should translate the OMDb type', () => {
    expect(typeLabel('movie')).toBe('Filme');
    expect(typeLabel('series')).toBe('Série');
    expect(typeLabel('episode')).toBe('Episódio');
    expect(typeLabel('game')).toBe('Jogo');
    expect(typeLabel('other')).toBe('other');
  });

  it('should treat N/A as an empty value', () => {
    expect(hasValue('N/A')).toBeFalse();
    expect(hasValue('')).toBeFalse();
    expect(hasValue(null)).toBeFalse();
    expect(hasValue('PG')).toBeTrue();
  });
});
