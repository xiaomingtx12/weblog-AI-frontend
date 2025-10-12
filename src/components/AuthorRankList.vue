<template>
  <div class="bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
    <div class="p-4">
      <div class="flex justify-between items-center mb-3">
        <h5 class="text-base font-semibold text-gray-900 dark:text-white">{{ title }}</h5>
        <a v-if="showMore" :href="moreLink" class="text-sm text-blue-600 hover:underline dark:text-blue-400">查看更多</a>
      </div>
      <div class="space-y-3">
        <div v-for="(author, index) in authors" :key="author.userId" class="flex items-center py-2">
          <div @click="$emit('user-click', author.userId)" class="flex-shrink-0 mr-3 relative">
            <img class="w-10 h-10 rounded-full" :src="author.avatar || defaultAvatar" alt="作者头像">
            <div v-if="index < 3" class="absolute -top-1 -right-1 w-5 h-5 bg-yellow-400 rounded-full flex items-center justify-center text-xs font-bold text-white">{{ index + 1 }}</div>
          </div>
          <div  @click="$emit('user-click', author.userId)" class="flex-1 min-w-0">
            <p class="text-sm font-medium text-gray-900 truncate dark:text-white">
              {{ author.nickname }}
            </p>
            <p class="text-xs text-gray-500 truncate dark:text-gray-400">
              {{ author.introduction || '暂无简介' }}
            </p>
          </div>
          <div class="ml-2 px-2 py-1 text-xs font-medium text-yellow-700 bg-yellow-100 rounded-full dark:bg-yellow-900 dark:text-yellow-200 flex items-center">
            <svg class="w-3 h-3 mr-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"/>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z"/>
            </svg>
            {{ author.authorHot }}
          </div>
          <button
              v-if="showFollowButton"
              @click="handleFollow(author.userId)"
              class="ml-2 inline-flex items-center px-3 py-1 text-xs font-medium text-center rounded-lg focus:ring-4 focus:outline-none transition-all"
              :class="{
                'bg-gray-100 text-gray-800 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600': author.isFollowed,
                'bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600': !author.isFollowed
              }"
          >
            <svg class="w-3 h-3 mr-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
            {{ author.isFollowed ? '已关注' : '关注' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { defineProps, defineEmits } from 'vue';

const props = defineProps({
  // 标题
  title: {
    type: String,
    default: '作者榜'
  },
  // 作者列表
  authors: {
    type: Array,
    default: () => []
  },
  // 默认头像
  defaultAvatar: {
    type: String,
    default: 'http://img.luxiaoming.com:9000/weblog/11ba34b65fe0457a9ee6eee988e142d8.png'
  },
  // 是否显示关注按钮
  showFollowButton: {
    type: Boolean,
    default: true
  },
  // 是否显示查看更多
  showMore: {
    type: Boolean,
    default: false
  },
  // 查看更多链接
  moreLink: {
    type: String,
    default: '#'
  }
});

const emit = defineEmits(['follow']);

// 处理关注事件
const handleFollow = (authorId) => {
  emit('follow', authorId);
};
</script>