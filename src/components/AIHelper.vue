<template>
  <!-- AI助手按钮 - 竖直展示 -->
  <div v-if="!showAIHelper" class="fixed bottom-24 right-20 z-50">
    <button @click="toggleAIHelper"
            class="relative flex flex-col items-center bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 rounded-full border-2 shadow-lg transition-all duration-300 hover:shadow-xl group p-3 border border-gray-200 dark:border-gray-700">
      <div class="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mb-2">
        <svg class="w-6 h-6 text-blue-600 dark:text-blue-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      </div>
      <span class="text-sm font-medium">AI</span>
      <span class="text-sm font-medium">助</span>
      <span class="text-sm font-medium">手</span>
      <span v-if="hasNewMessage" class="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">1</span>
    </button>
  </div>

  <!-- AI助手对话框 -->
  <div v-if="showAIHelper" class="fixed bottom-24 right-6 w-80 md:w-96 bg-white dark:bg-gray-800 rounded-lg shadow-xl z-40 border border-gray-200 dark:border-gray-700 transition-all duration-300 transform" :class="showAIHelper ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'">
    <!-- 对话框头部 -->
    <div class="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
      <div class="flex items-center">
        <div class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-2">
          <svg class="w-5 h-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
        <h3 class="text-lg font-medium text-gray-900 dark:text-white">{{ title }}</h3>
      </div>

      <div class="flex space-x-2">
        <!-- 新增全屏图标 -->
        <button @click="goToFullScreen(activeChatId)" class="text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400">
          <svg class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 4h-4m4 0l-5-5" />
          </svg>
        </button>
        <button @click="toggleAIHelper" class="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300">
          <svg class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <!-- 对话内容区域 -->
    <div class="p-4 h-80 overflow-y-auto" ref="messagesContainer">
      <!-- 欢迎消息 -->
      <div class="flex mb-4">
        <div class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-2 flex-shrink-0">
          <svg class="w-5 h-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
        <div class="bg-gray-100 dark:bg-gray-700 rounded-lg p-3 max-w-[85%]">
          <p class="text-gray-800 dark:text-gray-200">{{ welcomeMessage }}</p>
        </div>
      </div>

      <!-- 提示消息 -->
      <div class="flex mb-4">
        <div class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-2 flex-shrink-0">
          <svg class="w-5 h-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
        <div class="bg-gray-100 dark:bg-gray-700 rounded-lg p-3 max-w-[85%]">
          <p class="text-gray-800 dark:text-gray-200">你可以试着问我：</p>
          <div class="mt-2">
            <div v-for="(suggestion, index) in suggestions" :key="index" class="flex items-center mb-2">
              <span class="text-sm text-gray-700 dark:text-gray-300 cursor-pointer hover:text-blue-500" @click="usePrompt(suggestion)">{{ suggestion }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 聊天消息 -->
      <div v-for="message in messages" :key="message.messageId" class="group">
        <div class="max-w-4xl mx-auto flex space-x-4">
          <!-- 头像 -->
          <div :class="[
            'flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center',
            message.role === 'user' ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600',
          ]">
            <svg v-if="message.role === 'user'" class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <svg v-else class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <!-- 消息内容 -->
          <div class="flex-1 min-w-0">
            <div v-html="message.message" v-if="message.role === 'assistant'" :class="[
              'message-content whitespace-pre-wrap p-4 rounded-lg',
              message.role === 'user' ? 'bg-blue-50 dark:bg-blue-900/30' : 'bg-white dark:bg-gray-800 shadow-sm',
            ]"></div>
            <div v-else :class="[
              'message-content whitespace-pre-wrap p-4 rounded-lg',
              message.role === 'user' ? 'bg-blue-50 dark:bg-blue-900/30' : 'bg-white dark:bg-gray-800 shadow-sm',
            ]">
              {{ message.message }}
            </div>
            <!-- 时间 -->
            <div class="message-time text-xs text-gray-400 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
              {{ formatTime(message.createTime) }}
            </div>
          </div>
        </div>
      </div>

      <!-- 加载中状态 -->
      <div v-if="sending" class="flex mb-4">
        <div class="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-2 flex-shrink-0">
          <svg class="w-5 h-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
        <div class="bg-gray-100 dark:bg-gray-700 rounded-lg p-3 max-w-[85%]">
          <div class="flex space-x-2">
            <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
            <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.2s"></div>
            <div class="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style="animation-delay: 0.4s"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- 输入区域 -->
    <div class="p-4 border-t border-gray-200 dark:border-gray-700">
      <div class="relative">
        <input
            v-model="inputMessage"
            @keyup.enter="handleStreamSendMessage"
            type="text"
            class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            placeholder="请输入相关问题..."
            :disabled="sending"
        >
        <button
            @click="handleStreamSendMessage"
            class="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
            :disabled="sending || !inputMessage.trim()"
        >
          <svg class="w-6 h-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </button>
      </div>
      <div class="flex justify-between items-center mt-2 text-xs text-gray-500 dark:text-gray-400">
        <div>
          <span>{{ poweredBy }}</span>
        </div>
        <div class="flex space-x-4">
          <button @click="clearChat" class="hover:text-blue-600 dark:hover:text-blue-400">清空对话</button>
          <button @click="downloadChat" class="hover:text-blue-600 dark:hover:text-blue-400">下载对话</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, nextTick, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { chatAPI } from '@/api/frontend/ai'
import { showMessage } from '@/composables/utils'
import {createNewChat, getChatMessages} from "@/api/frontend/aichat.js";
import { useRouter } from 'vue-router' // 导入路由
// 获取路由实例
const router = useRouter()
import {useUserStore} from "@/stores/user.js";
const userStore = useUserStore()
const userId = userStore.userInfo.userId || null


// 跳转到全屏聊天页面
const goToFullScreen = (chatId) => {
  router.push({
    path: '/AiHub/chat',
    query: { chatId: chatId }
  })

}
// 加载对话消息
const loadChatMessages = async (chatId) => {
  loading.value = true;
  try {
    const res = await getChatMessages(chatId);
    if (res.success == true) {
      messages.value = res.data;
      scrollToBottom(); // 加载历史消息后滚动
    }
  } catch (error) {
    showMessage("加载消息失败", "error");
  } finally {
    loading.value = false;
  }
};
// 组件属性
const props = defineProps({
  title: {
    type: String,
    default: 'AI 助手小明'
  },
  welcomeMessage: {
    type: String,
    default: '你好，我是 AI 助手小明，有什么可以帮到你的吗？'
  },
  suggestions: {
    type: Array,
    default: () => [
      '请帮我生成一个快速排序算法',
      '解释一下Vue的响应式原理',
      '如何优化网站性能？'
    ]
  },
  poweredBy: {
    type: String,
    default: 'Powered by AI小明'
  }
})

// 组件事件
const emit = defineEmits(['send-message', 'clear-chat', 'download-chat'])

// 状态变量
const showAIHelper = ref(false)
const hasNewMessage = ref(false)
const messagesContainer = ref(null)

// 数据状态 - 按照ai-hub-chat.vue的方式定义
const chatList = ref([])
const messages = ref([])
const activeChatId = ref(null)
const inputMessage = ref("")
const loading = ref(false)
const sending = ref(false)
const fileInput = ref(null)

// 切换AI助手显示状态
const toggleAIHelper = () => {
  showAIHelper.value = !showAIHelper.value
  if (showAIHelper.value) {
    hasNewMessage.value = false
    // 初始化聊天
    if (!activeChatId.value) {
      handleNewChat()
    }
  }
}

// 创建新聊天
const handleNewChat = async () => {
  try {
    // 这里可以调用API创建新聊天，或者使用本地临时ID,新对话不传id，后端会生成
    // activeChatId.value = Date.now().toString()
    const title = `新对话`
    // 调用API创建新聊天
    const res = await createNewChat({title, userId});

    if (res.success == true) {
      activeChatId.value = res.data.chatId;
    }
    const newChat = {
      chatId: activeChatId.value,
      title: '新对话',
      lastMessage: '',
      lastMessageTime: new Date().toISOString()
    }
    chatList.value.unshift(newChat)
    messages.value = []
  } catch (error) {
    console.error('创建新聊天失败:', error)
    showMessage('创建新聊天失败', 'error')
  }
}

// 使用提示词
const usePrompt = (prompt) => {
  inputMessage.value = prompt
  handleStreamSendMessage()
}

// 格式化时间
const formatTime = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
}

// 滚动到底部
const scrollToBottom = () => {
  nextTick(() => {
    if (messagesContainer.value) {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
    }
  })
}

// 处理流式响应
const processStreamResponse = async (reader, callback) => {
  const decoder = new TextDecoder("utf-8")
  let accumulatedContent = ""
  while (true) {
    const { done, value } = await reader.read()
    if (done) break

    const chunk = decoder.decode(value)
    accumulatedContent += chunk
    callback(accumulatedContent)
  }
}

// 发送消息（流式）
const handleStreamSendMessage = async () => {
  if (!inputMessage.value.trim() || !activeChatId.value || sending.value)
    return;
  sending.value = true;

  // 创建用户消息
  const userMessage = {
    messageId: Date.now(),
    message: inputMessage.value,
    role: "user",
    createTime: new Date().toISOString(),
  };
  messages.value.push(userMessage);

  // 创建AI消息占位
  const aiMessage = {
    messageId: Date.now() + 1,
    message: "",
    role: "assistant",
    createTime: new Date().toISOString(),
  };
  messages.value.push(aiMessage);

  const messageContent = inputMessage.value;
  inputMessage.value = "";

  try {
    // 获取流数据读取器
    const reader = await chatAPI.sendStreamMessage({
      message: messageContent,
      chatId: activeChatId.value,
      userId
    });

    // 用封装的函数处理流响应
    await processStreamResponse(reader, (content) => {
      aiMessage.message = content;
      messages.value = [...messages.value]; // 强制触发响应更新
      scrollToBottom(); // 滚动到底部
    });

    // 更新对话最后消息
    const currentChat = chatList.value.find(
        (c) => c.chatId === activeChatId.value
    );

    if (currentChat) {
      currentChat.lastMessage = messageContent;
      currentChat.lastMessageTime = new Date().toISOString();
    }
  } catch (error) {
    console.error("发送消息失败:", error);
    // 出错时移除AI消息
    messages.value = messages.value.filter(
        (m) => m.messageId !== aiMessage.messageId
    );
    showMessage("发送消息失败", "error");
  } finally {
    sending.value = false;
  }
};

// 清空对话
const clearChat = () => {
  messages.value = []
  showMessage('对话已清空', 'success')
  emit('clear-chat')
}

// 下载对话
const downloadChat = () => {
  if (messages.value.length === 0) {
    showMessage('没有对话内容可下载', 'warning')
    return
  }

  const chatContent = messages.value.map(msg => {
    const role = msg.role === 'user' ? '用户' : 'AI助手'
    const time = formatTime(msg.createTime)
    return `${role} (${time}):\n${msg.message}\n\n`
  }).join('')

  const blob = new Blob([chatContent], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `AI对话记录_${new Date().toISOString().slice(0, 10)}.txt`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)

  showMessage('对话记录已下载', 'success')
  emit('download-chat')
}

// 初始化
onMounted(() => {
  // 可以在这里初始化聊天历史等
})
</script>