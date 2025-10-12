<template>
    <Header></Header>
  
    <!-- 主内容区域 -->
    <main class="container max-w-screen-xl mx-auto px-4 md:px-6 py-4">
      <!-- 权限提示 -->
      <div class="mb-6 p-4 bg-yellow-50 border-l-4 border-yellow-400 text-yellow-700 dark:bg-yellow-900/30 dark:border-yellow-600 dark:text-yellow-200">
        <div class="flex items-center">
          <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"></path>
          </svg>
          <span class="font-medium">权限提示：</span>
          <span class="ml-1">只有管理员或者作者可以使用AI功能</span>
        </div>
      </div>
    <!-- grid 表格布局，分为 12 列 -->
    <div class="grid grid-cols-12 gap-7">
      <!-- 左边栏 -->
      <div class="col-span-12 md:col-span-8 lg:col-span-9 mb-3">
        <!-- grid 表格布局，分为 12 列 -->
        <div class="grid grid-cols-12 gap-7">
          <div
            v-for="(aiHub, index) in aiHubs"
            :key="index"
            class="col-span-12 md:col-span-6 lg:col-span-4 animate__animated animate__fadeInUp"
          >
            <!-- 使用@click.prevent替换router-link，以便进行权限检查 -->
            <div @click="navigateWithRoleCheck(aiHub.route)" class="cursor-pointer">
              <div
                  class="relative bg-white h-full border border-gray-200 rounded-lg hover:scale-[1.03] dark:bg-gray-800 dark:border-gray-700"
              >
                <!-- AI研究馆封面 -->
                <a class="cursor-pointer">
                  <img class="rounded-t-lg h-36 w-full" :src="aiHub.cover" />
                </a>
                <div class="p-5">
                  <!-- AI研究馆标题 -->
                  <a class="cursor-pointer">
                    <h2
                        class="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white"
                    >
                      <span
                          class="hover:border-gray-600 hover:border-b-2 dark:hover:border-gray-400"
                      >{{ aiHub.title }}</span
                      >
                    </h2>
                  </a>
                  <!-- AI研究馆摘要 -->
                  <p class="font-normal text-gray-500 dark:text-gray-400">
                    {{ aiHub.summary }}
                  </p>
                </div>
              </div>
              </div>
<!--            <router-link :to="aiHub.route">-->
<!--              <div-->
<!--                class="relative bg-white h-full border border-gray-200 rounded-lg hover:scale-[1.03] dark:bg-gray-800 dark:border-gray-700"-->
<!--              >-->
<!--                &lt;!&ndash; AI研究馆封面 &ndash;&gt;-->
<!--                <a class="cursor-pointer">-->
<!--                  <img class="rounded-t-lg h-36 w-full" :src="aiHub.cover" />-->
<!--                </a>-->
<!--                <div class="p-5">-->
<!--                  &lt;!&ndash; AI研究馆标题 &ndash;&gt;-->
<!--                  <a class="cursor-pointer">-->
<!--                    <h2-->
<!--                      class="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white"-->
<!--                    >-->
<!--                      <span-->
<!--                        class="hover:border-gray-600 hover:border-b-2 dark:hover:border-gray-400"-->
<!--                        >{{ aiHub.title }}</span-->
<!--                      >-->
<!--                    </h2>-->
<!--                  </a>-->
<!--                  &lt;!&ndash; AI研究馆摘要 &ndash;&gt;-->
<!--                  <p class="font-normal text-gray-500 dark:text-gray-400">-->
<!--                    {{ aiHub.summary }}-->
<!--                  </p>-->
<!--                </div>-->
<!--              </div>-->
<!--            </router-link>-->
          </div>
        </div>
      </div>

      <!-- 右边侧边栏 -->
      <aside class="col-span-12 md:col-span-4 lg:col-span-3">
        <div class="sticky top-[5.5rem]">
          <!-- 博主信息 -->
<!--          <UserInfoCard></UserInfoCard>-->

          <!-- 分类 -->
          <CategoryListCard></CategoryListCard>

          <!-- 标签 -->
          <TagListCard></TagListCard>
        </div>
      </aside>
    </div>
  </main>
  
    <!-- 返回顶部 -->
    <ScrollToTopButton></ScrollToTopButton>
  
    <Footer></Footer>
  </template>
  
  <script setup>
  import Header from "@/layouts/frontend/components/Header.vue";
  import Footer from "@/layouts/frontend/components/Footer.vue";
  import UserInfoCard from "@/layouts/frontend/components/UserInfoCard.vue";
  import TagListCard from "@/layouts/frontend/components/TagListCard.vue";
  import CategoryListCard from "@/layouts/frontend/components/CategoryListCard.vue";
  import ScrollToTopButton from "@/layouts/frontend/components/ScrollToTopButton.vue";
  import { ref } from 'vue'
  import { useRouter } from 'vue-router';
  import { useUserStore } from '@/stores/user';
  import { showMessage } from '@/composables/utils';
  const router = useRouter();
  const userStore = useUserStore();

  // AI研究馆
  // 模拟数据
// 固定三个AI功能卡片
const aiHubs = ref([
  {
    id: 1,
    title: 'AI助手小明',
    summary: '与AI小明进行智能对话，支持图片、音频等（内含Ai模拟面试记录）',
    cover: 'https://picsum.photos/400/200?random=1',
    route: '/AiHub/chat'
  },
  {
    id: 2,
    title: 'AI模拟面试官',
    summary: '是拷打还是被拷打？让AI模拟面试，快速判断',
    cover: 'https://picsum.photos/400/200?random=2',
    route: '/AiHub/gameChat'
  },
  {
    id: 3,
    title: 'ChatPDF',
    summary: '与PDF文档对话，快速获取信息',
    cover: 'https://picsum.photos/400/200?random=3',
    route: '/AiHub/chatPdf'
  }
])

  // 检查用户角色并导航
  const navigateWithRoleCheck = (route) => {
    // 检查用户是否登录
    if (!userStore.userInfo.userId) {
      showMessage('请先登录', 'warning');
      router.push('/login');
      return;
    }

    // 检查用户角色
    const userRole = userStore.userInfo?.role;
    if (userRole === 'ROLE_ADMIN' || userRole === 'ROLE_AUTHOR') {
      router.push(route);
    } else {
      showMessage('只有管理员或作者可以使用AI功能', 'warning');
    }
  };
//   const aiHubs = ref([])
//   getAiHubList().then(res => {
//       if (res.success) {
//           aiHubs.value = res.data
//       }
//   })
  </script>