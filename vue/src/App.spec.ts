import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App.vue'
import { routes } from './router'

async function renderAt(path: string) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes,
  })
  router.push(path)
  await router.isReady()
  const wrapper = mount(App, {
    global: { plugins: [router] },
  })
  await flushPromises()
  return wrapper
}

function button(wrapper: VueWrapper, name: RegExp) {
  const found = wrapper.findAll('button').find((item) => {
    const label = `${item.attributes('aria-label') || ''} ${item.text()}`.replace(/\s+/g, ' ').trim()
    return name.test(label)
  })
  if (!found) {
    throw new Error(`Não achei o botão ${name}`)
  }
  return found
}

describe('Blog Filmes', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('mostra o post inicial e o atalho para o conteúdo', async () => {
    const wrapper = await renderAt('/')
    expect(wrapper.text()).toContain('Posts recentes')
    expect(wrapper.text()).toContain('Breaking Bad')
    expect(wrapper.text()).toContain('Série · 2008–2013')
    expect(wrapper.get('a.skip-link').attributes('href')).toBe('#conteudo')
    expect(document.title).toBe('Posts recentes · Blog Filmes')
  })

  it('apaga um post só depois da confirmação', async () => {
    const wrapper = await renderAt('/')
    await button(wrapper, /Excluir/).trigger('click')
    expect(wrapper.text()).toContain('Excluir este post deste navegador?')
    await button(wrapper, /Cancelar/).trigger('click')
    expect(wrapper.text()).toContain('Breaking Bad')

    await button(wrapper, /Excluir\s*Breaking Bad/).trigger('click')
    await button(wrapper, /^Excluir$/).trigger('click')
    await flushPromises()
    expect(wrapper.text()).toContain('Nenhum post por aqui')
  })

  it('busca na amostra, salva o título e recusa duplicata', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    const wrapper = await renderAt('/new-post')
    expect(wrapper.text()).toContain('amostra que vem com o projeto')
    expect(document.title).toBe('Novo post · Blog Filmes')

    await wrapper.get('form').trigger('submit')
    await flushPromises()
    expect(wrapper.text()).toContain('Digite um título para buscar.')
    await button(wrapper, /Fechar aviso/).trigger('click')
    expect(wrapper.text()).not.toContain('Digite um título para buscar.')

    await wrapper.get('#busca').setValue('interestelar')
    await wrapper.get('form').trigger('submit')
    await flushPromises()
    expect(wrapper.text()).toContain('Interstellar')
    expect(wrapper.text()).toContain('1 resultado')
    expect(fetchMock).not.toHaveBeenCalled()

    await button(wrapper, /Adicionar/).trigger('click')
    await flushPromises()
    expect(wrapper.text()).toContain('Posts recentes')
    expect(wrapper.text()).toContain('Interstellar')

    await wrapper.get('a[href="/new-post"]').trigger('click')
    await flushPromises()
    await wrapper.get('#busca').setValue('interestelar')
    await wrapper.get('form').trigger('submit')
    await flushPromises()
    await button(wrapper, /Adicionar/).trigger('click')
    await flushPromises()
    expect(wrapper.text()).toContain('já está nos seus posts')
  })

  it('avisa quando a amostra não tem o título', async () => {
    const wrapper = await renderAt('/new-post')
    await wrapper.get('#busca').setValue('zzzz-nao-existe')
    await wrapper.get('form').trigger('submit')
    await flushPromises()
    expect(wrapper.text()).toContain('Nenhum título da amostra')
  })

  it('consulta a OMDb de mentira quando a chave está definida', async () => {
    window.__ENV = { OMDB_API_KEY: 'test-key' }
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        Response: 'True',
        Search: [{ Title: 'Amélie', Year: '2001', imdbID: 'tt0211915', Type: 'movie', Poster: 'N/A' }],
      }),
    })
    vi.stubGlobal('fetch', fetchMock)
    const wrapper = await renderAt('/new-post')
    expect(wrapper.text()).not.toContain('amostra que vem com o projeto')
    await wrapper.get('#busca').setValue('Amelie')
    await wrapper.get('form').trigger('submit')
    await flushPromises()
    expect(wrapper.text()).toContain('Amélie')
    expect(fetchMock).toHaveBeenCalledWith('https://www.omdbapi.com/?s=Amelie&apikey=test-key')
  })

  it('mostra a ficha da amostra e o link do IMDb', async () => {
    const wrapper = await renderAt('/details-post/tt0245429')
    expect(wrapper.text()).toContain('Spirited Away')
    expect(wrapper.text()).toContain('Hayao Miyazaki')
    expect(wrapper.text()).toContain('amostra que acompanha o projeto')
    expect(wrapper.get('a[href="https://www.imdb.com/title/tt0245429/"]').text()).toBe('Ver no IMDb')
    expect(document.title).toBe('Spirited Away · Blog Filmes')
  })

  it('explica a chave quando o id não está na amostra', async () => {
    const wrapper = await renderAt('/details-post/tt0000000')
    expect(wrapper.text()).toContain('OMDB_API_KEY')
    expect(wrapper.text()).not.toContain('amostra que acompanha')
  })

  it('renderiza a ficha devolvida pela OMDb', async () => {
    window.__ENV = { OMDB_API_KEY: 'test-key' }
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          Title: 'Amélie',
          Year: '2001',
          Rated: 'R',
          Released: '08 Feb 2002',
          Runtime: '122 min',
          Genre: 'Comedy, Romance',
          Director: 'Jean-Pierre Jeunet',
          Writer: 'Guillaume Laurant',
          Actors: 'Audrey Tautou',
          Plot: 'Amélie decides to help those around her.',
          Language: 'French',
          Country: 'France',
          Awards: 'N/A',
          Poster: 'N/A',
          Ratings: [{ Source: 'Internet Movie Database', Value: '8.3/10' }],
          Metascore: 'N/A',
          imdbRating: '8.3',
          imdbVotes: '800000',
          imdbID: 'tt0211915',
          Type: 'movie',
          Response: 'True',
        }),
      }),
    )
    const wrapper = await renderAt('/details-post/tt0211915')
    expect(wrapper.text()).toContain('Amélie')
    expect(wrapper.text()).toContain('Jean-Pierre Jeunet')
    expect(wrapper.text()).toContain('Nota IMDb 8.3')
    expect(wrapper.text()).not.toContain('amostra que acompanha')
  })

  it('mostra a página de endereço inexistente', async () => {
    const wrapper = await renderAt('/caminho-que-nao-existe')
    expect(wrapper.text()).toContain('Página não encontrada')
    expect(wrapper.text()).toContain('Ir para os posts')
    expect(document.title).toBe('Página não encontrada · Blog Filmes')
  })
})
