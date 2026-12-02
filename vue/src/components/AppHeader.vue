<template>
  <header class="site-header">
    <div class="container site-header__bar">
      <RouterLink to="/" class="brand" active-class="" exact-active-class="">
        <span class="brand__mark" aria-hidden="true"></span>
        <span>Blog Filmes</span>
      </RouterLink>
      <nav aria-label="Principal">
        <ul class="nav-list">
          <li>
            <RouterLink to="/" exact-active-class="is-active">Posts</RouterLink>
          </li>
          <li>
            <RouterLink to="/new-post" active-class="is-active">Novo post</RouterLink>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>
