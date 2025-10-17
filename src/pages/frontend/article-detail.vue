<template>
  <Header></Header>
  <!-- 主内容区域 -->
  <main class="container max-w-screen-xl mx-auto px-4 md:px-6 py-4">

    <!-- 左侧互动按钮栏 -->
<!--    <div class="hidden md:flex flex-col fixed right-[calc(69%+350px)] top-1/3 z-10 space-y-3">-->
<!--      <div class="flex flex-col items-center">-->
<!--        &lt;!&ndash; 点赞按钮 &ndash;&gt;-->
<!--        <button @click="handleLike"-->
<!--                class="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-100 hover:scale-110 transition-all relative dark:bg-gray-800 dark:hover:bg-gray-700 border border-gray-100 dark:border-gray-700"-->
<!--                :class="{ 'bg-red-50 dark:bg-red-900/20': isLiked }">-->
<!--          <svg class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none"-->
<!--               viewBox="0 0 24 24" stroke="currentColor"-->
<!--               :class="{ 'text-red-500 dark:text-red-400': isLiked, 'text-gray-500 dark:text-gray-400': !isLiked }">-->
<!--            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"-->
<!--                  d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"/>-->
<!--          </svg>-->
<!--          <span-->
<!--                class="absolute -top-2 -right-2 bg-blue-100 text-blue-800 text-xs font-medium px-2 py-0.5 rounded-full dark:bg-blue-900 dark:text-blue-300">{{-->
<!--              likeCount-->
<!--            }}</span>-->
<!--        </button>-->
<!--        <span class="text-xs text-gray-500 mt-1 dark:text-gray-400">点赞</span>-->
<!--      </div>-->

<!--      <div class="flex flex-col items-center">-->
<!--        &lt;!&ndash; 评论按钮 &ndash;&gt;-->
<!--        <button @click="scrollToComment"-->
<!--                class="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-100 hover:scale-110 transition-all relative dark:bg-gray-800 dark:hover:bg-gray-700 border border-gray-100 dark:border-gray-700"-->
<!--                :class="{ 'bg-blue-50 dark:bg-blue-900/20': commentCount > 0 }">-->
<!--          <svg class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none"-->
<!--               viewBox="0 0 24 24" stroke="currentColor"-->
<!--               :class="{ 'text-blue-500 dark:text-blue-400': commentCount > 0, 'text-gray-500 dark:text-gray-400': commentCount === 0 }">-->
<!--            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"-->
<!--                  d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/>-->
<!--          </svg>-->
<!--          <span v-if="commentCount !== undefined"-->
<!--                class="absolute -top-2 -right-2 bg-blue-100 text-blue-800 text-xs font-medium px-2 py-0.5 rounded-full dark:bg-blue-900 dark:text-blue-300">{{ commentCount }}</span>-->
<!--        </button>-->
<!--        <span class="text-xs text-gray-500 mt-1 dark:text-gray-400">评论</span>-->
<!--      </div>-->
<!--      <div class="flex flex-col items-center">-->
<!--        &lt;!&ndash; 收藏按钮 &ndash;&gt;-->
<!--        <button @click="handleCollect"-->
<!--                class="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-100 hover:scale-110 transition-all relative dark:bg-gray-800 dark:hover:bg-gray-700 border border-gray-100 dark:border-gray-700"-->
<!--                :class="{ 'bg-blue-50 dark:bg-blue-900/20': isCollected }">-->
<!--          <svg class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none"-->
<!--               viewBox="0 0 24 24" stroke="currentColor"-->
<!--               :class="{ 'text-blue-500 dark:text-blue-400': isCollected, 'text-gray-500 dark:text-gray-400': !isCollected }">-->
<!--            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"-->
<!--                  d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/>-->
<!--          </svg>-->
<!--          <span-->
<!--                class="absolute -top-2 -right-2 bg-blue-100 text-blue-800 text-xs font-medium px-2 py-0.5 rounded-full dark:bg-blue-900 dark:text-blue-300">{{ collectCount }}</span>-->
<!--        </button>-->
<!--        <span class="text-xs text-gray-500 mt-1 dark:text-gray-400">收藏</span>-->
<!--      </div>-->

<!--      <div class="flex flex-col items-center">-->
<!--        &lt;!&ndash; 分享按钮 &ndash;&gt;-->
<!--        <button @click="handleShare"-->
<!--                class="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-100 hover:scale-110 transition-all dark:bg-gray-800 dark:hover:bg-gray-700 border border-gray-100 dark:border-gray-700">-->
<!--          <svg class="w-5 h-5 text-gray-500 dark:text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none"-->
<!--               viewBox="0 0 24 24" stroke="currentColor">-->
<!--            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"-->
<!--                  d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"/>-->
<!--          </svg>-->
<!--        </button>-->
<!--        <span class="text-xs text-gray-500 mt-1 dark:text-gray-400">分享</span>-->
<!--      </div>-->

<!--      <div class="flex flex-col items-center">-->
<!--        &lt;!&ndash; 举报按钮 &ndash;&gt;-->
<!--        <button @click="handleReport"-->
<!--                class="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center hover:bg-gray-100 hover:scale-110 transition-all dark:bg-gray-800 dark:hover:bg-gray-700 border border-gray-100 dark:border-gray-700">-->
<!--          <svg class="w-5 h-5 text-gray-500 dark:text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none"-->
<!--               viewBox="0 0 24 24" stroke="currentColor">-->
<!--            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"-->
<!--                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>-->
<!--          </svg>-->
<!--        </button>-->
<!--        <span class="text-xs text-gray-500 mt-1 dark:text-gray-400">举报</span>-->
<!--      </div>-->
<!--    </div>-->

    <!-- grid 表格布局，分为 4 列 -->
    <div class="grid grid-cols-4 gap-7">
      <!-- 左边栏，占用 3 列 -->
      <div class="col-span-4 md:col-span-3 mb-3">
        <!-- 文章卡片父容器 -->
        <div
            class="w-full p-5 mb-3 bg-white border border-gray-200 rounded-lg dark:bg-gray-800 dark:border-gray-700">

          <!-- 文章标题、标签、Meta 信息 -->
          <div class="bg-white dark:bg-gray-900">
            <div class="max-w-screen-xl flex flex-col flex-wrap mx-auto px-4 md:px-6 pb-14 pt-10">
              <!-- 标签集合 -->
              <div v-if="article.tags && article.tags.length > 0" class="mb-5">
                <span @click="goTagArticleListPage(tag.id, tag.name)" v-for="(tag, index) in article.tags" :key="index"
                      class="inline-block mb-1 cursor-pointer bg-green-100 text-green-800 text-sm font-medium me-2
                    px-2.5 py-0.5 rounded-md hover:bg-green-200 hover:text-green-900
                    dark:bg-green-900 dark:hover:bg-green-950 dark:text-green-300">
                    # {{ tag.name }}
                </span>
              </div>

              <!-- 文章标题 -->
              <h1 class="font-bold text-4xl md:text-5xl mb-8 dark:text-white">{{ article.title }}</h1>
              <!-- Meta 信息 -->
              <div class="flex gap-3 md:gap-6 text-gray-400 items-center text-sm">
                <!-- 字数 -->
                <div class="flex items-center" data-tooltip-target="word-tooltip-bottom"
                     data-tooltip-placement="bottom">
                  <svg t="1701512226243" class="w-4 h-4 mr-1 icon" viewBox="0 0 1024 1024" version="1.1"
                       xmlns="http://www.w3.org/2000/svg" p-id="28617" width="48" height="48">
                    <path
                        d="M682.666667 85.333333l213.333333 213.333334v597.674666a42.368 42.368 0 0 1-42.368 42.325334H170.368A42.666667 42.666667 0 0 1 128 896.341333V127.658667C128 104.277333 146.986667 85.333333 170.368 85.333333H682.666667z m-85.333334 256v212.864L512 469.333333l-84.906667 85.333334L426.666667 341.333333H341.333333v341.333334h85.333334l85.333333-85.333334 85.333333 85.333334h85.333334V341.333333h-85.333334z"
                        p-id="28618" fill="#8a8a8a"></path>
                  </svg>
                  {{ article.totalWords }}
                </div>
                <!-- 文章字数 Tooltip -->
                <div id="word-tooltip-bottom" role="tooltip"
                     class="absolute z-10 invisible inline-block px-3 py-2 text-xs font-medium text-white bg-gray-900 rounded shadow-sm opacity-0 tooltip dark:bg-gray-700">
                  总字数
                  <div class="tooltip-arrow" data-popper-arrow></div>
                </div>

                <!-- 阅读时长 -->
                <div class="hidden md:block">
                  <div class="flex items-center" data-tooltip-target="read-time-tooltip-bottom"
                       data-tooltip-placement="bottom">
                    <svg t="1701512553358" class="w-4 h-4 mr-1.5 icon" viewBox="0 0 1024 1024" version="1.1"
                         xmlns="http://www.w3.org/2000/svg" p-id="37812" width="48" height="48">
                      <path
                          d="M513 33.22c-265.1 0-480 214.9-480 480s214.9 480 480 480 480-214.9 480-480-214.9-480-480-480z m208.9 652.59c-11.05 19.13-35.51 25.69-54.64 14.64L474.1 588.93c-13.06-7.54-20.26-21.34-19.99-35.42 0-0.17-0.01-0.34-0.01-0.51V329.95c0-22.09 17.91-40 40-40s40 17.91 40 40v201.23l173.17 99.98c19.12 11.05 25.68 35.51 14.63 54.65z"
                          fill="#8a8a8a" p-id="37813"></path>
                    </svg>
                    {{ article.readTime }}
                  </div>
                  <!-- 阅读时长 Tooltip -->
                  <div id="read-time-tooltip-bottom" role="tooltip"
                       class="absolute z-10 invisible inline-block px-3 py-2 text-xs font-medium text-white bg-gray-900 rounded shadow-sm opacity-0 tooltip dark:bg-gray-700">
                    阅读时长
                    <div class="tooltip-arrow" data-popper-arrow></div>
                  </div>
                </div>

                <!-- 发布时间 -->
                <div class="flex items-center" data-tooltip-target="publish-time-tooltip-bottom"
                     data-tooltip-placement="bottom">
                  <svg t="1701513012543" class="w-[18px] h-[18px] mr-1 icon" viewBox="0 0 1024 1024" version="1.1"
                       xmlns="http://www.w3.org/2000/svg" p-id="41600" width="48" height="48">
                    <path
                        d="M725.333333 170.666667h74.709334C864.853333 170.666667 917.333333 223.189333 917.333333 288.096V799.893333C917.333333 864.757333 864.832 917.333333 800.042667 917.333333H223.957333C159.146667 917.333333 106.666667 864.810667 106.666667 799.904V288.106667C106.666667 223.242667 159.168 170.666667 223.957333 170.666667H298.666667v-32a32 32 0 0 1 64 0v32h298.666666v-32a32 32 0 0 1 64 0v32z m0 64v32a32 32 0 0 1-64 0v-32H362.666667v32a32 32 0 0 1-64 0v-32h-74.709334A53.354667 53.354667 0 0 0 170.666667 288.096V799.893333A53.301333 53.301333 0 0 0 223.957333 853.333333h576.085334A53.354667 53.354667 0 0 0 853.333333 799.904V288.106667A53.301333 53.301333 0 0 0 800.042667 234.666667H725.333333z m-10.666666 224a32 32 0 0 1 0 64H309.333333a32 32 0 0 1 0-64h405.333334zM586.666667 618.666667a32 32 0 0 1 0 64H309.333333a32 32 0 0 1 0-64h277.333334z"
                        fill="#8a8a8a" p-id="41601"></path>
                  </svg>
                  {{ formatDate(article.createTime) }}
                </div>
                <!-- 发布时间 Tooltip -->
                <div id="publish-time-tooltip-bottom" role="tooltip"
                     class="absolute z-10 invisible inline-block px-3 py-2 text-xs font-medium text-white bg-gray-900 rounded shadow-sm opacity-0 tooltip dark:bg-gray-700">
                  发布时间
                  <div class="tooltip-arrow" data-popper-arrow></div>
                </div>

                <!-- 分类 -->
                <div class="flex items-center" data-tooltip-target="category-tooltip-bottom"
                     data-tooltip-placement="bottom">
                  <svg t="1701513357854" class="w-4 h-4 mr-1.5 icon" viewBox="0 0 1024 1024" version="1.1"
                       xmlns="http://www.w3.org/2000/svg" p-id="50560" width="48" height="48">
                    <path
                        d="M476.7232 112.503467L121.634133 279.825067a68.266667 68.266667 0 0 0 1.6896 124.279466l355.089067 155.648a68.266667 68.266667 0 0 0 54.818133 0l355.089067-155.6992a68.266667 68.266667 0 0 0 1.672533-124.279466l-355.089066-167.253334a68.266667 68.266667 0 0 0-58.197334 0zM150.7328 341.572267l355.089067-167.304534 355.072 167.253334-355.089067 155.6992-355.072-155.648zM860.842667 685.346133a34.133333 34.133333 0 0 1 28.962133 61.781334l-2.4064 1.1264-368.810667 155.682133a34.133333 34.133333 0 0 1-23.671466 1.0752l-2.8672-1.0752-368.7936-155.648a34.133333 34.133333 0 0 1 24.064-63.829333l2.491733 0.938666 355.498667 150.050134 355.5328-150.101334z"
                        fill="#444444" p-id="50561"></path>
                    <path
                        d="M853.333333 512l-341.486933 153.634133L170.666667 512.341333v55.210667c0 13.4656 7.748267 25.6512 19.712 30.9248l286.190933 126.976a78.7968 78.7968 0 0 0 35.2768 8.3968c12.049067 0 24.081067-2.798933 35.293867-8.3968l286.498133-127.249067A33.7408 33.7408 0 0 0 853.333333 567.278933V512z"
                        fill="#00B386" p-id="50562"></path>
                  </svg>
                  <a @click="goCategoryArticleListPage(article.categoryId, article.categoryName)"
                     class="cursor-pointer mr-1 hover:underline">{{ article.categoryName }}</a>
                </div>
                <!-- 分类 Tooltip -->
                <div id="category-tooltip-bottom" role="tooltip"
                     class="absolute z-10 invisible inline-block px-3 py-2 text-xs font-medium text-white bg-gray-900 rounded shadow-sm opacity-0 tooltip dark:bg-gray-700">
                  分类
                  <div class="tooltip-arrow" data-popper-arrow></div>
                </div>

                <!-- 阅读量 -->
                <div class="flex items-center" data-tooltip-target="read-num-tooltip-bottom"
                     data-tooltip-placement="bottom">
                  <svg t="1701513523793" class="w-[18px] h-[18px] mr-1 icon" viewBox="0 0 1024 1024"
                       version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="56112" width="48"
                       height="48">
                    <path
                        d="M512 87.806c-234.721 0-424.194 189.474-424.194 424.194s189.474 424.194 424.194 424.194 424.194-189.474 424.194-424.194-189.474-424.194-424.194-424.194zM594.010 825.904c-18.382 12.725-25.452 8.484-12.725-4.242 11.312-12.725 83.425-103.22-29.694-168.263-36.763-21.21-49.49-72.113-49.49-83.425 0-12.725 2.829-18.382-7.069-14.141-8.484 2.829-195.13 91.908-41.007 265.828 9.899 11.312 5.655 14.141-12.725 5.655-419.953-224.822 137.155-579.732 145.639-583.974 8.484-5.655 5.655 2.829-1.414 16.967-12.725 25.452-45.248 164.022 41.007 220.582 87.668 56.56 213.509 172.507-32.522 345.012z"
                        p-id="56113" fill="#8a8a8a"></path>
                  </svg>
                  {{ article.readNum }}
                </div>
                <div id="read-num-tooltip-bottom" role="tooltip"
                     class="absolute z-10 invisible inline-block px-3 py-2 text-xs font-medium text-white bg-gray-900 rounded shadow-sm opacity-0 tooltip dark:bg-gray-700">
                  阅读量
                  <div class="tooltip-arrow" data-popper-arrow></div>
                </div>
              </div>
            </div>
          </div>
          <!-- 文章 -->
          <article>
            <!-- 正文 -->
            <div :class="{ 'dark': isDark }">
              <div ref="articleContentRef" class="mt-5 article-content" v-viewer v-html="article.content"></div>
            </div>

            <!-- 上下篇 -->
            <nav class="flex flex-row mt-7">
              <!-- basis-1/2 用于占用 flex 布局的一半空间 -->
              <div class="basis-1/2">
                <!-- h-full 指定高度占满 -->
                <a v-if="article.preArticle"
                   @click="router.push('/article/' + article.preArticle.articleId)"
                   class="cursor-pointer flex flex-col h-full p-4 mr-3 text-base font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:border-sky-500 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">
                  <div>
                    <svg class="inline w-3.5 h-3.5 mr-2 mb-1" aria-hidden="true"
                         xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
                      <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"
                            stroke-width="2" d="M13 5H1m0 0 4 4M1 5l4-4"></path>
                    </svg>
                    上一篇
                  </div>
                  <div>{{ article.preArticle.articleTitle }}</div>
                </a>
              </div>

              <div class="basis-1/2">
                <!-- text-right 指定文字居右显示 -->
                <a v-if="article.nextArticle"
                   @click="router.push('/article/' + article.nextArticle.articleId)"
                   class="cursor-pointer flex flex-col h-full text-right p-4 text-base font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:border-sky-500 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">
                  <div>
                    下一篇
                    <svg class="inline w-3.5 h-3.5 ml-2 mb-1" aria-hidden="true"
                         xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
                      <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"
                            stroke-width="2" d="M1 5h12m0 0L9 1m4 4L9 9"></path>
                    </svg>
                  </div>
                  <div>{{ article.nextArticle.articleTitle }}</div>
                </a>
              </div>
            </nav>
          </article>


        </div>

        <!-- 评论组件 -->
        <Comment ref="commentRef" class="comment-section" :user-id="userStore.userInfo.userId"  :article-id="article.articleId"></Comment>
      </div>

      <!-- 右边侧边栏，占用一列 -->
      <aside class="col-span-4 md:col-span-1">
        <div>
<!--          &lt;!&ndash; 博主信息 &ndash;&gt;-->
<!--          <UserInfoCard :user-info="userInfo" :user-id="article.userId" :is-following="isFollowingAuthor" @follow-change="handleFollowChange"></UserInfoCard>-->

          <!-- 分类 -->
          <CategoryListCard></CategoryListCard>

          <!-- 标签 -->
          <TagListCard></TagListCard>
        </div>

        <!-- 文章目录 -->
        <Toc></Toc>

      </aside>
    </div>
  </main>

  <!-- 返回顶部 -->
  <ScrollToTopButton></ScrollToTopButton>
  <!-- AI助手组件 -->
  <AIHelper
      ref="aiHelperRef"
      @send-message="handleAIMessage"
  />

  <Footer></Footer>
</template>

<script setup>
import Header from '@/layouts/frontend/components/Header.vue'
import Footer from '@/layouts/frontend/components/Footer.vue'
import UserInfoCard from '@/layouts/frontend/components/UserInfoCard.vue'
import TagListCard from '@/layouts/frontend/components/TagListCard.vue'
import CategoryListCard from '@/layouts/frontend/components/CategoryListCard.vue'
import ScrollToTopButton from '@/layouts/frontend/components/ScrollToTopButton.vue'
import Toc from '@/layouts/frontend/components/Toc.vue'
import {getArticleDetail} from '@/api/frontend/article'
import {ref,watch, onMounted, onBeforeUnmount, nextTick} from 'vue'
import hljs from 'highlight.js'
import 'highlight.js/styles/tokyo-night-dark.css'
import {initTooltips} from 'flowbite'
import Comment from '@/components/Comment.vue'
import AIHelper from '@/components/AIHelper.vue'
import {undoThumb, doThumb} from '@/api/frontend/thumb'
import {cancelCollectArticle, collectArticle} from "@/api/frontend/article";
import {useUserStore} from '@/stores/user'
import {useDark} from '@vueuse/core'
import {ElMessage} from "element-plus";

import {findUserInfo, findUserProfile} from "@/api/frontend/user.js";
import {formatDate} from "@/composables/utils.js";
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
// 用户信息
const userInfo = ref({})
// 点赞状态
const isLiked = ref(false)
const likeCount = ref(0)

// 收藏状态
const isCollected = ref(false)
const collectCount = ref(0)

//评论数
const commentCount = ref(0)

// 评论区域引用
const commentRef = ref(null)
// 是否是暗黑模式
const isDark = useDark()

// 路由传递过来的文章 ID
// console.log(route.params.articleId)

// 文章数据
const article = ref({})

const isFollowingAuthor = ref(false) // 新增是否关注作者状态

//在父组件中处理关注状态变化：
const handleFollowChange = (isFollowing) => {
  isFollowingAuthor.value = isFollowing
}

// 获取文章详情
function refreshArticleDetail(articleId) {
  const userId = userStore.userInfo.userId
  // const articleId2 = route.params.articleId
  getArticleDetail({userId, articleId}).then((res) => {
    if (res.success) {
      article.value = res.data
      // 设置是否关注作者状态
      isFollowingAuthor.value = res.data.followingAuthor || false
      //获取作者信息，把作者信息赋值给userInfo传递给子组件
      // getUserProfile()
      // getUserInfo()
      // 初始化点赞状态
      isLiked.value = res.data.thumb || false
      likeCount.value = res.data.thumbNum || 0

      // 初始化收藏状态
      isCollected.value = res.data.collection || false
      collectCount.value = res.data.collectionNum || 0

      //初始化评论数
      commentCount.value = res.data.commentNum || 0
    }
    // 该文章不存在(错误码为 20010)
    if (!res.success && res.errorCode == '20010') {
      // 手动跳转 404 页面
      router.push({name: 'NotFound'})
      return
    }
    nextTick(() => {
      // 获取所有 pre code 节点
      let highlight = document.querySelectorAll('pre code')
      // 循环高亮
      highlight.forEach((block) => {
        hljs.highlightElement(block)
      })

      // 获取所有的 pre 节点
      let preElements = document.querySelectorAll('pre')
      preElements.forEach(preElement => {
        // 找到第一个 code 元素
        let firstCode = preElement.querySelector('code');
        if (firstCode) {
          let copyCodeBtn = '<button class="hidden copy-code-btn flex items-center justify-center"><div class="copy-icon"></div></button>'
          firstCode.insertAdjacentHTML('beforebegin', copyCodeBtn);

          // 获取刚插入的按钮
          let copyBtn = firstCode.previousSibling;
          copyBtn.addEventListener('click', () => {
            // 添加 copied 样式
            copyBtn.classList.add('copied');
            copyToClipboard(preElement.textContent)
            // 1.5 秒后移除 copied 样式
            setTimeout(() => {
              copyBtn.classList.remove('copied');
            }, 1500);
          });
        }

        // 添加事件监听器
        preElement.addEventListener('mouseenter', handleMouseEnter);
        preElement.addEventListener('mouseleave', handleMouseLeave);
      })
    })
  })
}

refreshArticleDetail(route.params.articleId)
//获取用户信息   此处传递的是文章作者的userId
const getUserInfo = () => {
  findUserInfo({userId: article.value.userId}).then((res) => {
    if (res.success) {
      userInfo.value = res.data
    }
  }).catch((error) => {
    console.error('获取用户信息失败:', error)
  })
}
// 获取用户信息   此处传递的是文章作者的userId
const getUserProfile = () => {
  findUserProfile({userId: article.value.userId}).then((res) => {
    if (res.success) {
      userInfo.value = res.data
    }
  }).catch((error) => {
    console.error('获取用户信息失败:', error)
  })
}

// 跳转分类文章列表页
const goCategoryArticleListPage = (id, name) => {
  // 跳转时通过 query 携带参数（分类 ID、分类名称）
  router.push({path: '/category/article/list', query: {id, name}})
}

// 跳转标签文章列表页
const goTagArticleListPage = (id, name) => {
  // 跳转时通过 query 携带参数（标签 ID、标签名称）
  router.push({path: '/tag/article/list', query: {id, name}})
}

// 监听路由
watch(route, (newRoute, oldRoute) => {
  // 重新渲染文章详情
  refreshArticleDetail(newRoute.params.articleId)
})


// 复制内容到剪切板
function copyToClipboard(text) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
}

const handleMouseEnter = (event) => {
  // 鼠标移入，显示按钮
  let copyBtn = event.target.querySelector('button');
  if (copyBtn) {
    copyBtn.classList.remove('hidden');
    copyBtn.classList.add('block');
  }
}

const handleMouseLeave = (event) => {
  // 鼠标移出，隐藏按钮
  let copyBtn = event.target.querySelector('button');
  if (copyBtn) {
    copyBtn.classList.add('hidden');
  }
}

// 点赞文章
const handleLike = () => {
  if (!userStore.userInfo.userId) {
    ElMessage.warning('请先登录')
    return
  }
  const userId = userStore.userInfo.userId

  if (isLiked.value) {
    // 取消点赞
    undoThumb({userId, articleId: route.params.articleId})
        .then(res => {
          if (res.success) {
            isLiked.value = false
            likeCount.value = Math.max(0, likeCount.value - 1)
            ElMessage.success('已取消点赞')
          }else {
            ElMessage.error(res.message)
          }
        })
        .catch(error => {
          console.error('取消点赞失败:', error)
          ElMessage.error('操作失败')
        })
  } else {
    // 点赞
    doThumb({userId, articleId: route.params.articleId})
        .then(res => {
          if (res.success) {
            isLiked.value = true
            likeCount.value += 1
            ElMessage.success('点赞成功')
          }else {
            ElMessage.error(res.message)
          }
        })
        .catch(error => {
          console.error('点赞失败:', error)
          ElMessage.error('操作失败')
        })
  }
}

// 收藏文章
const handleCollect = () => {
  if (!userStore.userInfo.userId) {
    ElMessage.warning('请先登录')
    return
  }
  const userId = userStore.userInfo.userId
  if (isCollected.value) {
    // 取消收藏
    cancelCollectArticle({userId, articleId: route.params.articleId})
        .then(res => {
          if (res.success) {
            isCollected.value = false
            ElMessage.success('已取消收藏')
          }else {
            ElMessage.error(res.message)
          }
        })
        .catch(error => {
          console.error('取消收藏失败:', error)
          ElMessage.error('操作失败')
        })
  } else {
    // 收藏
    collectArticle({userId, articleId: route.params.articleId})
        .then(res => {
          if (res.success) {
            isCollected.value = true
            ElMessage.success('收藏成功')
          }else {
            ElMessage.error(res.message)
          }
        })
        .catch(error => {
          console.error('收藏失败:', error)
          ElMessage.error('操作失败')
        })
  }
}


// 分享文章
const handleShare = () => {
  // 实现分享逻辑
  ElMessage({
    message: '功能待后续上线',
    type: 'success'
  })
}

// 举报文章
const handleReport = () => {
  // 实现举报逻辑
  ElMessage({
    message: '功能待后续上线',
    type: 'success'
  })
}

// 滚动到评论区
const scrollToComment = () => {
  const commentElement = document.querySelector('.comment-section')
  if (commentElement) {
    commentElement.scrollIntoView({behavior: 'smooth'})
  }
}
// AI助手引用
const aiHelperRef = ref(null)

// 处理AI消息
const handleAIMessage = (message) => {
  console.log('用户发送消息:', message)
  // 这里可以调用实际的AI API
}


// 初始化 Flowbit 组件
onMounted(() => {
  // getUserProfile()
  // initTooltips();
})
</script>

<style scoped>

/* h1, h2, h3, h4, h5, h6 标题样式 */
::v-deep(.article-content h1,
.article-content h2,
.article-content h3,
.article-content h4,
.article-content h5,
.article-content h6) {
  color: #292525;
  line-height: 150%;
  font-family: PingFang SC, Helvetica Neue, Helvetica, Hiragino Sans GB, Microsoft YaHei, "\5FAE\8F6F\96C5\9ED1", Arial, sans-serif;
}
::v-deep(.article-content h2) {
  line-height: 1.5;
  font-weight: 700;
  font-synthesis: style;
  font-size: 24px;
  margin-top: 40px;
  margin-bottom: 26px;
  line-height: 140%;
  border-bottom: 1px solid rgb(241 245 249);
  padding-bottom: 15px;
}
::v-deep(.dark .article-content h2) {
  --tw-text-opacity: 1;
  color: rgb(226 232 240/var(--tw-text-opacity));
  border-bottom: 1px solid;
  border-color: rgb(55 65 81 / 1);
}

::v-deep(.article-content h3) {
  font-size: 20px;
  margin-top: 40px;
  margin-bottom: 16px;
  font-weight: 600;
}

::v-deep(.dark .article-content h3) {
  --tw-text-opacity: 1;
  color: rgb(226 232 240/var(--tw-text-opacity));
}

::v-deep(.article-content h4) {
  font-size: 18px;
  margin-top: 30px;
  margin-bottom: 16px;
  font-weight: 600;
}

::v-deep(.dark .article-content h4) {
  --tw-text-opacity: 1;
  color: rgb(226 232 240/var(--tw-text-opacity));
}

::v-deep(.article-content h5) {
  font-size: 16px;
  margin-top: 30px;
  margin-bottom: 14px;
  font-weight: 600;
}

::v-deep(.dark .article-content h5) {
  --tw-text-opacity: 1;
  color: rgb(226 232 240/var(--tw-text-opacity));
}

::v-deep(.article-content h6) {
  font-size: 16px;
  margin-top: 30px;
  margin-bottom: 14px;
  font-weight: 600;
}

::v-deep(.dark .article-content h6) {
  --tw-text-opacity: 1;
  color: rgb(226 232 240/var(--tw-text-opacity));
}

/* p 段落样式 */
::v-deep(.article-content p) {
  letter-spacing: .3px;
  margin: 0 0 20px;
  line-height: 30px;
  color: #4c4e4d;
  font-weight: 400;
  word-break: normal;
  word-wrap: break-word;
  font-family: -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Microsoft Yahei, Arial, sans-serif;
}

::v-deep(.dark .article-content p) {
  color: #9e9e9e;
}

/* blockquote 引用样式 */
::v-deep(.article-content blockquote) {
  border-left: 2.3px solid rgb(52, 152, 219);
  quotes: none;
  background: rgb(236, 240, 241);
  color: #777;
  font-size: 16px;
  margin-bottom: 20px;
  padding: 24px;
}

::v-deep(.dark .article-content blockquote) {
  quotes: none;
  --tw-bg-opacity: 1;
  background-color: rgb(31 41 55 / var(--tw-bg-opacity));
  border-left: 2.3px solid #555;
  color: #666;
  font-size: 16px;
  margin-bottom: 20px;
  padding: 0.25rem 0 0.25rem 1rem;
}

/* 设置 blockquote 中最后一个 p 标签的 margin-bottom 为 0 */
::v-deep(.article-content blockquote p:last-child) {
  margin-bottom: 0;
}

/* 斜体样式 */
::v-deep(.article-content em) {
  color: #c849ff;
}

/* 超链接样式 */
::v-deep(.article-content a) {
  color: #167bc2;
}

::v-deep(.article-content a:hover) {
  text-decoration: underline;
}

/* ul 样式 */
::v-deep(.article-content ul) {
  padding-left: 2rem;
}

::v-deep(.dark .article-content ul) {
  padding-left: 2rem;
  color: #9e9e9e;
}

::v-deep(.article-content > ul) {
  margin-bottom: 20px;
}

::v-deep(.article-content ul li) {
  list-style-type: disc;
  padding-top: 5px;
  padding-bottom: 5px;
  font-size: 16px;
}

::v-deep(.article-content ul li p) {
  margin-bottom: 0 !important;
}

::v-deep(.article-content ul ul li) {
  list-style-type: square;
}

/* ol 样式 */
::v-deep(.article-content ol) {
  list-style-type: decimal;
  padding-left: 2rem;
}

::v-deep(.dark .article-content ol) {
  color: #9e9e9e;
}

/* 图片样式 */
::v-deep(.article-content img) {
  max-width: 100%;
  overflow: hidden;
  display: block;
  margin: 0 auto;
  border-radius: 8px;
}

::v-deep(.article-content img:hover,
img:focus) {
  box-shadow: 2px 2px 10px 0 rgba(0, 0, 0, .15);
}

/* 图片描述文字 */
::v-deep(.image-caption) {
  min-width: 20%;
  max-width: 80%;
  min-height: 43px;
  display: block;
  padding: 10px;
  margin: 0 auto;
  font-size: 13px;
  color: #999;
  text-align: center;
}

/* code 样式 */
::v-deep(.article-content code:not(pre code)) {
  padding: 2px 4px;
  margin: 0 2px;
  font-size: 95% !important;
  border-radius: 4px;
  color: rgb(41, 128, 185);
  background-color: rgba(27, 31, 35, 0.05);
  font-family: Operator Mono, Consolas, Monaco, Menlo, monospace;
}

::v-deep(.dark .article-content code:not(pre code)) {
  padding: 2px 4px;
  margin: 0 2px;
  font-size: .85em;
  border-radius: 5px;
  color: #abb2bf;
  background: #333;
  font-family: Operator Mono, Consolas, Monaco, Menlo, monospace;
}

::v-deep(code) {
  font-size: 98%;
}

/* pre 样式 */
::v-deep(pre) {
  margin-bottom: 20px;
  padding-top: 30px;
  background: #21252b;
  border-radius: 6px;
  position: relative;
}

::v-deep(pre code.hljs) {
  padding: 0.7rem 1rem;
  border-bottom-left-radius: 6px;
  border-bottom-right-radius: 6px;
}

::v-deep(pre:before) {
  background: #fc625d;
  border-radius: 50%;
  box-shadow: 20px 0 #fdbc40, 40px 0 #35cd4b;
  content: ' ';
  height: 10px;
  margin-top: -19px;
  margin-left: 10px;
  position: absolute;
  width: 10px;
}

/* 表格样式 */
::v-deep(table) {
  margin-bottom: 20px;
  width: 100%;
}

::v-deep(table tr) {
  background-color: #fff;
  border-top: 1px solid #c6cbd1;
}

::v-deep(table th) {
  padding: 6px 13px;
  border: 1px solid #dfe2e5;
}

::v-deep(table td) {
  padding: 6px 13px;
  border: 1px solid #dfe2e5;
}

::v-deep(table tr:nth-child(2n)) {
  background-color: #f6f8fa;
}

::v-deep(.dark table tr) {
  background-color: rgb(31 41 55 / 1);
}

::v-deep(.dark table) {
  color: #9e9e9e;
}

::v-deep(.dark table th) {
  border: 1px solid #394048;
}

::v-deep(.dark table td) {
  border: 1px solid #394048;
}

::v-deep(.dark table tr:nth-child(2n)) {
  background-color: rgb(21 41 55 / 1);
}

/* hr 横线 */
::v-deep(hr) {
  margin-bottom: 20px;
}

::v-deep(.dark hr) {
  --tw-border-opacity: 1;
  border-color: rgb(55 65 81 / var(--tw-border-opacity));
}

::v-deep(.copy-code-btn) {
  border-width: 0;
  cursor: pointer;
  position: absolute;
  top: 0.5em;
  right: 0.5em;
  z-index: 5;
  width: 2.5rem;
  height: 2.5rem;
  padding: 0;
  border-radius: 0.5rem;
  opacity: 0;
  transition: opacity .4s;
  opacity: 1
}

::v-deep(.copy-code-btn:hover) {
  background: #2f3542;
}

::v-deep(.copy-icon) {
  --copy-icon: url("data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' height='20' width='20' stroke='rgba(128,128,128,1)' stroke-width='2'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2'/%3E%3C/svg%3E");
  background: currentcolor;
  -webkit-mask-image: var(--copy-icon);
  mask-image: var(--copy-icon);
  -webkit-mask-position: 50%;
  mask-position: 50%;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-size: 1em;
  mask-size: 1em;
  width: 1.25rem;
  height: 1.25rem;
  padding: 0.625rem;
  color: #9e9e9e;
  font-size: 1.25rem;
}

::v-deep(.copied) {
  display: flex;
  background: #2f3542;
}

::v-deep(.copied:after) {
  content: "已复制";
  position: absolute;
  top: 0;
  right: calc(100% + .25rem);
  display: block;
  height: 2.5rem;
  padding: .625rem;
  border-radius: .5rem;
  background: #2f3542;
  color: #9e9e9e;
  font-weight: 500;
  line-height: 1.25rem;
  white-space: nowrap;
  font-size: 14px;
  font-family: -apple-system, BlinkMacSystemFont, PingFang SC, Hiragino Sans GB, Microsoft Yahei, Arial, sans-serif;
}

::v-deep(.copied .copy-icon) {
  --copied-icon: url("data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' height='20' width='20' stroke='rgba(128,128,128,1)' stroke-width='2'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2m-6 9 2 2 4-4'/%3E%3C/svg%3E");
  -webkit-mask-image: var(--copied-icon);
  mask-image: var(--copied-icon);
}
</style>
