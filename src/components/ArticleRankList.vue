<template>
  <div class="bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
    <div class="p-4">
      <div class="flex justify-between items-center mb-3">
        <h5 class="text-base font-semibold text-gray-900 dark:text-white">{{ title }}</h5>
        <a v-if="showMore" :href="moreLink" class="text-sm text-blue-600 hover:underline dark:text-blue-400">查看更多</a>
      </div>
      <div class="space-y-3">
        <div v-for="(article, index) in articles" :key="article.articleId" class="flex items-center justify-between">
          <div class="flex items-center flex-1 min-w-0">
            <span class="flex items-center justify-center w-5 h-5 mr-2 text-xs font-bold"
                  :class="index < 3 ? 'text-white bg-red-500 rounded' : 'text-gray-500'">
              {{ index + 1 }}
            </span>
            <a @click="handleClick(article)"
               class="text-sm text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 line-clamp-1 cursor-pointer flex-1 min-w-0">
              {{ article.articleTitle }}
            </a>
          </div>
          <span class="ml-2 px-2 py-1 text-xs font-medium text-red-700 bg-red-100 rounded-full dark:bg-red-900 dark:text-red-200 flex items-center flex-shrink-0">
            <svg class="w-3 h-3 mr-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"/>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z"/>
            </svg>
            {{ article.articleHot }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';

const props = defineProps({
  title: {
    type: String,
    default: '文章榜'
  },
  articles: {
    type: Array,
    default: () => []
  },
  showMore: {
    type: Boolean,
    default: false
  },
  moreLink: {
    type: String,
    default: '#'
  }
});

const emit = defineEmits(['article-click']);

const handleClick = (article) => {
  emit('article-click', article);
};
</script>

<style scoped>
.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>