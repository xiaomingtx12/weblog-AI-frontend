<template>
  <Header></Header>

  <!-- 主内容区域 -->
  <main class="container max-w-screen-xl mx-auto p-4 px-6">
    <!-- grid 表格布局，分为 4 列 -->
    <div class="grid grid-cols-4 gap-7">
      <!-- 左边栏，占用 3 列 -->
      <div class="col-span-4 md:col-span-3 mb-3">
        <!-- 用户信息卡片 -->
        <div class="p-5 mb-4 border border-gray-200 rounded-lg bg-white dark:bg-gray-800 dark:border-gray-700">
          <div class="flex flex-col md:flex-row items-center">
            <!-- 用户头像 -->
            <div class="mb-4 md:mb-0 md:mr-6 relative group">
              <img class="w-24 h-24 rounded-full" :src="userInfo.avatar || blogSettingsStore.blogSettings.avatar"
                   alt="用户头像"/>
              <div
                  class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer"
                  @click="handleAvatarClick">
                <svg class="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                     xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
              </div>
            </div>
            <!-- 用户信息 -->
            <div class="flex-1">
              <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">{{ userInfo.username }}</h2>
              <p class="text-gray-600 dark:text-gray-400 mb-3">{{
                  userInfo.introduction || '这个人很懒，什么都没有留下...'
                }}</p>
              <div class="flex items-center text-sm text-gray-500 dark:text-gray-400">
                <span class="mr-4">
                  <svg class="inline w-3 h-3 mr-1 text-gray-400 dark:text-white" aria-hidden="true"
                       xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M5 1v3m5-3v3m5-3v3M1 7h18M5 11h10M2 3h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/>
                  </svg>
                  加入于 {{ userInfo.joinDate || '2022-10-07' }}
                </span>
                <!-- 关注数和粉丝数统计 -->
                <span class="mr-4 cursor-pointer" @click="activeTab = 'follow'">
                  <svg class="inline w-3 h-3 mr-1 text-gray-400 dark:text-white" aria-hidden="true"
                       xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M10 19a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0 0a8.949 8.949 0 0 0 4.951-1.488A3.987 3.987 0 0 0 11 14H9a3.987 3.987 0 0 0-3.951 3.512A8.948 8.948 0 0 0 10 19Zm3-11a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/>
                  </svg>
                  关注 {{ userInfo.followCount || 0 }}
                </span>
                <span class="cursor-pointer" @click="activeTab = 'star'">
                  <svg class="inline w-3 h-3 mr-1 text-gray-400 dark:text-white" aria-hidden="true"
                       xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M4.333 6.764a3 3 0 1 1 3.141-5.023M2.5 16H1v-2a4 4 0 0 1 4-4m7.379-8.121a3 3 0 1 1 2.976 5M15 10a4 4 0 0 1 4 4v2h-1.761M13 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm-4 6h2a4 4 0 0 1 4 4v2H5v-2a4 4 0 0 1 4-4Z"/>
                  </svg>
                  粉丝 {{ userInfo.followerCount || 0 }}
                </span>
              </div>
            </div>
            <!-- 编辑按钮 -->
            <div class="mt-4 md:mt-0">
              <button @click="openEditProfileDialog"
                      class="inline-flex items-center px-4 py-2 text-sm font-medium text-center text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-500 dark:hover:bg-blue-600 dark:focus:ring-blue-800">
                <svg class="w-4 h-4 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                     stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/>
                </svg>
                编辑资料
              </button>
            </div>
          </div>
        </div>
        <!-- 用户数据统计 -->
        <div class="p-5 mb-4 border border-gray-200 rounded-lg bg-white dark:bg-gray-800 dark:border-gray-700">
          <h3 class="mb-3 text-base font-semibold text-gray-900 dark:text-white">个人成就</h3>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            <!-- 已发布文章 -->
            <div class="flex items-center">
              <div class="mr-3 p-2 rounded-lg bg-orange-100">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 text-orange-500" fill="none" viewBox="0 0 24 24"
                     stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"/>
                </svg>
              </div>
              <div>
                <div class="text-lg font-bold text-gray-900 dark:text-white">{{ userInfo.articleCount || 0 }} 篇</div>
                <div class="text-sm text-gray-500 dark:text-gray-400">已发布文章</div>
              </div>
            </div>

            <!-- 文章被点赞 -->
            <div class="flex items-center">
              <div class="mr-3 p-2 rounded-lg bg-red-100">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 text-red-500" fill="none" viewBox="0 0 24 24"
                     stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"/>
                </svg>
              </div>
              <div>
                <div class="text-lg font-bold text-gray-900 dark:text-white">{{ userInfo.likeCount || 0 }} 次</div>
                <div class="text-sm text-gray-500 dark:text-gray-400">文章被点赞</div>
              </div>
            </div>

            <!-- 文章被阅读 -->
            <div class="flex items-center">
              <div class="mr-3 p-2 rounded-lg bg-blue-100">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 text-blue-500" fill="none" viewBox="0 0 24 24"
                     stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                </svg>
              </div>
              <div>
                <div class="text-lg font-bold text-gray-900 dark:text-white">{{ userInfo.viewCount || 0 }} 次</div>
                <div class="text-sm text-gray-500 dark:text-gray-400">文章被阅读</div>
              </div>
            </div>

            <!-- 文章被收藏 -->
            <div class="flex items-center">
              <div class="mr-3 p-2 rounded-lg bg-yellow-100">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 text-yellow-500" fill="none" viewBox="0 0 24 24"
                     stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/>
                </svg>
              </div>
              <div>
                <div class="text-lg font-bold text-gray-900 dark:text-white">{{ userInfo.collectCount || 0 }} 篇</div>
                <div class="text-sm text-gray-500 dark:text-gray-400">文章被收藏</div>
              </div>
            </div>
          </div>
        </div>
        <!-- 标签页导航 -->
        <div class="mb-4 border-b border-gray-200 dark:border-gray-700">
          <ul class="flex flex-wrap -mb-px text-sm font-medium text-center" id="userTabNav" role="tablist">
            <li class="mr-2" role="presentation">
              <button @click="activeTab = 'activity'"
                      :class="[activeTab === 'activity' ? 'text-blue-600 border-blue-600 dark:text-blue-500 dark:border-blue-500' : 'text-gray-500 border-transparent hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300']"
                      class="inline-block p-4 border-b-2 rounded-t-lg" id="activity-tab" type="button" role="tab"
                      aria-controls="activity" aria-selected="true">赞过
              </button>
            </li>
            <li class="mr-2" role="presentation">
              <button @click="activeTab = 'article'"
                      :class="[activeTab === 'article' ? 'text-blue-600 border-blue-600 dark:text-blue-500 dark:border-blue-500' : 'text-gray-500 border-transparent hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300']"
                      class="inline-block p-4 border-b-2 rounded-t-lg" id="article-tab" type="button" role="tab"
                      aria-controls="article" aria-selected="false">发表的文章
              </button>
            </li>
            <li class="mr-2" role="presentation">
              <!--              <button @click="activeTab = 'column'" :class="[activeTab === 'column' ? 'text-blue-600 border-blue-600 dark:text-blue-500 dark:border-blue-500' : 'text-gray-500 border-transparent hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300']" class="inline-block p-4 border-b-2 rounded-t-lg" id="column-tab" type="button" role="tab" aria-controls="column" aria-selected="false">组建的知识库</button>-->
            </li>
            <li class="mr-2" role="presentation">
              <button @click="activeTab = 'collection'"
                      :class="[activeTab === 'collection' ? 'text-blue-600 border-blue-600 dark:text-blue-500 dark:border-blue-500' : 'text-gray-500 border-transparent hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300']"
                      class="inline-block p-4 border-b-2 rounded-t-lg" id="collection-tab" type="button" role="tab"
                      aria-controls="collection" aria-selected="false">收藏集
              </button>
            </li>
            <li class="mr-2" role="presentation">
              <button @click="activeTab = 'follow'"
                      :class="[activeTab === 'follow' ? 'text-blue-600 border-blue-600 dark:text-blue-500 dark:border-blue-500' : 'text-gray-500 border-transparent hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300']"
                      class="inline-block p-4 border-b-2 rounded-t-lg" id="follow-tab" type="button" role="tab"
                      aria-controls="follow" aria-selected="false">关注列表
              </button>
            </li>
            <li role="presentation">
              <button @click="activeTab = 'star'"
                      :class="[activeTab === 'star' ? 'text-blue-600 border-blue-600 dark:text-blue-500 dark:border-blue-500' : 'text-gray-500 border-transparent hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300']"
                      class="inline-block p-4 border-b-2 rounded-t-lg" id="follow-tab" type="button" role="tab"
                      aria-controls="follow" aria-selected="false">粉丝列表
              </button>
            </li>
          </ul>
        </div>

        <!-- 标签页内容 -->
        <div id="userTabContent">
          <!-- 动态内容 -->
          <div v-if="activeTab === 'activity'"
               class="p-4 rounded-lg bg-white border border-gray-200 dark:bg-gray-800 dark:border-gray-700"
               id="activity" role="tabpanel" aria-labelledby="activity-tab">
            <div class="text-sm text-gray-500 dark:text-gray-400">
              <div class="mb-4 pb-4 border-b border-gray-200 dark:border-gray-700">
                <p class="font-medium text-gray-900 dark:text-white">楼哈前端 写了这篇文章 · 3 天前</p>
                <h3 class="mt-2 text-lg font-bold text-gray-900 dark:text-white">做技术管理的那个中年男人失业了</h3>
                <p class="mt-2">
                  失业是一场痛苦历练，但同时也是一次重整的机会。它会逼着你去面对自己的不足，但也可以让你重新思考自己的职业规划...</p>
              </div>
              <!-- 可以添加更多动态项目 -->
            </div>
          </div>

          <!-- 文章内容 -->
          <div v-if="activeTab === 'article'"
               class="p-4 rounded-lg bg-white border border-gray-200 dark:bg-gray-800 dark:border-gray-700" id="article"
               role="tabpanel" aria-labelledby="article-tab">
            <div class="text-sm text-gray-500 dark:text-gray-400">
              <p>暂无发表文章</p>
            </div>
          </div>

          <!--          &lt;!&ndash; 专栏内容 &ndash;&gt;-->
          <!--          <div v-if="activeTab === 'column'" class="p-4 rounded-lg bg-white border border-gray-200 dark:bg-gray-800 dark:border-gray-700" id="column" role="tabpanel" aria-labelledby="column-tab">-->
          <!--            <div class="text-sm text-gray-500 dark:text-gray-400">-->
          <!--              <p>暂无组建知识库</p>-->
          <!--            </div>-->
          <!--          </div>-->

          <!-- 收藏集内容 -->
          <div v-if="activeTab === 'collection'"
               class="p-4 rounded-lg bg-white border border-gray-200 dark:bg-gray-800 dark:border-gray-700"
               id="collection" role="tabpanel" aria-labelledby="collection-tab">
            <div class="text-sm text-gray-500 dark:text-gray-400">
              <p>暂无收藏</p>
            </div>
          </div>

          <!-- 修改关注列表和粉丝列表部分 -->
          <div v-if="activeTab === 'follow'"
               class="p-4 rounded-lg bg-white border border-gray-200 dark:bg-gray-800 dark:border-gray-700"
               id="follow" role="tabpanel" aria-labelledby="follow-tab">
            <div v-if="followingList.length > 0" class="space-y-4">
              <div v-for="user in followingList" :key="user.userId"
                   class="flex items-center p-3 border-b border-gray-200 dark:border-gray-700">
                <img :src="user.avatar" class="w-12 h-12 rounded-full mr-4" alt="用户头像">
                <div class="flex-1">
                  <h3 class="font-medium text-gray-900 dark:text-white">{{ user.nickname }}</h3>
                  <p class="text-sm text-gray-500 dark:text-gray-400">{{ user.userProfile || '暂无简介' }}</p>
                </div>
                <button @click="unfollowAuthor(user.userId)"
                        class="px-4 py-2 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100">
                  取消关注
                </button>
              </div>
            </div>
            <div v-else class="text-sm text-gray-500 dark:text-gray-400">
              <p>暂无关注</p>
            </div>
          </div>

          <div v-if="activeTab === 'star'"
               class="p-4 rounded-lg bg-white border border-gray-200 dark:bg-gray-800 dark:border-gray-700"
               id="follow" role="tabpanel" aria-labelledby="follow-tab">
            <div v-if="fansList.length > 0" class="space-y-4">
              <div v-for="user in fansList" :key="user.userId"
                   class="flex items-center p-3 border-b border-gray-200 dark:border-gray-700">
                <img :src="user.avatar" class="w-12 h-12 rounded-full mr-4" alt="用户头像">
                <div class="flex-1">
                  <h3 class="font-medium text-gray-900 dark:text-white">{{ user.nickname }}</h3>
                  <p class="text-sm text-gray-500 dark:text-gray-400">粉丝数: {{ user.fansTotal }}</p>
                </div>
                <button @click="followAuthor(user.userId)"
                        class="px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100">
                  关注
                </button>
              </div>
            </div>
            <div v-else class="text-sm text-gray-500 dark:text-gray-400">
              <p>暂无粉丝</p>
            </div>
          </div>
        </div>
      </div>

      <!-- 右边侧边栏，占用一列 -->
      <aside class="col-span-4 md:col-span-1">
        <div class="sticky top-[5.5rem]">
          <AuthorRankList
              class="mb-4"
              title="推荐作者"
              :authors="topAuthors"
              :default-avatar="blogSettingsStore.blogSettings.avatar"
              @follow="followAuthor"
          />
          <ArticleRankList
              class="mb-4"
              title="热门文章"
              :articles="hotArticles"
              @article-click="goArticleDetailPage"
          />


          <!--          &lt;!&ndash; 社区公告 &ndash;&gt;-->
          <!--          <div class="p-5 mb-4 border border-gray-200 rounded-lg bg-white dark:bg-gray-800 dark:border-gray-700">-->
          <!--            <h3 class="mb-3 text-base font-semibold text-gray-900 dark:text-white">社区公告</h3>-->
          <!--            <div class="text-sm text-gray-600 dark:text-gray-400">-->
          <!--              <p class="mb-2">🎉 欢迎加入我们的博客社区！</p>-->
          <!--              <p class="mb-2">📢 新功能上线：AI文章助手已经上线，快来体验吧！</p>-->
          <!--              <p>🔥 社区活动：分享你的技术心得，赢取精美礼品！</p>-->
          <!--            </div>-->
          <!--          </div>-->
        </div>
      </aside>
    </div>
  </main>

  <Footer></Footer>

  <!-- 编辑个人资料对话框 -->
  <el-dialog
      v-model="editProfileDialogVisible"
      title="编辑个人资料"
      width="40%"
  >
    <el-form :model="editForm" label-width="80px" :rules="editFormRules" ref="editFormRef">
      <el-form-item label="用户名" prop="username">
        <el-input v-model="editForm.username" placeholder="请输入用户名"></el-input>
      </el-form-item>
      <el-form-item label="头像">
        <div class="flex items-center">
          <img :src="editForm.avatar || blogSettingsStore.blogSettings.avatar" class="w-16 h-16 rounded-full mr-4"
               alt="头像预览">
          <el-upload
              class="avatar-uploader"
              action="#"
              :auto-upload="false"
              :show-file-list="false"
              :on-change="handleAvatarChange"
          >
            <el-button type="primary">选择图片</el-button>
          </el-upload>
        </div>
      </el-form-item>
      <el-form-item label="个人简介" prop="introduction">
        <el-input
            v-model="editForm.introduction"
            type="textarea"
            :rows="3"
            placeholder="请输入个人简介"
        ></el-input>
      </el-form-item>
    </el-form>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="editProfileDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitEditProfile" :loading="submitting">
          保存修改
        </el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup>
import Header from '@/layouts/frontend/components/Header.vue'
import Footer from '@/layouts/frontend/components/Footer.vue'
import {ref, reactive, onMounted} from 'vue'
import {useBlogSettingsStore} from '@/stores/blogsettings'
import {useRoute} from 'vue-router'
import {ElMessage} from 'element-plus'
import AuthorRankList from '@/components/AuthorRankList.vue'
import ArticleRankList from '@/components/ArticleRankList.vue'
import {followUser, unfollowUser, getFollowingList, getFansList} from '@/api/frontend/relation'
import { findUserProfile, updateUserInfo } from '@/api/frontend/user'

// 博客设置
const blogSettingsStore = useBlogSettingsStore()
const route = useRoute()
// 关注列表数据
const followingList = ref([])
// 粉丝列表数据
const fansList = ref([])


// 活动标签页
const activeTab = ref('activity')

// 用户信息，模拟数据
const userInfo = ref({
  username: '楼哈前端',
  avatar: '',
  introduction: '前端工程师 | 学生',
  joinDate: '2022-10-07',
  followCount: 161,
  followerCount: 6,
  articleCount: 6,  // 已发布文章数
  likeCount: 6,     // 文章被点赞次数
  viewCount: 6,     // 文章被阅读次数
  collectCount: 30  // 文章被收藏数
})

// 编辑个人资料相关
const editProfileDialogVisible = ref(false)
const editFormRef = ref(null)
const submitting = ref(false)

// 编辑表单数据
const editForm = reactive({
  username: '',
  avatar: '',
  introduction: ''
})

// 编辑表单验证规则
const editFormRules = {
  username: [
    {required: true, message: '请输入用户名', trigger: 'blur'},
    {min: 2, max: 20, message: '长度在 2 到 20 个字符', trigger: 'blur'}
  ],
  introduction: [
    {max: 100, message: '个人简介不能超过100个字符', trigger: 'blur'}
  ]
}

// 打开编辑个人资料对话框
const openEditProfileDialog = () => {
  // 初始化表单数据
  editForm.username = userInfo.value.username
  editForm.avatar = userInfo.value.avatar
  editForm.introduction = userInfo.value.introduction

  // 显示对话框
  editProfileDialogVisible.value = true
}

// 处理头像点击
const handleAvatarClick = () => {
  openEditProfileDialog()
}

// 处理头像变更
const handleAvatarChange = (file) => {
  // 这里应该上传头像到服务器，获取URL
  // 示例代码，实际应该调用上传API
  const reader = new FileReader()
  reader.onload = (e) => {
    editForm.avatar = e.target.result
  }
  reader.readAsDataURL(file.raw)
}

// 提交编辑个人资料
const submitEditProfile = async () => {
  if (!editFormRef.value) return

  await editFormRef.value.validate(async (valid) => {
    if (valid) {
      submitting.value = true
      try {
        // 这里应该调用API提交修改
        // const response = await axios.post('/api/user/update-profile', editForm)

        // 模拟API调用
        await new Promise(resolve => setTimeout(resolve, 1000))

        // 更新本地用户信息
        userInfo.value.username = editForm.username
        userInfo.value.avatar = editForm.avatar
        userInfo.value.introduction = editForm.introduction

        // 成功提示
        ElMessage.success('个人资料更新成功！')

        // 关闭对话框
        editProfileDialogVisible.value = false
      } catch (error) {
        console.error('更新个人资料失败:', error)
        ElMessage.error('更新个人资料失败，请稍后重试')
      } finally {
        submitting.value = false
      }
    }
  })
}

// 获取用户信息
const getUserInfo = () => {
  // 这里可以调用API获取用户信息
  // 示例代码：
  // getUserInfoApi().then(res => {
  //   if (res.success) {
  //     userInfo.value = res.data
  //   }
  // })
}

// 推荐关注用户
const recommendUsers = ref([
  {
    id: 1,
    username: 'JustMilk',
    avatar: '',
    description: '北京科技大学 深度学习'
  },
  {
    id: 2,
    username: '书生途',
    avatar: '',
    description: '盐城工学院 Java后端'
  },
  {
    id: 3,
    username: '上杉九月',
    avatar: '',
    description: '曲阜师范大学 Java后端'
  },
  {
    id: 4,
    username: '撑撑',
    avatar: '',
    description: '中国科学院大学 Java后端'
  },
  {
    id: 5,
    username: 'YH',
    avatar: '',
    description: '前端开发工程师'
  }
])

// 热门文章
const hotArticles = ref([
  {
    id: 1,
    title: '深入理解Vue3的组合式API',
    views: 2345,
    likes: 189
  },
  {
    id: 2,
    title: 'Spring Boot 3.0新特性详解',
    views: 1876,
    likes: 156
  },
  {
    id: 3,
    title: '前端工程化实践：从零搭建项目',
    views: 1543,
    likes: 132
  },
  {
    id: 4,
    title: '微服务架构设计与实现',
    views: 1298,
    likes: 98
  }
])

// 热门作者
const topAuthors = ref([
  {
    id: 1,
    username: '小厂永远得不到的男人',
    avatar: '',
    description: '后端开发工程师'
  },
  {
    id: 2,
    username: 'Moment',
    avatar: '',
    description: '辣鸡前端'
  },
  {
    id: 3,
    username: '恋猫de小郭',
    avatar: '',
    description: 'Flutter & Dart GDE @Google'
  },
  {
    id: 4,
    username: '阿里云云原生',
    avatar: '',
    description: '阿里云云原生公众号 @阿里云'
  },
  {
    id: 5,
    username: '程序员小jobleap',
    avatar: '',
    description: '@jobleap.cn'
  }
]);

//新增

// 获取关注列表
const fetchFollowingList = async () => {
  try {
    const res = await getFollowingList({
      userId: userInfo.value.id,
      pageNo: 1
    })
    followingList.value = res.data?.records || []
  } catch (error) {
    console.error('获取关注列表失败:', error)
  }
}

// 获取粉丝列表
const fetchFansList = async () => {
  try {
    const res = await getFansList({
      userId: userInfo.value.id,
      pageNo: 1
    })
    fansList.value = res.data?.records || []
  } catch (error) {
    console.error('获取粉丝列表失败:', error)
  }
}

// 关注作者
const followAuthor = async (authorId) => {
  try {
    await followUser({followUserId: authorId})
    ElMessage.success('关注成功')
    fetchFollowingList()
  } catch (error) {
    console.error('关注失败:', error)
  }
}

// 取消关注
const unfollowAuthor = async (authorId) => {
  try {
    await unfollowUser({unfollowUserId: authorId})
    ElMessage.success('已取消关注')
    fetchFollowingList()
  } catch (error) {
    console.error('取消关注失败:', error)
  }
}


onMounted(() => {
  getUserInfo()
  fetchFollowingList()
  fetchFansList()
})

</script>

<style scoped>
.avatar-uploader :deep(.el-upload) {
  cursor: pointer;
}
</style>


