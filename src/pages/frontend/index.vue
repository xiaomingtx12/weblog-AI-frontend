<template>
  <div class="flex flex-col min-h-screen">
  <Header></Header>

  <!-- 主内容区域 -->
  <main class="container flex-1 max-w-screen-xl mx-auto p-4">
    <!-- grid 表格布局，分为 4 列 -->
    <div class="grid grid-cols-4 gap-7">
      <!-- 左边栏，占用 3 列 -->
      <div class="col-span-4 md:col-span-3 mb-3">
        <!-- todo 文章标签页切换 ，推荐文章，最新文章功能后续完成-->
<!--        <div class="mb-4 border-b border-gray-200 dark:border-gray-700">-->
<!--          <ul class="flex flex-wrap -mb-px text-sm font-medium text-center" role="tablist">-->
<!--            <li class="mr-2" role="presentation">-->
<!--              <button @click="activeTab = 'recommend'" :class="[activeTab === 'recommend' ? 'text-blue-600 border-blue-600 dark:text-blue-500 dark:border-blue-500' : 'text-gray-500 border-transparent hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300']" class="inline-block p-4 border-b-2 rounded-t-lg" type="button" role="tab">推荐</button>-->
<!--            </li>-->
<!--            <li class="mr-2" role="presentation">-->
<!--              <button @click="activeTab = 'latest'" :class="[activeTab === 'latest' ? 'text-blue-600 border-blue-600 dark:text-blue-500 dark:border-blue-500' : 'text-gray-500 border-transparent hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300']" class="inline-block p-4 border-b-2 rounded-t-lg" type="button" role="tab">最新</button>-->
<!--            </li>-->
<!--          </ul>-->
<!--        </div>-->

        <!-- 文章列表 -->
        <div class="space-y-4">
          <div
              v-if="articles && articles.length > 0"
              v-for="(article, index) in articles" :key="index"
               class="p-4 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow dark:bg-gray-800 dark:border-gray-700 animate__animated animate__fadeInUp"
              @click="goArticleDetailPage(article.id)"
          >
            <div class="flex flex-col md:flex-row">
              <!-- 文章内容部分 -->
              <div class="flex-1">
                <h2 class="mb-2 text-xl font-bold tracking-tight text-gray-900 dark:text-white">
                  <a @click.stop="goArticleDetailPage(article.id)" class="cursor-pointer hover:text-blue-600 dark:hover:text-blue-400">
                    {{ article.title }}
                  </a>
                </h2>
                <p class="mb-3 text-sm text-gray-600 dark:text-gray-400">{{ article.summary }}</p>

                <!-- 文章元信息 -->
                <div class="flex items-center text-xs text-gray-500 dark:text-gray-400">
                  <!-- 作者信息 -->
                  <div class="flex items-center mr-4">
                    <img class="w-5 h-5 rounded-full mr-1" :src="article.avatar || blogSettingsStore.blogSettings.avatar" alt="作者头像">
                    <span>{{ article.authorName || '匿名用户' }}</span>
                  </div>

                  <!-- 分类 -->
                  <div class="flex items-center mr-4" v-if="article.category">
                    <svg class="w-3 h-3 mr-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                      <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 5v11a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H1Zm0 0V2a1 1 0 0 1 1-1h5.443a1 1 0 0 1 .8.4l2.7 3.6H1Z"/>
                    </svg>
                    <a @click.stop="goCategoryArticleListPage(article.category.id, article.category.name)" class="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">
                      {{ article.category.name }}
                    </a>
                  </div>

                  <!-- 发布时间 -->
                  <div class="flex items-center mr-4">
                    <svg class="w-3 h-3 mr-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                      <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 1v3m5-3v3m5-3v3M1 7h18M5 11h10M2 3h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/>
                    </svg>
                    {{ formatDate(article.createDate) }}
                  </div>

<!--                  &lt;!&ndash; 点赞数 &ndash;&gt;-->
<!--                  <div class="flex items-center mr-4">-->
<!--                    <svg class="w-3 h-3 mr-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">-->
<!--                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />-->
<!--                    </svg>-->
<!--                    {{ article.thumbTotal || 0 }}-->
<!--                  </div>-->

                  <!-- 浏览量 -->
                  <div class="flex items-center">
                    <svg class="w-3 h-3 mr-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    {{ article.readTotal || 0 }}
                  </div>
                </div>

                <!-- 标签 -->
                <div class="mt-3 flex flex-wrap">
                  <span v-for="(tag, tagIndex) in article.tags" :key="tagIndex"
                        @click.stop="goTagArticleListPage(tag.id, tag.name)"
                        class="cursor-pointer bg-gray-100 text-gray-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600">
                    {{ tag.name }}
                  </span>
                </div>
              </div>

              <!-- 文章封面图 -->
              <div class="md:ml-4 mt-3 md:mt-0" v-if="article.cover">
                <img @click="goArticleDetailPage(article.id)" class="h-24 w-36 object-cover rounded cursor-pointer" :src="article.cover" alt="文章封面">
              </div>
              <!-- 是否置顶 -->
              <div v-if="article.isTop" class="absolute inline-flex items-center justify-center w-14 h-7 text-xs font-bold text-white bg-red-500 border-2 border-white rounded-full -top-2 -end-2 dark:border-gray-900">
                置顶
              </div>

            </div>
          </div>
        </div>

        <!-- 分页 -->
        <nav aria-label="Page navigation example" class="mt-10 flex justify-center">
          <ul class="flex items-center -space-x-px h-10 text-base">
            <!-- 上一页 -->
            <li>
              <a @click="getArticles(current - 1)"
                 class="flex items-center justify-center px-4 h-10 ml-0 leading-tight text-gray-500 bg-white border border-gray-300 rounded-l-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
                 :class="[current > 1 ? 'cursor-pointer' : 'cursor-not-allowed']">
                <span class="sr-only">上一页</span>
                <svg class="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 1 1 5l4 4"/>
                </svg>
              </a>
            </li>

            <!-- 页码 -->
            <li v-for="(pageNo, index) in pages" :key="index">
              <a @click="getArticles(pageNo)"
                 class="flex items-center justify-center px-4 h-10 leading-tight border cursor-pointer dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
                 :class="[pageNo == current ? 'text-blue-600 bg-blue-50 hover:bg-blue-100 hover:text-blue-700' : 'text-gray-500 bg-white hover:bg-gray-100 hover:text-gray-700']">
                {{ index + 1 }}
              </a>
            </li>
            
            <!-- 下一页 -->
            <li>
              <a @click="getArticles(current + 1)"
                 class="flex items-center justify-center px-4 h-10 leading-tight text-gray-500 bg-white border border-gray-300 rounded-r-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
                 :class="[current < pages ? 'cursor-pointer' : 'cursor-not-allowed']">
                <span class="sr-only">下一页</span>
                <svg class="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 9 4-4-4-4"/>
                </svg>
              </a>
            </li>
          </ul>
        </nav>
      </div>
      
      <!-- 右边侧边栏，占用一列 -->
      <aside class="col-span-4 md:col-span-1">
        <div class="sticky top-[5.5rem]">
          <!-- 欢迎卡片 -->
          <div class="p-4 mb-4 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
            <div class="flex items-center mb-3">
              <div class="mr-3">
<!--                <img class="w-10 h-10 rounded-full" src="https://flowbite.com/docs/images/people/profile-picture-5.jpg" alt="用户头像">-->
              </div>
              <div>
                <p class="text-lg font-semibold text-gray-900 dark:text-white">
                  {{ userStore.userInfo.role === 'ROLE_AUTHOR' || 'ROLE_ADMIN' ? '创作灵感正在等待你的发掘！' : '欢迎加入我们的创作社区！' }}
                </p>
                <p class="text-sm text-gray-500 dark:text-gray-400">
                  {{ userStore.userInfo.role === 'ROLE_AUTHOR' || 'ROLE_ADMIN' ? '开启写作之旅，分享你的知识与见解！' : '快申请成为作者，来共建社区吧！' }}
                </p>
              </div>
            </div>
            <button type="button" @click="openArticlePublishDialog" class="w-full text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">
              写文章
            </button>
          </div>

          <!-- 博主信息已弃用 ,增加到个人中心-->
<!--          <UserInfoCard></UserInfoCard>-->
          <!-- 作者榜单 -->
<!--          <AuthorRankList-->
<!--              title="作者榜"-->
<!--              :authors="topAuthors"-->
<!--              :default-avatar="blogSettingsStore.blogSettings.avatar"-->
<!--              :show-follow-button="false"-->
<!--              @follow="followAuthor"-->
<!--              @user-click="goUserCenter"-->
<!--          />-->

          <!-- 文章榜单 -->
<!--          <ArticleRankList-->
<!--              class="mt-4"-->
<!--              title="文章榜"-->
<!--              :articles="hotArticles"-->
<!--              @article-click="handleArticleClick"-->
<!--          />-->
          <!-- AI助手组件 -->
          <AIHelper
              ref="aiHelperRef"
              @send-message="handleAIMessage"
          />

          
          <!-- 分类 ，不好看-->
          <CategoryListCard></CategoryListCard>
          
          <!-- 标签 -->
          <TagListCard></TagListCard>
        </div>
      </aside>
    </div>
  </main>
  
  <Footer></Footer>
  </div>
  <!-- AI助手对话框 -->
  <div id="ai-chat-modal" tabindex="-1" aria-hidden="true"
       class="fixed top-0 left-0 right-0 z-50 hidden w-full p-4 overflow-x-hidden overflow-y-auto md:inset-0 h-[calc(100%-1rem)] max-h-full">
    <div class="relative w-full max-w-2xl max-h-full">
      <!-- Modal content -->
      <div class="relative bg-white rounded-lg shadow dark:bg-gray-800">
        <!-- Modal header -->
        <div class="flex items-center justify-between p-4 md:p-5 border-b rounded-t dark:border-gray-700">
          <h3 class="text-xl font-semibold text-gray-900 dark:text-white flex items-center">
            <svg class="w-6 h-6 mr-2 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                 stroke-width="1.5" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round"
                    d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z"/>
            </svg>
            AI智能助手
          </h3>
          <button type="button" @click="closeAiChatModal"
                  class="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-700 dark:hover:text-white">
            <svg class="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
              <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"/>
            </svg>
            <span class="sr-only">关闭对话框</span>
          </button>
        </div>
        <!-- Modal body -->
        <div class="p-4 md:p-5 space-y-4">
          <!-- 聊天记录区域 -->
          <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 h-80 overflow-y-auto">
            <div v-for="(message, index) in chatMessages" :key="index" class="mb-4">
              <!-- AI消息 -->
              <div v-if="message.role === 'assistant'" class="flex items-start">
                <div class="flex-shrink-0 mr-3">
                  <div class="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white">
                    <svg class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                         stroke-width="1.5" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round"
                            d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"/>
                    </svg>
                  </div>
                </div>
                <div class="bg-white dark:bg-gray-800 rounded-lg p-3 max-w-[80%] shadow-sm">
                  <p class="text-gray-800 dark:text-gray-200 whitespace-pre-wrap">{{ message.content }}</p>
                </div>
              </div>
              <!-- 用户消息 -->
              <div v-else class="flex items-start justify-end">
                <div class="bg-blue-500 rounded-lg p-3 max-w-[80%] shadow-sm">
                  <p class="text-white whitespace-pre-wrap">{{ message.content }}</p>
                </div>
                <div class="flex-shrink-0 ml-3">
                  <div
                      class="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-600 flex items-center justify-center text-gray-700 dark:text-gray-300">
                    <svg class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                         stroke-width="1.5" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round"
                            d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            <!-- 加载中动画 -->
            <div v-if="isLoading" class="flex items-start">
              <div class="flex-shrink-0 mr-3">
                <div class="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white">
                  <svg class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                       stroke-width="1.5" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round"
                          d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"/>
                  </svg>
                </div>
              </div>
              <div class="bg-white dark:bg-gray-800 rounded-lg p-3 shadow-sm">
                <div class="flex space-x-1">
                  <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
                  <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.4s"></div>
                </div>
              </div>
            </div>
          </div>

          <!-- 输入区域 -->
          <div class="flex items-center space-x-2">
            <input type="text" v-model="userInput" @keyup.enter="sendMessage"
                   class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                   placeholder="请输入您的问题..." :disabled="isLoading">
            <button @click="sendMessage" :disabled="isLoading || !userInput.trim()"
                    class="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm p-2.5 text-center inline-flex items-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 disabled:opacity-50 disabled:cursor-not-allowed">
              <svg class="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none"
                   viewBox="0 0 14 10">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M1 5h12m0 0L9 1m4 4L9 9"/>
              </svg>
              <span class="sr-only">发送消息</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
  <!-- 写文章对话框 -->
  <ArticlePublishDialog
      v-model:visible="isArticlePublishEditorShow"
      :categories="categories"
      :tags="tags"
      @publish="publishArticleSubmit"
      @cancel="handlePublishCancel"
      ref="articlePublishDialogRef"
  />
  <!-- 申请成为作者组件 -->
  <ApplyAuthor />

</template>


<script setup>
import Header from '@/layouts/frontend/components/Header.vue'
import {initTooltips, Modal} from 'flowbite'
import {onMounted, ref, nextTick,watch} from 'vue'
import Footer from '@/layouts/frontend/components/Footer.vue'
import {getArticlePageList} from '@/api/frontend/article'
import UserInfoCard from '@/layouts/frontend/components/UserInfoCard.vue'
import CategoryListCard from '@/layouts/frontend/components/CategoryListCard.vue'
import TagListCard from '@/layouts/frontend/components/TagListCard.vue'
import {useRouter} from 'vue-router'
import {ElMessage} from 'element-plus'
import { useBlogSettingsStore } from '@/stores/blogsettings'
import AIHelper from "@/components/AIHelper.vue";
import AuthorRankList from '@/components/AuthorRankList.vue'
import ArticleRankList from '@/components/ArticleRankList.vue'
// 引入写文章对话框组件
import ArticlePublishDialog from '@/components/ArticlePublishDialog.vue'
import { getCategorySelectList } from '@/api/admin/category'
import { searchTags, getTagSelectList} from '@/api/admin/tag'
import { publishArticle } from '@/api/admin/article'
// 引入申请成为作者组件
import ApplyAuthor from '@/components/ApplyAuthor.vue'
import {formatDate,showMessage} from "@/composables/utils.js";
import {useUserStore} from "@/stores/user.js";
import {listArticleRank, listAuthorRank} from "@/api/frontend/rank.js";
import { usePersistedPagination } from '@/composables/usePersistedPagination'

const userStore = useUserStore()
// 博客设置
const blogSettingsStore = useBlogSettingsStore()

// 引入路由
const router = useRouter()
// 文章集合
const articles = ref([])
// 当前页码
// const current = ref(1)
// // 每页显示的文章数
// const size = ref(10)
// 总文章数
const total = ref(0)
// 总共多少页
const pages = ref(0)
// 活动标签页
// const activeTab = ref('recommend')
const { current, size, tab } = usePersistedPagination({
  defaultPage: 1,
  defaultSize: 10,
  defaultTab: 'recommend', // 需要记忆的标签页
})
const activeTab = tab
// 热门文章,假数据
const hotArticles = ref([])
// 热门作者
const topAuthors = ref([]);
// 获取指定页的文章数据
function getArticles(currentNo) {
  // 上下页是否能点击判断，当要跳转上一页且页码小于 1 时，则不允许跳转；当要跳转下一页且页码大于总页数时，则不允许跳转
  if (currentNo < 1 || (pages.value > 0 && currentNo > pages.value)) return
  
  // 调用分页接口渲染数据
  getArticlePageList({
    current: currentNo, 
    size: size.value,
    // tab: activeTab.value  todo 后续实现
  }).then((res) => {
    if (res.success) {
      articles.value = res.data
      current.value = res.current
      // size.value = res.size
      total.value = res.total
      pages.value = res.pages
    }
  })
}

// 监听标签页变化
watch(activeTab, (newVal) => {
  getArticles(1)
})

// 初始化获取文章
// getArticles(current.value)

//todo 跳转作者详情
const goUserCenter = (userId) => {
  router.push(`/user/${userId}`)
}

// 跳转文章详情页
const goArticleDetailPage = (articleId) => {
  router.push('/article/' + articleId)
}
const handleArticleClick = (article) => {
  // 这里 article 参数已经是组件传递过来的完整文章对象
  goArticleDetailPage(article.articleId)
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

// AI助手相关功能
let aiChatModal = null;
const userInput = ref('');
const isLoading = ref(false);
const chatMessages = ref([
  {
    role: 'assistant',
    content: '你好！我是AI助手，有什么可以帮助你的吗？'
  }
]);

// 打开AI对话框
const openAiChatModal = () => {
  if (!aiChatModal) {
    const modalElement = document.getElementById('ai-chat-modal');
    aiChatModal = new Modal(modalElement, {
      placement: 'center',
      backdrop: 'dynamic',
      closable: true,
    });
  }
  aiChatModal.show();
};

// 关闭AI对话框
const closeAiChatModal = () => {
  if (aiChatModal) {
    aiChatModal.hide();
  }
};


// 发送消息
const sendMessage = async () => {
  if (!userInput.value.trim() || isLoading.value) return;

  // 添加用户消息
  const userMessage = userInput.value;
  chatMessages.value.push({
    role: 'user',
    content: userMessage
  });

  // 清空输入框
  userInput.value = '';

  // 显示加载状态
  isLoading.value = true;

  // 滚动到底部
  await nextTick();
  const chatContainer = document.querySelector('.overflow-y-auto');
  if (chatContainer) {
    chatContainer.scrollTop = chatContainer.scrollHeight;
  }

  // 模拟AI响应延迟
  setTimeout(() => {
    // 根据用户问题生成模拟回答
    let aiResponse = '';

    if (userMessage.includes('发布文章')) {
      aiResponse = '要发布文章，请先登录您的账号，然后点击右上角的用户头像，选择"进入后台"，在后台管理界面点击"写文章"按钮，填写文章内容后点击发布即可。';
    } else if (userMessage.includes('修改个人信息')) {
      aiResponse = '修改个人信息可以通过点击右上角的用户头像，选择"个人中心"，在个人中心页面点击"编辑个人信息"按钮进行修改。';
    } else if (userMessage.includes('Markdown')) {
      aiResponse = 'Markdown是一种轻量级标记语言，本博客支持Markdown语法编写文章。\n\n基本语法包括：\n# 一级标题\n## 二级标题\n**粗体**\n*斜体*\n- 无序列表\n1. 有序列表\n[链接](URL)\n![图片](图片URL)';
    } else if (userMessage.includes('功能')) {
      aiResponse = '本博客系统具有以下功能：\n1. 文章发布与管理\n2. 分类与标签管理\n3. 评论系统\n4. 用户管理\n5. 数据统计\n6. 主题切换\n7. 全文搜索\n8. AI助手对话';
    } else {
      aiResponse = '感谢您的提问！这是一个模拟的AI助手回复。在实际开发中，您可以将这里替换为真实的AI接口调用，获取更准确的回答。';
    }

    // 添加AI回复
    chatMessages.value.push({
      role: 'assistant',
      content: aiResponse
    });

    // 关闭加载状态
    isLoading.value = false;

    // 滚动到底部
    nextTick(() => {
      const chatContainer = document.querySelector('.overflow-y-auto');
      if (chatContainer) {
        chatContainer.scrollTop = chatContainer.scrollHeight;
      }
    });
  }, 1000);
};
// 添加获取热门文章的方法
const getHotArticles = () => {
  listArticleRank({ limit: 5 }).then(res => {
    if (res.success) {
      hotArticles.value = res.data
    }
  }).catch(error => {
    console.error('获取热门文章失败:', error)
  })
}
// 添加获取推荐作者的方法
const getTopAuthors = () => {
  listAuthorRank({ limit: 5 }).then(res => {
    if (res.success) {
      topAuthors.value = res.data
    }
  }).catch(error => {
    console.error('获取推荐作者失败:', ereror)
  })
}
// 关注作者
const followAuthor = (authorId) => {
  // 模拟API调用
  ElMessage.success(`关注作者${authorId}成功！`);
};

// AI助手引用
const aiHelperRef = ref(null)

// 处理AI消息
const handleAIMessage = (message) => {
  console.log('用户发送消息:', message)
  // 这里可以调用实际的AI API
}

// 新增的发布文章对话框
// 文章分类和标签数据
const categories = ref([])
const tags = ref([])

// 控制写文章对话框显示
const isArticlePublishEditorShow = ref(false)
// 对话框组件引用
const articlePublishDialogRef = ref(null)

// 获取分类和标签数据的方法
const getCategoryData = async () => {
  try {
    // 这里需要调用您的分类API
    const res = await getCategorySelectList()
    if (res.success) {
      categories.value = res.data
    }
  } catch (error) {
    console.error('获取分类失败:', error)
  }
}
// 获取标签数据的方法
const getTagData = async (query = '') => {
  try {
    // 调用标签API
    const res = await getTagSelectList(query)
    if (res.success) {
      tags.value = res.data
    }
  } catch (error) {
    console.error('获取标签失败:', error)
  }
}

// 远程搜索标签方法
const tagSelectLoading = ref(false)

const remoteMethod = async (query) => {
  if (query) {
    tagSelectLoading.value = true
    try {
      await getTagData(query)
    } finally {
      tagSelectLoading.value = false
    }
  } else {
    await getTagData()
  }
}

// 发布文章方法
const publishArticleSubmit = async (formData) => {
  try {
    // 这里需要调用您的发布文章API
    const res = await publishArticle(formData)
    if (res.success) {
      ElMessage.success('发布成功')
      isArticlePublishEditorShow.value = false
      // 刷新文章列表
      getArticles(1)
    } else {
      ElMessage.error(res.message || '发布失败')
    }
  } catch (error) {
    console.error('发布文章失败:', error)
    ElMessage.error('发布失败，请稍后重试')
  }
}

// 取消发布
const handlePublishCancel = () => {
  // 重置表单
  articlePublishDialogRef.value.resetForm()
}

// 打开写文章对话框
const openArticlePublishDialog = () => {
  // todo 有bug，必须退出登录之后才能或者权限
  const userRole = userStore.userInfo.role || null
  //判断用户是否登录
  if (!userStore.userInfo.userId) {
    showMessage('请先登录！', 'warning')
    return
  }
  //判断用户角色 - 修改为允许管理员或作者
  if (userRole !== 'ROLE_ADMIN' && userRole !== 'ROLE_AUTHOR') {
    showMessage('只有管理员或作者才能发布文章噢', 'warning')
    return
  }
  // 确保已获取分类数据
  getCategoryData()
  // 确保已获取标签数据
  getTagData()
  // 显示对话框
  isArticlePublishEditorShow.value = true
}

// initialize components based on data attribute selectors
onMounted(() => {
  // getHotArticles()
  // getTopAuthors()
  initTooltips()
  getArticles(current.value) // 根据已恢复的 current 加载数据
})
</script>

<style scoped>
/* 聊天气泡样式 */
.whitespace-pre-wrap {
  white-space: pre-wrap;
}

/* 动画效果 */
@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-5px);
  }
}

.animate-bounce {
  animation: bounce 1s infinite;
}
</style>
