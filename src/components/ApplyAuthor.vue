<template>
  <div>
    <!-- 悬浮按钮 -->
    <!-- 悬浮按钮 - 修改为右上角竖向展示 -->
    <button @click="openApplyModal" type="button"
            class="fixed top-36  left-16 z-40 flex flex-col items-center justify-center text-white bg-gradient-to-r from-purple-500 to-blue-600 hover:bg-gradient-to-l focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-full text-sm p-3 dark:focus:ring-blue-800 shadow-lg hover:shadow-xl transition-all duration-300">
      <svg class="w-5 h-5 mb-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
           stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round"
              d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10"/>
      </svg>
      <div class="writing-vertical-rl">申请成为作者</div>
    </button>

    <!-- 申请成为作者对话框 -->
    <div id="apply-author-modal" tabindex="-1" aria-hidden="true"
         class="fixed top-0 left-0 right-0 z-50 hidden w-full p-4 overflow-x-hidden overflow-y-auto md:inset-0 h-[calc(100%-1rem)] max-h-full">
      <div class="relative w-full max-w-md max-h-full">
        <!-- 对话框内容 -->
        <div class="relative bg-white rounded-lg shadow dark:bg-gray-800">
          <!-- 对话框头部 -->
          <div class="flex items-center justify-between p-4 md:p-5 border-b rounded-t dark:border-gray-700">
            <h3 class="text-xl font-semibold text-gray-900 dark:text-white flex items-center">
              <svg class="w-6 h-6 mr-2 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                   stroke-width="1.5" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round"
                      d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10"/>
              </svg>
              申请成为作者
            </h3>
            <button type="button" @click="closeApplyModal"
                    class="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-700 dark:hover:text-white">
              <svg class="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"/>
              </svg>
              <span class="sr-only">关闭对话框</span>
            </button>
          </div>
          <!-- 对话框内容 -->
          <div class="p-4 md:p-5">
            <form class="space-y-4" @submit.prevent="submitApplication">
              <div>
                <label for="name" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">姓名</label>
                <input type="text" id="name" v-model="form.name"
                       class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                       placeholder="请输入您的真实姓名" required>
              </div>
              <div>
                <label for="email" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">邮箱</label>
                <input type="email" id="email" v-model="form.email"
                       class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                       placeholder="name@company.com" required>
              </div>
              <div>
                <label for="phone" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">手机号码</label>
                <input type="tel" id="phone" v-model="form.phone"
                       class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                       placeholder="请输入您的手机号码" required>
              </div>
              <div>
                <label for="applyReason" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">申请理由</label>
                <textarea id="applyReason" v-model="form.applyReason" rows="4"
                          class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                          placeholder="请简要描述您申请成为作者的理由..." required></textarea>
              </div>
<!--              <div class="flex items-start">-->
<!--                <div class="flex items-center h-5">-->
<!--                  <input id="agreement" type="checkbox" v-model="form.agreement"-->
<!--                         class="w-4 h-4 border border-gray-300 rounded bg-gray-50 focus:ring-3 focus:ring-blue-300 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-blue-600 dark:ring-offset-gray-800 dark:focus:ring-offset-gray-800"-->
<!--                         required>-->
<!--                </div>-->
<!--                <label for="agreement" class="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">-->
<!--                  我同意<a href="#" class="text-blue-600 hover:underline dark:text-blue-500">作者协议</a>和<a href="#"-->
<!--                                                                                                              class="text-blue-600 hover:underline dark:text-blue-500">隐私政策</a>-->
<!--                </label>-->
<!--              </div>-->
              <button type="submit"
                      class="w-full text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                提交申请
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Modal } from 'flowbite'
import { ElMessage } from 'element-plus'
import {applyAuthor} from "@/api/frontend/user.js";
import {useUserStore} from "@/stores/user.js";
const userStore = useUserStore()
const userId = userStore.userInfo.userId || null

// 表单数据
const form = ref({
  userId: userId,
  name: '',
  phone: '',
  applyReason: '',
  email: '',
})

// 对话框实例
let modal = null

// 组件挂载时初始化对话框
onMounted(() => {
  const $targetEl = document.getElementById('apply-author-modal')
  modal = new Modal($targetEl, {
    placement: 'center',
    backdrop: 'dynamic',
    backdropClasses: 'bg-gray-900/50 dark:bg-gray-900/80 fixed inset-0 z-40',
    closable: true
  })
})

// 打开申请对话框
const openApplyModal = () => {
  if (modal) {
    modal.show()
  }
}

// 关闭申请对话框
const closeApplyModal = () => {
  if (modal) {
    modal.hide()
  }
}

// 提交申请
const submitApplication = () => {
  // 这里可以添加表单验证逻辑
  // if (!form.value.agreement) {
  //   ElMessage.warning('请先同意作者协议和隐私政策')
  //   return
  // }
  console.log(form.value,"form")
  // 这里添加提交申请的API调用
  applyAuthor(form.value).then(res => {
    if (res.success) {
      ElMessage.success('申请已提交，我们会尽快审核')
      closeApplyModal()
      resetForm()
    } else {
      ElMessage.error(res.message || '申请提交失败')
    }
  }).catch(err => {
    console.error('申请提交出错:', err)
    ElMessage.error('申请提交出错，请稍后重试')
  })
  closeApplyModal()
  resetForm()
}

// 重置表单
const resetForm = () => {
  form.value = {
    name: '',
    email: '',
    phone: '',
    reason: '',
  }
}
</script>

<style scoped>
/* 按钮悬停效果 */
button:hover {
  transform: translateY(-2px);
}
/* 竖向文字样式 */
.writing-vertical-rl {
  writing-mode: vertical-rl;
  text-orientation: upright;
  letter-spacing: 0.1em;
  font-size: 0.75rem;
  margin-top: 0.25rem;
}
</style>