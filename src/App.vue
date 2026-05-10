<script setup lang="ts">
import { ref, computed } from 'vue';
import { articles } from './data/articles';

const searchQuery = ref('');

const filteredArticles = computed(() => {
  if (!searchQuery.value.trim()) {
    return articles;
  }

  const query = searchQuery.value.toLowerCase();
  return articles.filter(article =>
    article.title.toLowerCase().includes(query) ||
    article.content.toLowerCase().includes(query)
  );
});

const highlight = (text: string) => {
  if (!searchQuery.value.trim()) return text;

  const query = searchQuery.value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${query})`, 'gi');
  return text.replace(regex, '<span class="highlight">$1</span>');
};

const clearSearch = () => {
  searchQuery.value = '';
};
</script>

<template>
  <div class="container">
    <header class="header">
      <h1 class="title">Search</h1>
      <div class="search-wrapper">
        <div class="input-container">
          <input v-model="searchQuery" type="text" class="search-input" placeholder="Type keywords or phrases..." />
          <button v-if="searchQuery" @click="clearSearch" class="clear-btn" title="Clear search">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="15" y1="9" x2="9" y2="15"></line>
              <line x1="9" y1="9" x2="15" y2="15"></line>
            </svg>
          </button>
        </div>
      </div>
      <p class="results-count">
        <strong>{{ filteredArticles.length }} posts</strong> were found.
      </p>
    </header>

    <main class="posts-list">
      <div>
        <div v-for="article in filteredArticles" :key="article.id" class="post-card">
          <h2 class="post-title" v-html="highlight(article.title)"></h2>
          <span class="post-date">{{ article.date }}</span>
          <p class="post-excerpt" v-html="highlight(article.content)"></p>
        </div>
      </div>

      <div v-if="filteredArticles.length === 0" style="text-align: center;">
        <p>No posts match your search query.</p>
      </div>
    </main>
  </div>
</template>

<style>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: sans-serif;
}

.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 4rem 2rem;
}

.header {
  margin-bottom: 3rem;
}

.title {
  font-size: 2.5rem;
  margin-bottom: 1.5rem;
  color: black;
}

.search-wrapper {
  margin-bottom: 1.5rem;
}

.input-container {
  position: relative;
  display: flex;
  align-items: center;
}

.search-input {
  width: 100%;
  padding: 1rem 1.25rem;
  font-size: 1.125rem;
  border: 2px solid grey;
  background-color: white;
  outline: none;
  color: black;
  padding-right: 3rem;
}

.clear-btn {
  position: absolute;
  right: 1rem;
  background: none;
  border: none;
  color: grey;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.results-count {
  font-size: 1.125rem;
  color: grey;
}

.results-count strong {
  color: black;
}

.posts-list {
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
}

.post-title {
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.3;
  margin-bottom: 0.5rem;
  color: black;
}

.post-date {
  display: block;
  font-size: 0.9rem;
  font-style: italic;
  color: grey;
  margin-bottom: 1rem;
}

.post-excerpt {
  font-size: 1.05rem;
  color: grey;
  line-height: 1.6;
}

.highlight {
  background-color: yellow;
}
</style>
