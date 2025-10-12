<template>
  <div v-if="props.userInfo"
       class="bg-white border mb-3 border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
    <!-- 用户基本信息 -->
    <div class="p-5">
      <div class="flex flex-col items-center">
        <!-- 用户头像 -->
        <!-- 用户头像 -->
        <router-link :to="'/user/' + props.userId">
          <img
              class="w-24 h-24 mb-3 rounded-full shadow-lg"
              :src="props.userInfo.avatar || 'https://flowbite.com/docs/images/people/profile-picture-5.jpg'"
              alt="用户头像"
          />
        </router-link>

        <!-- 用户名和等级 -->
        <router-link :to="'/user/' + props.userId" class="cursor-pointer">
          <h5 class="mb-1 text-xl font-medium text-gray-900 dark:text-white">
            {{ props.userInfo.nickName }}
          </h5>
        </router-link>
        <!-- 用户ID -->
        <!--        用户简介-->
        <p class="text-gray-700 dark:text-gray-400 text-center">
          {{ props.userInfo.userProfile || '暂无简介' }}
        </p>
        <!-- 用户标签 -->
        <!--        <div class="flex mb-3">-->
        <!--          <span v-if="userInfo.isTopRanked" class="inline-flex items-center mr-2 px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-md dark:bg-blue-900 dark:text-blue-300">-->
        <!--            <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">-->
        <!--              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>-->
        <!--            </svg>-->
        <!--            榜上有名-->
        <!--          </span>-->
        <!--          <span v-if="userInfo.isExcellentAuthor" class="inline-flex items-center px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-md dark:bg-green-900 dark:text-green-300">-->
        <!--            优秀作者-->
        <!--          </span>-->
        <!--        </div>-->

        <!-- 关注和私信按钮 -->
        <div class="flex space-x-3 mt-2 w-full">
          <button
              @click="handleFollowUser"
              class="flex-1 py-2.5 px-5 text-sm font-medium text-center rounded-lg focus:ring-4 focus:outline-none transition-all"
              :class="{
      'bg-gray-100 text-gray-800 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600': isFollowing,
      'bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600': !isFollowing
    }"
          >
            {{ isFollowing ? '已关注' : '关注' }}
          </button>
          <button
              @click="sendPrivateMessage"
              class="flex-1 py-2.5 px-5 text-sm font-medium text-center text-gray-900 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 focus:ring-4 focus:outline-none focus:ring-gray-200 dark:bg-gray-800 dark:text-white dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-700 dark:focus:ring-gray-700"
          >
            私信
          </button>
        </div>
      </div>
    </div>

    <!--    &lt;!&ndash; 用户统计数据 &ndash;&gt;-->
    <!--    <div class="border-t border-gray-200 dark:border-gray-700">-->
    <!--      <div class="grid grid-cols-3 divide-x divide-gray-200 dark:divide-gray-700">-->
    <!--        <div class="p-4 text-center">-->
    <!--          <div class="text-xl font-bold text-gray-900 dark:text-white">{{ formatNumber(userInfo.articleTotal) }}</div>-->
    <!--          <div class="text-sm text-gray-500 dark:text-gray-400">文章</div>-->
    <!--        </div>-->
    <!--        <div class="p-4 text-center">-->
    <!--          <div class="text-xl font-bold text-gray-900 dark:text-white">{{ formatNumber(userInfo.readTotal) }}</div>-->
    <!--          <div class="text-sm text-gray-500 dark:text-gray-400">阅读</div>-->
    <!--        </div>-->
    <!--        <div class="p-4 text-center">-->
    <!--          <div class="text-xl font-bold text-gray-900 dark:text-white">{{ formatNumber(userInfo.followingTotal) }}</div>-->
    <!--          <div class="text-sm text-gray-500 dark:text-gray-400">粉丝</div>-->
    <!--        </div>-->
    <!--      </div>-->
    <!--    </div>-->
  </div>
  <div v-else
       class="bg-white border mb-3 border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700 p-5">
    加载中...
  </div>
</template>

<script setup>
import {ref, onMounted} from 'vue'
import {ElMessage} from 'element-plus'
import {useUserStore} from "@/stores/user.js";
// import {findUserProfile} from '@/api/frontend/user'
import {followUser, unfollowUser} from "@/api/frontend/relation.js";

// 定义props接收用户信息
const props = defineProps({
  userInfo: {
    type: Object,
    required: true,
    default: () => ({})
  },
  userId: {
    type: Number,
    required: true
  },
  isFollowing: {
    type: Boolean,
    default: false
  }
})


// 引入了用户 Store
const userStore = useUserStore()


// // 用户信息
// const userInfo = ref({
//   username: '老码小张',
//   userId: 'TC',
//   avatar: '',
//   level: 5,
//   isTopRanked: true,
//   isExcellentAuthor: true,
//   articleCount: 155,
//   readCount: 524000,
//   fansCount: 667
// })


// 格式化数字，超过1000显示为k
const formatNumber = (num) => {
  if (num >= 1000) {
    return (num / 1000).toFixed(0) + 'k'
  }
  return num
}
// 关注用户
const emits = defineEmits(['follow-change'])
const handleFollowUser = () => {
  if (!userStore.userInfo.userId) {
    ElMessage.warning('请先登录')
    return
  }
  try {
    if (userStore.userInfo.userId === props.userId) {
      ElMessage.warning('不能关注自己')
      return
    }

    if (props.isFollowing) {
      // 取消关注逻辑
      unfollowUser({userId: userStore.userInfo.userId, unfollowUserId: props.userId})
          .then(res => {
            if (res.success) {
              emits('follow-change', false)
              ElMessage.success('已取消关注')
            } else {
              ElMessage.error(res.message)
            }
          })
    } else {
      // 关注逻辑
      followUser({userId: userStore.userInfo.userId, followUserId: props.userId})
          .then(res => {
            if (res.success) {
              emits('follow-change', true)
              ElMessage.success('关注成功')
            } else {
              ElMessage.error(res.message)
            }
          })
    }
  } catch (error) {
    console.error('操作失败:', error)
    ElMessage.error('操作失败')
  }
}
// 发送私信
const sendPrivateMessage = () => {
  // 这里应该跳转到私信页面或打开私信对话框
  ElMessage.success('私信功能即将上线，敬请期待！')
}
onMounted(() => {
  // 组件挂载时获取用户信息
  // getUserProfile()
})
</script>

<style scoped>
/* 可以添加自定义样式 */
</style>