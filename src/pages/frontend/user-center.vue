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
              <img class="w-24 h-24 rounded-full" :src="userInfo?.avatar || blogSettingsStore.blogSettings.avatar"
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
              <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">{{ userInfo?.nickname }}</h2>
              <p class="text-gray-600 dark:text-gray-400 mb-3">{{
                  userInfo?.userProfile || '这个人很懒，什么都没有留下...'
                }}</p>
              <div class="flex items-center text-sm text-gray-500 dark:text-gray-400">
                <span class="mr-4">
                  <svg class="inline w-3 h-3 mr-1 text-gray-400 dark:text-white" aria-hidden="true"
                       xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M5 1v3m5-3v3m5-3v3M1 7h18M5 11h10M2 3h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/>
                  </svg>
                  加入于 {{ formatDate(userInfo?.createTime) || '1949-10-01' }}
                </span>
                <!-- 关注数和粉丝数统计 -->
                <span class="mr-4 cursor-pointer" @click="activeTab = 'follow'">
                  <svg class="inline w-3 h-3 mr-1 text-gray-400 dark:text-white" aria-hidden="true"
                       xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M10 19a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0 0a8.949 8.949 0 0 0 4.951-1.488A3.987 3.987 0 0 0 11 14H9a3.987 3.987 0 0 0-3.951 3.512A8.948 8.948 0 0 0 10 19Zm3-11a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/>
                  </svg>
                  关注 {{ userInfo?.followingTotal || 0 }}
                </span>
                <span class="cursor-pointer" @click="activeTab = 'star'">
                  <svg class="inline w-3 h-3 mr-1 text-gray-400 dark:text-white" aria-hidden="true"
                       xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M4.333 6.764a3 3 0 1 1 3.141-5.023M2.5 16H1v-2a4 4 0 0 1 4-4m7.379-8.121a3 3 0 1 1 2.976 5M15 10a4 4 0 0 1 4 4v2h-1.761M13 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm-4 6h2a4 4 0 0 1 4 4v2H5v-2a4 4 0 0 1 4-4Z"/>
                  </svg>
                  粉丝 {{ userInfo?.fansTotal || 0 }}
                </span>
              </div>
            </div>
            <!-- 编辑按钮 -->
            <div  class="mt-4 md:mt-0">
              <!-- 如果是自己的主页 -->
              <button v-if="isCurrentUser"
                      @click="openEditProfileDialog"
                      class="inline-flex items-center px-4 py-2 text-sm font-medium text-center text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-500 dark:hover:bg-blue-600 dark:focus:ring-blue-800">
                <svg class="w-4 h-4 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/>
                </svg>
                编辑资料
              </button>
              <!-- 如果是其他人的主页 -->
              <template v-else>
                <button v-if="!isFollowingAuthor"
                        @click="handleFollowUser(route.params.userId)"
                        class="inline-flex items-center px-4 py-2 text-sm font-medium text-center text-white bg-green-600 rounded-lg hover:bg-green-700 focus:ring-4 focus:outline-none focus:ring-green-300 dark:bg-green-500 dark:hover:bg-green-600 dark:focus:ring-green-800">
                  <svg class="w-4 h-4 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
                  </svg>
                  关注
                </button>
                <button v-else
                        @click="handleUnfollowUser(route.params.userId)"
                        class="inline-flex items-center px-4 py-2 text-sm font-medium text-center text-white bg-red-600 rounded-lg hover:bg-red-700 focus:ring-4 focus:outline-none focus:ring-red-300 dark:bg-red-500 dark:hover:bg-red-600 dark:focus:ring-red-800">
                  <svg class="w-4 h-4 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"/>
                  </svg>
                  已关注
                </button>
              </template>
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
                <div class="text-lg font-bold text-gray-900 dark:text-white">{{ userInfo?.articleTotal || 0 }} 篇</div>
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
                <div class="text-lg font-bold text-gray-900 dark:text-white">{{ userInfo?.thumbTotal || 0 }} 次</div>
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
                <div class="text-lg font-bold text-gray-900 dark:text-white">{{ userInfo?.readTotal || 0 }} 次</div>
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
                <div class="text-lg font-bold text-gray-900 dark:text-white">{{ userInfo?.collectTotal || 0 }} 篇</div>
                <div class="text-sm text-gray-500 dark:text-gray-400">文章被收藏</div>
              </div>
            </div>
          </div>
        </div>
        <!-- 标签页导航 -->
        <div class="mb-4 border-b border-gray-200 dark:border-gray-700">
          <ul class="flex flex-wrap -mb-px text-sm font-medium text-center" id="userTabNav" role="tablist">
            <li class="mr-2" role="presentation">
              <button @click="activeTab = 'thumb'"
                      :class="[activeTab === 'thumb' ? 'text-blue-600 border-blue-600 dark:text-blue-500 dark:border-blue-500' : 'text-gray-500 border-transparent hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300']"
                      class="inline-block p-4 border-b-2 rounded-t-lg" id="thumb-tab" type="button" role="tab"
                      aria-controls="thumb" aria-selected="true">赞过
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

        <!--        &lt;!&ndash; 标签页内容 &ndash;&gt;  已修改-->
        <div id="userTabContent">
          <!-- 动态内容 -->
          <div v-if="activeTab === 'thumb'"
               class="p-4 rounded-lg bg-white border border-gray-200 dark:bg-gray-800 dark:border-gray-700"
               id="thumb" role="tabpanel" aria-labelledby="thumb-tab">
            <div v-if="likedArticles && likedArticles.length > 0" class="text-sm text-gray-500 dark:text-gray-400">
              <div v-for="article in likedArticles" :key="article.id"
                   class="mb-4 pb-4 border-b border-gray-200 dark:border-gray-700">
                <div class="flex justify-between items-start">
                  <div>
                    <p class="font-medium text-gray-900 dark:text-white">{{ article.authorName }} 写了这篇文章 ·
                      {{ formatDate(article.createTime) }}</p>
                    <h3 @click="goArticleDetailPage(article.articleId )"
                        class="mt-2 text-lg font-bold text-gray-900 dark:text-white cursor-pointer hover:text-blue-600">
                      {{ article.title }}</h3>
                    <p class="mt-2">{{ article.summary }}</p>
                  </div>
                  <button @click="handleUndoThumb(article.articleId)"
                          class="px-3 py-1 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100">
                    取消点赞
                  </button>
                </div>
              </div>
            </div>
            <div v-else class="text-sm text-gray-500 dark:text-gray-400">
              <p>暂无点赞文章</p>
            </div>
            <el-pagination
                v-if="likedArticles && likedArticles.length > 0"
                class="mt-4"
                background
                layout="prev, pager, next"
                :total="likedTotal"
                :current-page="likedCurrent"
                :page-size="likedSize"
                @current-change="page => getLikedArticles(page)"
            />
          </div>
          <!-- 文章内容 -->
          <div v-if="activeTab === 'article'"
               class="p-4 rounded-lg bg-white border border-gray-200 dark:bg-gray-800 dark:border-gray-700" id="article"
               role="tabpanel" aria-labelledby="article-tab">
            <div v-if="userArticles && userArticles.length > 0" class="space-y-4">
              <div v-for="article in userArticles" :key="article.id"
                   class="p-4 border-b border-gray-200 dark:border-gray-700">
                <h3 @click="goArticleDetailPage(article.articleId)"
                    class="text-lg font-bold text-gray-900 dark:text-white cursor-pointer hover:text-blue-600">
                  {{ article.title }}</h3>
                <p class="mt-2 text-sm text-gray-600 dark:text-gray-400">{{ article.summary }}</p>
                <div class="mt-2 flex items-center text-xs text-gray-500 dark:text-gray-400">
                  <span class="mr-3">{{ formatDate(article.createTime) }}</span>
                  <span class="mr-3">
              <svg class="inline w-3 h-3 mr-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                   stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
              </svg>
              {{ article.readTotal }}
            </span>
                  <span class="mr-3">
              <svg class="inline w-3 h-3 mr-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                   stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"/>
              </svg>
              {{ article.thumbTotal }}
            </span>
                </div>
              </div>
            </div>
            <div v-else class="text-sm text-gray-500 dark:text-gray-400">
              <p>暂无发表文章</p>
            </div>
            <el-pagination
                v-if="userArticles && userArticles.length > 0"
                class="mt-4"
                background
                layout="prev, pager, next"
                :total="articleTotal"
                :current-page="articleCurrent"
                :page-size="articleSize"
                @current-change="page => getUserArticles(page)"
            />
          </div>

          <!-- 收藏集内容 -->
          <div v-if="activeTab === 'collection'"
               class="p-4 rounded-lg bg-white border border-gray-200 dark:bg-gray-800 dark:border-gray-700"
               id="collection" role="tabpanel" aria-labelledby="collection-tab">
            <div v-if="collectedArticles && collectedArticles.length > 0" class="space-y-4">
              <div v-for="article in collectedArticles" :key="article.id"
                   class="p-4 border-b border-gray-200 dark:border-gray-700">
                <h3 @click="goArticleDetailPage(article.articleId)"
                    class="text-lg font-bold text-gray-900 dark:text-white cursor-pointer hover:text-blue-600">
                  {{ article.title }}</h3>
                <p class="mt-2 text-sm text-gray-600 dark:text-gray-400">{{ article.summary }}</p>
                <div class="mt-2 flex items-center justify-between">
                  <div class="flex items-center text-xs text-gray-500 dark:text-gray-400">

                    <span class="mr-3">作者: {{ article.authorName }}</span>
                    <span class="mr-3">{{ formatDate(article.createTime) }}</span>
                  </div>
                  <button @click="handleCancelCollectArticle(article.articleId)"
                          class="px-3 py-1 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100">
                    取消收藏
                  </button>
                </div>
              </div>
            </div>
            <div v-else class="text-sm text-gray-500 dark:text-gray-400">
              <p>暂无收藏</p>
            </div>
            <el-pagination
                v-if="collectedArticles && collectedArticles.length > 0"
                class="mt-4"
                background
                layout="prev, pager, next"
                :total="collectionTotal"
                :current-page="collectionCurrent"
                :page-size="collectionSize"
                @current-change="page => getCollectedArticles(page)"
            />
          </div>

          <!-- 关注列表 -->
          <div v-if="activeTab === 'follow'"
               class="p-4 rounded-lg bg-white border border-gray-200 dark:bg-gray-800 dark:border-gray-700"
               id="follow" role="tabpanel" aria-labelledby="follow-tab">
            <div v-if="followingList && followingList.length > 0" class="space-y-4">
              <div v-for="user in followingList" :key="user.userId"
                   class="flex items-center p-3 border-b border-gray-200 dark:border-gray-700">
                <img :src="user.avatar || blogSettingsStore.blogSettings.avatar" class="w-12 h-12 rounded-full mr-4"
                     alt="用户头像">
                <div class="flex-1">
                  <h3 class="font-medium text-gray-900 dark:text-white">{{ user.nickname }}</h3>
                  <p class="text-sm text-gray-500 dark:text-gray-400">{{ user.userProfile || '暂无简介' }}</p>
                </div>
                <button @click="handleUnfollowUser(user.userId)"
                        class="px-4 py-2 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100">
                  取消关注
                </button>
              </div>
            </div>
            <div v-else class="text-sm text-gray-500 dark:text-gray-400">
              <p>暂无关注</p>
            </div>
            <el-pagination
                v-if="followingList && followingList.length > 0"
                class="mt-4"
                background
                layout="prev, pager, next"
                :total="followingTotal"
                :current-page="followingCurrent"
                :page-size="followingSize"
                @current-change="page => getFollowingList(page)"
            />
          </div>

          <!-- 粉丝列表 -->
          <div v-if="activeTab === 'star'"
               class="p-4 rounded-lg bg-white border border-gray-200 dark:bg-gray-800 dark:border-gray-700"
               id="star" role="tabpanel" aria-labelledby="star-tab">
            <div v-if="fansList && fansList.length > 0" class="space-y-4">
              <div v-for="user in fansList" :key="user.userId"
                   class="flex items-center p-3 border-b border-gray-200 dark:border-gray-700">
                <img :src="user.avatar || blogSettingsStore.blogSettings.avatar" class="w-12 h-12 rounded-full mr-4"
                     alt="用户头像">
                <div class="flex-1">
                  <h3 class="font-medium text-gray-900 dark:text-white">{{ user.nickname }}</h3>
                  <p class="text-sm text-gray-500 dark:text-gray-400">{{ user.userProfile || '暂无简介' }}</p>
                </div>
                <button v-if="!user.isFollowed" @click="handleFollowUser(user.userId)"
                        class="px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100">
                  关注
                </button>

                <button v-else @click="handleUnfollowUser(user.userId)"
                        class="px-4 py-2 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100">
                  取消关注
                </button>
              </div>
            </div>
            <div v-else class="text-sm text-gray-500 dark:text-gray-400">
              <p>暂无粉丝</p>
            </div>
            <el-pagination
                v-if="fansList && fansList.length > 0"
                class="mt-4"
                background
                layout="prev, pager, next"
                :total="fansTotal"
                :current-page="fansCurrent"
                :page-size="fansSize"
                @current-change="page => getFansList(page)"
            />
          </div>
        </div>
      </div>

      <!-- 右边侧边栏，占用一列 -->
      <aside class="col-span-4 md:col-span-1">
        <div class="sticky top-[5.5rem]">
          <AuthorRankList
              class="mb-4"
              title="作者榜"
              :authors="topAuthors"
              :show-follow-button="false"
              :default-avatar="blogSettingsStore.blogSettings.avatar"
              @follow="followAuthor"
              @user-click="goUserCenter"
          />
          <ArticleRankList
              class="mb-4"
              title="文章榜"
              :articles="hotArticles"
              @article-click="handleArticleClick"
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
        <el-input v-model="editForm.nickname" placeholder="请输入用户名"></el-input>
      </el-form-item>
      <el-form-item label="邮箱" prop="email">
        <el-input v-model="editForm.email" placeholder="请输入qq邮箱,输入邮箱可以获得系统通知"></el-input>
      </el-form-item>
      <el-form-item label="头像">
        <div class="flex items-center">
          <img
              :src="editForm.avatar || (userInfo?.avatar || blogSettingsStore.blogSettings.avatar)"
              class="w-16 h-16 rounded-full mr-4"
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
      <el-form-item label="个人简介">
        <el-input v-model="editForm.userProfile" type="textarea" :rows="3" placeholder="请输入个人简介"></el-input>
      </el-form-item>

    </el-form>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="editProfileDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitEditForm">确认</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup>
import {ref, onMounted, watch,computed} from 'vue'
import {useRoute, useRouter} from 'vue-router'
import {useBlogSettingsStore} from '@/stores/blogSettings'
import Header from '@/layouts/frontend/components/Header.vue'
import Footer from '@/layouts/frontend/components/Footer.vue'
import AuthorRankList from '@/components/AuthorRankList.vue'
import ArticleRankList from '@/components/ArticleRankList.vue'
import {findUserProfile, updateUserInfo, uploadAvatar} from '@/api/frontend/user'
import {findFollowingList, findFansList, followUser, unfollowUser} from '@/api/frontend/relation'
import { findCollectList,cancelCollectArticle, collectArticle,findArticlePageList} from "@/api/frontend/article";
import { undoThumb, findThumbList } from '@/api/frontend/thumb'
// import { getArticlePageList } from '@/api/frontend/article'
import {ElMessage} from 'element-plus'
import {useUserStore} from "@/stores/user.js";
import { listArticleRank,listAuthorRank } from '@/api/frontend/rank'
import {formatDate} from "@/composables/utils.js";

// 引入了用户 Store
const userStore = useUserStore()
// 博客设置store
const blogSettingsStore = useBlogSettingsStore()
const route = useRoute()
const router = useRouter()
const isFollowingAuthor = ref(false) // 新增是否关注作者状态
// 用户信息
// const userInfo = ref({})
const userInfo = ref({
  nickname: '',
  avatar: '',
  userProfile: '',
  email: '',
  createTime: '',
  followingTotal: 0,
  fansTotal: 0,
  articleTotal: 0,
  thumbTotal: 0,
  readTotal: 0,
  collectTotal: 0
})

// 当前激活的标签页
const activeTab = ref('thumb')

// 关注列表
const followingList = ref([])
const followingCurrent = ref(1)
const followingSize = ref(10)
const followingTotal = ref(0)

// 粉丝列表
const fansList = ref([])
const fansCurrent = ref(1)
const fansSize = ref(10)
const fansTotal = ref(0)

// 点赞过的文章
const likedArticles = ref([])
const likedCurrent = ref(1)
const likedSize = ref(10)
const likedTotal = ref(0)

// 发表的文章
const userArticles = ref([])
const articleCurrent = ref(1)
const articleSize = ref(10)
const articleTotal = ref(0)

// 收藏的文章
const collectedArticles = ref([])
const collectionCurrent = ref(1)
const collectionSize = ref(10)
const collectionTotal = ref(0)

// 推荐作者
const topAuthors = ref([])
// 热门文章
const hotArticles = ref([])

// 添加计算属性判断是否是当前用户
const isCurrentUser = computed(() => {
  const currentUserId = userStore.userInfo.userId;
  const viewedUserId = route.params.userId || currentUserId;
  return currentUserId && viewedUserId && currentUserId.toString() === viewedUserId.toString();
});

// 编辑资料对话框
const editProfileDialogVisible = ref(false)

const editForm = ref({
  nickname: '',
  avatar: '', //上传成功后把返回的url赋值给avatar
  userProfile: '',
  email: ''
})

const editFormRef = ref(null)
const editFormRules = {
  nickname: [
    {required: true, message: '请输入用户名', trigger: 'blur'}
  ]

}

// 获取用户信息
const getUserProfile = (userId) => {
  // const currentUserId = userStore.userInfo.userId || null
  // const viewedUserId = route.params.userId || currentUserId

  findUserProfile({userId}).then((res) => {
    if (res.success) {
      userInfo.value = res.data
      isFollowingAuthor.value = res.data.isFollowing
      // 初始化编辑表单
      editForm.value = {
        nickname: userInfo.value?.nickname || '',
        avatar: userInfo.value?.avatar || '',
        userProfile: userInfo.value?.userProfile || '',
        email: userInfo.value?.email || '',
      }

      // 如果不是自己的主页，检查是否已关注
      // if (currentUserId && viewedUserId.toString() !== currentUserId.toString()) {
      //   checkFollowStatus(currentUserId, viewedUserId)
      // }
    }
  }).catch((error) => {
    console.error('获取用户信息失败:', error)
  })
}

// 关注用户
const handleFollowUser = (targetUserId) => {
  //当前登录用户
  const userId = userStore.userInfo.userId || null
  followUser({ userId,followUserId: targetUserId })
      .then(res => {
        if (res.success) {
          ElMessage.success('关注成功')
          // 刷新粉丝列表
          getFansList(fansCurrent.value)
          // 更新用户信息
          getUserProfile(route.params.userId)
        }
      })
      .catch(error => {
        console.error('关注用户失败:', error)
        ElMessage.error('关注失败')
      })
}

// 取消关注用户
const handleUnfollowUser = (targetUserId) => {
  const userId = userStore.userInfo.userId || null

  unfollowUser({ userId: userId,unfollowUserId: targetUserId })
      .then(res => {
        if (res.success) {
          ElMessage.success('取消关注成功')
          // 刷新关注列表
          getFollowingList(followingCurrent.value)
          // 更新用户信息
          getUserProfile(route.params.userId)
        }
      })
      .catch(error => {
        console.error('取消关注失败:', error)
        ElMessage.error('取消关注失败')
      })
}
// 获取关注列表
const getFollowingList = (pageNo = 1,targetUserId) => {
  // const userId = userStore.userInfo.userId || null
  const userId = targetUserId || userStore.userInfo.userId
  findFollowingList({
    userId,
    pageNo,
  }).then((res) => {
    if (res.success) {
      followingList.value = res.data
      followingCurrent.value = res.current
      followingTotal.value = res.total
    }
  }).catch((error) => {
    console.error('获取关注列表失败:', error)
  })
}

// 获取粉丝列表
const getFansList = (pageNo = 1,targetUserId) => {
  // const userId = userStore.userInfo.userId || null
  //userId从路由中获取
  const userId = targetUserId || userStore.userInfo.userId
  findFansList({
    userId,
    pageNo,
  }).then((res) => {
    if (res.success) {
      fansList.value = res.data
      fansCurrent.value = res.current
      fansTotal.value = res.total
    }
  }).catch((error) => {
    console.error('获取粉丝列表失败:', error)
  })
}




// 获取用户发表的文章
const getUserArticles = (pageNo = 1,targetUserId) => {
  // const userId = userStore.userInfo.userId || null
  //userId从路由中获取
  const userId = targetUserId || userStore.userInfo.userId
  findArticlePageList({
    userId,
    pageNo,
  }).then((res) => {
    if (res.success) {
      userArticles.value = res.data
      articleCurrent.value = res.current
      articleTotal.value = res.total
    }
  }).catch((error) => {
    console.error('获取用户文章失败:', error)
  })
}


// 添加收藏/取消收藏的方法
const handleCollectArticle = (articleId) => {
  collectArticle({ articleId })
      .then(res => {
        if (res.success) {
          ElMessage.success('收藏成功')
          // 刷新收藏列表
          getCollectedArticles(collectionCurrent.value)
          // 更新用户信息
          getUserProfile(route.params.userId)
        }
      })
      .catch(error => {
        console.error('收藏失败:', error)
        ElMessage.error('收藏失败')
      })
}

const handleCancelCollectArticle = (articleId) => {
  const userId = userStore.userInfo.userId || null
  cancelCollectArticle({ userId,articleId })
      .then(res => {
        if (res.success) {
          ElMessage.success('取消收藏成功')
          // 刷新收藏列表
          getCollectedArticles(collectionCurrent.value)
          // 更新用户信息
          getUserProfile(route.params.userId)
        }
      })
      .catch(error => {
        console.error('取消收藏失败:', error)
        ElMessage.error('取消收藏失败')
      })
}
// 获取收藏的文章
const getCollectedArticles = (pageNo = 1,targetUserId) => {
  // const userId = userStore.userInfo.userId || null
  const userId = targetUserId || userStore.userInfo.userId
  findCollectList({
    userId,
    pageNo,
  }).then((res) => {
    if (res.success) {
      collectedArticles.value = res.data
      collectionCurrent.value = res.current
      collectionTotal.value = res.total
    }
  }).catch((error) => {
    console.error('获取收藏文章失败:', error)
  })
}

// 获取点赞文章列表
const getLikedArticles = (pageNo = 1,targetUserId) => {
  // const userId = userStore.userInfo.userId || null
  const userId = targetUserId || userStore.userInfo.userId
  findThumbList({
    userId,
    pageNo,
  }).then((res) => {
    if (res.success) {
      likedArticles.value = res.data
      likedCurrent.value = res.current
      likedTotal.value = res.total
    }
  }).catch((error) => {
    console.error('获取点赞文章失败:', error)
  })
}

// 取消点赞
const handleUndoThumb = (articleId) => {
  const userId = userStore.userInfo.userId || null
  undoThumb({ userId,articleId })
      .then(res => {
        if (res.success) {
          ElMessage.success('取消点赞成功')
          // 刷新点赞列表
          getLikedArticles(likedCurrent.value)
          // 更新用户信息
          getUserProfile(route.params.userId)
        }
      })
      .catch(error => {
        console.error('取消点赞失败:', error)
        ElMessage.error('取消点赞失败')
      })
}


// 打开编辑资料对话框
const openEditProfileDialog = () => {

  editProfileDialogVisible.value = true
}


//此处为点击编辑资料，用户上传头像
//同时提交个人信息来修改

// 处理头像上传
const handleAvatarChange = (file) => {
  // 表单对象
  let formData = new FormData()
  // 添加 file 字段，并将文件传入
  formData.append('file', file.raw)
  uploadAvatar(formData).then((res) => {
    // 响参失败，提示错误消息
    if (!res.success) {
      let message = res.message
      ElMessage.error(message)
      return
    }
    // 成功则设置表单对象中的头像链接，并提示上传成功
    editForm.value.avatar = res.data.url
    userInfo.value.avatar = res.data.url
    // 更新 store 中的头像
    userStore.userInfo.avatar = res.data.url

    ElMessage.success('头像上传成功')
  })
}

// 提交编辑资料
const submitEditForm = () => {
  if (!editFormRef.value) return
  editFormRef.value.validate((valid) => {
    if (valid) {
      updateUserInfo({
        userId: userStore.userInfo.userId,
        avatar: editForm.value.avatar,
        nickname: editForm.value.nickname,
        userProfile: editForm.value.userProfile || '',
        email: editForm.value.email || '',
      }).then((res) => {
        if (res.success) {
          ElMessage.success('资料更新成功')
          editProfileDialogVisible.value = false
          getUserProfile(route.params.userId)
          // 更新 store 中的用户信息
          userStore.setUserInfo()
        } else {
          ElMessage.error(res.message || '更新失败')
        }
      }).catch((error) => {
        console.error('更新资料失败:', error)
        ElMessage.error('更新失败')
      })
    }
  })
}

// 处理头像点击
const handleAvatarClick = () => {
  openEditProfileDialog()
}
//跳转作者详情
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


// 监听标签页变化，只加载对应标签页的数据
watch(activeTab, (newTab) => {
  const userId = route.params.userId || userStore.userInfo.userId
  if (newTab === 'follow') {
    getFollowingList(1, userId)
  } else if (newTab === 'star') {
    getFansList(1, userId)
  } else if (newTab === 'article') {
    getUserArticles(1, userId)
  } else if (newTab === 'collection') {
    getCollectedArticles(1, userId)
  } else if (newTab === 'thumb') {
    getLikedArticles(1, userId)
  }
})
// // 监听标签页变化，加载对应数据
// watch(activeTab, (newTab) => {
//   if (newTab === 'follow') {
//     getFollowingList()
//   } else if (newTab === 'star') {
//     getFansList()
//   } else if (newTab === 'article') {
//     getUserArticles()
//   } else if (newTab === 'collection') {
//     getCollectedArticles()
//   } else if (newTab === 'thumb') {
//     getLikedArticles()
//   }
// })
// 监听路由变化
watch(route, (newRoute) => {
  const userId = newRoute.params.userId || userStore.userInfo.userId
  // 只加载用户信息和当前激活标签页对应的数据
  getUserProfile(userId)

  // 根据当前激活的标签页加载对应数据
  if (activeTab.value === 'follow') {
    getFollowingList(1, userId)
  } else if (activeTab.value === 'star') {
    getFansList(1, userId)
  } else if (activeTab.value === 'article') {
    getUserArticles(1, userId)
  } else if (activeTab.value === 'collection') {
    getCollectedArticles(1, userId)
  } else if (activeTab.value === 'thumb') {
    getLikedArticles(1, userId)
  }
}, {immediate: true})

// 页面加载时获取用户信息和初始数据
onMounted(() => {
  getHotArticles()
  getTopAuthors()
})
</script>

<style scoped>
.avatar-uploader :deep(.el-upload) {
  cursor: pointer;
}
</style>


