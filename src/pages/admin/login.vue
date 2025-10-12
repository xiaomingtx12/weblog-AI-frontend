<template>
  <!-- 使用 grid 网格布局，并指定列数为 2，高度占满全屏 -->
  <div class="grid grid-cols-2 h-screen">
    <!-- 默认先适配移动端，占两列，order 用于指定排列顺序，md 用于适配非移动端（PC 端）；背景色为黑色 -->
    <div class="col-span-2 order-2 p-10 md:col-span-1 md:order-1 bg-slate-900">
      <!-- 指定为 flex 布局，并设置为屏幕垂直水平居中，高度为 100% -->
      <div
          class="flex justify-center items-center h-full flex-col animate__animated animate__bounceInLeft animate__fast">
        <h2 class="font-bold text-4xl mb-7 text-white">Weblog 博客登录</h2>
        <p class="text-white">一款由 Spring Boot + Mybaits Plus + Vue 3.2 + Vite 4 开发的前后端分离博客。</p>
        <!-- 指定图片宽度为父级元素的 1/2 -->
        <img src="@/assets/developer.png" class="w-1/2">
      </div>
    </div>
    <div class="flex flex-col col-span-2 order-1 md:col-span-1 md:order-2 bg-white dark:bg-gray-800">
      <!-- 白天黑夜开关 -->
      <!-- <SwitchTheme class="ml-auto mr-5 mt-5"/> -->
      <div
          class="flex justify-center items-center h-full flex-col animate__animated animate__bounceInRight animate__fast">
        <h1 class="font-bold text-4xl mb-5 dark:text-white">欢迎回来</h1>

        <!-- 登录方式切换标签 -->
        <!--        <div class="mb-7 w-5/6 md:w-2/5">-->
        <!--          <div class="flex border-b border-gray-200 dark:border-gray-700">-->
        <!--            <button @click="activeTab = 'password'"-->
        <!--                    :class="[activeTab === 'password' ? 'text-blue-600 border-blue-600 dark:text-blue-500 dark:border-blue-500' : 'text-gray-500 border-transparent hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300']"-->
        <!--                    class="flex-1 py-2 px-4 text-center border-b-2 font-medium text-sm">-->
        <!--              账号密码登录-->
        <!--            </button>-->
        <!--&lt;!&ndash;            <button @click="activeTab = 'qrcode'; initQrCode()"&ndash;&gt;-->
        <!--&lt;!&ndash;                    :class="[activeTab === 'qrcode' ? 'text-blue-600 border-blue-600 dark:text-blue-500 dark:border-blue-500' : 'text-gray-500 border-transparent hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300']"&ndash;&gt;-->
        <!--&lt;!&ndash;                    class="flex-1 py-2 px-4 text-center border-b-2 font-medium text-sm">&ndash;&gt;-->
        <!--&lt;!&ndash;              二维码登录&ndash;&gt;-->
        <!--&lt;!&ndash;            </button>&ndash;&gt;-->
        <!--          </div>-->
        <!--        </div>-->

        <!-- 账号密码登录表单 -->
        <div v-if="activeTab === 'password'" class="w-5/6 md:w-2/5">
          <el-form ref="formRef" :rules="rules" :model="form" @keyup.enter="onSubmit">
            <el-form-item prop="username">
              <!-- 输入框组件 -->
              <el-input size="large" v-model="form.username" placeholder="请输入用户名" :prefix-icon="User"
                        clearable/>
            </el-form-item>
            <el-form-item prop="password">
              <!-- 密码框组件 -->
              <el-input size="large" type="password" v-model="form.password" placeholder="请输入密码"
                        :prefix-icon="Lock" clearable show-password/>
            </el-form-item>
            <el-form-item>
              <!-- 登录按钮，宽度设置为 100% -->
              <el-button class="w-full mt-2" size="large" :loading="loading" type="primary"
                         @click="onSubmit">登录
              </el-button>
            </el-form-item>
            <el-form-item>
              <div class="text-sm text-gray-500 w-full text-center">
                没有账号？<a class="text-blue-500 hover:underline cursor-pointer"
                            @click="router.push('/register')">立即注册</a>
              </div>
            </el-form-item>
          </el-form>
        </div>

        <!-- 二维码登录 -->
        <!--        <div v-if="activeTab === 'qrcode'" class="w-5/6 md:w-2/5 flex flex-col items-center">-->
        <!--          <div class="mb-4 text-center text-gray-500 dark:text-gray-400 text-sm">-->
        <!--            <p>请使用微信扫描二维码登录</p>-->
        <!--          </div>-->

        <!--          <div class="relative">-->
        <!--            &lt;!&ndash; 二维码图片容器 &ndash;&gt;-->
        <!--            <div class="border p-4 rounded-lg bg-white">-->
        <!--              &lt;!&ndash; 显示二维码图片或加载中状态 &ndash;&gt;-->
        <!--              <div v-if="qrCodeLoading" class="w-64 h-64 flex items-center justify-center">-->
        <!--                <el-icon class="animate-spin text-gray-400">-->
        <!--                  <Loading/>-->
        <!--                </el-icon>-->
        <!--              </div>-->
        <!--              <div v-else-if="qrCodeUrl" class="w-64 h-64 flex items-center justify-center">-->
        <!--                &lt;!&ndash; 显示二维码图片 &ndash;&gt;-->
        <!--                <img :src="qrCodeUrl" alt="登录二维码" class="w-full h-full"/>-->
        <!--              </div>-->
        <!--              <div v-else class="w-64 h-64 flex items-center justify-center text-gray-400">-->
        <!--                <p>获取二维码失败</p>-->
        <!--              </div>-->
        <!--            </div>-->

        <!--            &lt;!&ndash; 二维码状态遮罩 &ndash;&gt;-->
        <!--            <div v-if="qrCodeStatus === 'EXPIRED'"-->
        <!--                 class="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-lg">-->
        <!--              <div class="text-white text-center">-->
        <!--                <p class="mb-2">二维码已过期</p>-->
        <!--                <el-button type="primary" size="small" @click="refreshQrCode">刷新二维码</el-button>-->
        <!--              </div>-->
        <!--            </div>-->

        <!--            &lt;!&ndash; 已扫描状态遮罩 &ndash;&gt;-->
        <!--            <div v-if="qrCodeStatus === 'SCANNED'"-->
        <!--                 class="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-lg">-->
        <!--              <div class="text-white text-center">-->
        <!--                <p class="mb-2">已扫描，请在微信上确认登录</p>-->
        <!--              </div>-->
        <!--            </div>-->

        <!--            &lt;!&ndash; 已取消状态遮罩 &ndash;&gt;-->
        <!--            <div v-if="qrCodeStatus === 'CANCELED'"-->
        <!--                 class="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-lg">-->
        <!--              <div class="text-white text-center">-->
        <!--                <p class="mb-2">已取消登录</p>-->
        <!--                <el-button type="primary" size="small" @click="refreshQrCode">刷新二维码</el-button>-->
        <!--              </div>-->
        <!--            </div>-->
        <!--            &lt;!&ndash; 添加显示ticket码的区域 &ndash;&gt;-->
        <!--            <div v-if="qrCodeId && qrCodeStatus === 'WAITING'" class="mt-3 text-center">-->
        <!--              <p class="text-sm text-gray-500">请扫码后，在公众号中回复以下验证码：</p>-->
        <!--              <p class="text-lg font-bold text-blue-600 mt-1">{{ verificationCode }}</p>-->
        <!--            </div>-->
        <!--          </div>-->

        <!--          <div class="mt-4 text-center text-gray-500 dark:text-gray-400 text-sm">-->
        <!--            <p>打开 <span class="font-medium text-blue-600 dark:text-blue-500">微信</span> 扫一扫关注公众号</p>-->
        <!--            <p class="mt-1">然后在公众号中回复验证码完成登录</p>-->
        <!--          </div>-->

        <!--          <div class="mt-6">-->
        <!--            <el-button type="default" @click="refreshQrCode">刷新二维码</el-button>-->
        <!--          </div>-->
        <!--        </div>-->
      </div>
    </div>
  </div>
</template>

<script setup>
import {User, Lock, Loading} from "@element-plus/icons-vue";
import {login, generateQrCode, checkQrCodeStatus} from "@/api/admin/user";
import {ref, reactive, onMounted, onBeforeUnmount, watch} from "vue";
import {useRouter} from "vue-router";
import {showMessage} from '@/composables/utils';
import {setToken} from "@/composables/cookie";
import {useUserStore} from '@/stores/user'

const userStore = useUserStore()
// 当前激活的登录方式标签
const activeTab = ref('password')

// 二维码相关状态
const qrCodeId = ref('') // 二维码ID/场景ID
const qrCodeUrl = ref('') // 二维码图片URL
const qrCodeStatus = ref('WAITING') // 二维码状态：WAITING, SCANNED, CONFIRMED, CANCELED, EXPIRED
const qrCodeLoading = ref(false) // 二维码加载状态
const qrCodeCheckTimer = ref(null) // 检查二维码状态的定时器
const verificationCode = ref('') // 验证码


//定义响应式的表单对象
const form = reactive({
  username: "",
  password: "",
});
const router = useRouter();
// 表单引用
const formRef = ref(null)
// 表单验证规则
const rules = {
  username: [
    {
      required: true,
      message: '用户名不能为空',
      trigger: 'blur'
    }
  ],
  password: [
    {
      required: true,
      message: '密码不能为空',
      trigger: 'blur',
    },
  ]
}
// 登录按钮加载
const loading = ref(false)
// 登录
const onSubmit = () => {
  formRef.value.validate((valid) => {
    if (!valid) {
      return false
    }
    loading.value = true
    login(form.username, form.password).then(res => {
      if (res.success) {
        // 登录成功
        showMessage("登录成功")
        // 保存token和用户信息
        setToken(res.data.token)
        userStore.setUserInfo({
          username: form.username,
        })
        // 跳转到后台首页
        router.push("/")

      } else {
        // 获取服务端返回的错误消息
        let message = res.message
        // 提示消息
        showMessage(message, 'error')
      }

    }).finally(() => {
      loading.value = false
    })
  })
}

// 初始化二维码
const initQrCode = () => {
  // 在 initQrCode 函数中添加加载状态检查,可以防止在已经开始加载二维码的情况下再次调用。
  if (activeTab.value === 'qrcode' && !qrCodeUrl.value && !qrCodeLoading.value) {
    refreshQrCode()
  }
}

// 刷新二维码
const refreshQrCode = () => {
  qrCodeLoading.value = true
  qrCodeUrl.value = ''
  qrCodeStatus.value = 'WAITING'

  // 清除之前的定时器
  if (qrCodeCheckTimer.value) {
    clearInterval(qrCodeCheckTimer.value)
  }

  // 调用后端接口获取二维码
  generateQrCode().then(res => {
    if (res.success) {
      qrCodeId.value = res.data.ticket // 使用ticket作为验证码
      qrCodeUrl.value = res.data.qrcodeUrl
      verificationCode.value = res.data.verificationCode // 使用ticket作为验证码
      // 开始轮询检查二维码状态
      startCheckQrCodeStatus()
    } else {
      showMessage("获取二维码失败", "error")
    }
  }).catch(err => {
    console.error("获取二维码出错:", err)
    showMessage("获取二维码失败", "error")
  }).finally(() => {
    qrCodeLoading.value = false
  })
}

// 开始检查二维码状态
const startCheckQrCodeStatus = () => {
  // 清除之前的定时器
  if (qrCodeCheckTimer.value) {
    clearInterval(qrCodeCheckTimer.value)
  }

  // 设置定时器，每3秒检查一次二维码状态
  qrCodeCheckTimer.value = setInterval(() => {
    if (!qrCodeId.value) return

    checkQrCodeStatus({
      qrCodeId: qrCodeId.value
    }).then(res => {
      if (res.code === 0) {
        const data = res.data

        // 更新二维码状态
        if (typeof data === 'string') {
          qrCodeStatus.value = data
        } else if (data && data.status) {
          qrCodeStatus.value = data.status

          // 如果已确认登录，处理登录成功逻辑
          if (data.status === 'CONFIRMED' && data.token) {
            // 清除定时器
            clearInterval(qrCodeCheckTimer.value)

            // 保存token和用户信息
            setToken(data.token)
            userStore.setUserInfo({username: data.username})

            // 提示登录成功
            showMessage("登录成功")

            // 跳转到后台首页
            router.push("/admin")
          }
        }

        // 如果二维码已过期，停止轮询
        if (qrCodeStatus.value === 'EXPIRED') {
          clearInterval(qrCodeCheckTimer.value)
        }
      }
    }).catch(err => {
      console.error("检查二维码状态出错:", err)
    })
  }, 3000)
}

// 监听标签切换
watch(activeTab, (newVal) => {
  if (newVal === 'qrcode') {
    initQrCode()
  } else {
    // 切换到其他标签时，清除定时器
    if (qrCodeCheckTimer.value) {
      clearInterval(qrCodeCheckTimer.value)
    }
  }
})

// 组件挂载时初始化
onMounted(() => {
  if (activeTab.value === 'qrcode') {
    initQrCode()
  }
})

// 组件卸载前清理
onBeforeUnmount(() => {
  if (qrCodeCheckTimer.value) {
    clearInterval(qrCodeCheckTimer.value)
  }
})
</script>