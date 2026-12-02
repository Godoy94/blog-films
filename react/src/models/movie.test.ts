import { describe, expect, it } from 'vitest'
import { hasValue, posterUrl, typeLabel } from './movie'

describe('ajudantes do filme', () => {
  it('esconde pôster ausente', () => {
    expect(posterUrl('N/A')).toBeNull()
    expect(posterUrl('')).toBeNull()
    expect(posterUrl(null)).toBeNull()
    expect(posterUrl('https://example.test/poster.jpg')).toBe('https://example.test/poster.jpg')
  })

  it('traduz o tipo da OMDb', () => {
    expect(typeLabel('movie')).toBe('Filme')
    expect(typeLabel('series')).toBe('Série')
    expect(typeLabel('episode')).toBe('Episódio')
    expect(typeLabel('game')).toBe('Jogo')
    expect(typeLabel('other')).toBe('other')
  })

  it('trata N/A como vazio', () => {
    expect(hasValue('N/A')).toBe(false)
    expect(hasValue('')).toBe(false)
    expect(hasValue(null)).toBe(false)
    expect(hasValue('PG')).toBe(true)
  })
})
