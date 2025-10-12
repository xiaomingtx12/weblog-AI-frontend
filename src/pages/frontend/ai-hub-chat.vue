<template>
  <Header></Header>

  <main class="flex flex-1 h-[calc(100vh-64px)]">
    <!-- 左侧边栏 - 对话历史 -->
    <div
        class="w-80 border-r border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 overflow-y-auto"
    >
      <!-- // 标题和新建对话按钮 -->
      <div class="p-4 border-b border-gray-200 dark:border-gray-700">
        <el-button type="primary" class="w-full" @click="handleNewChat">
          <!-- <el-icon class="mr-2"><Plus /></el-icon> -->
          <el-icon class="mr-2">
            <ChatRound/>
          </el-icon>
          开启新对话
        </el-button>
      </div>
      <!-- // 对话列表 -->
      <div class="p-4">
        <el-skeleton :loading="loading" animated>
          <template #template>
            <div class="space-y-4">
              <el-skeleton-item variant="text" class="w-full"/>
              <el-skeleton-item variant="text" class="w-3/4"/>
              <el-skeleton-item variant="text" class="w-full"/>
              <el-skeleton-item variant="text" class="w-2/3"/>
            </div>
          </template>
          <template #default>
            <div class="space-y-2">
              <div
                  v-for="chat in chatList"
                  :key="chat.chatId"
                  @click="switchChat(chat.chatId)"
                  :class="[
                  'p-3 rounded-lg cursor-pointer transition-all',
                  activeChatId === chat.chatId
                    ? 'bg-blue-50 dark:bg-blue-900/20'
                    : 'hover:bg-gray-100 dark:hover:bg-gray-700',
                ]"
              >
                <div class="flex justify-between items-start">
                  <div class="flex-1 min-w-0">
                    <h4
                        class="font-medium text-gray-800 dark:text-gray-200 truncate"
                    >
                      {{ chat.title }}
                    </h4>
                    <p
                        class="text-sm text-gray-500 dark:text-gray-400 mt-1 truncate"
                    >
                      {{ chat.lastMessage || "暂无消息" }}
                    </p>
                  </div>
                  <el-popconfirm
                      title="确定删除此对话吗？"
                      @confirm="handleDeleteChat(chat.chatId)"
                  >
                    <template #reference>
                      <el-button
                          type="danger"
                          size="small"
                          text
                          @click.stop
                          class="!text-gray-400 hover:!text-red-500"
                      >
                        <el-icon>
                          <Delete/>
                        </el-icon>
                      </el-button>
                    </template>
                  </el-popconfirm>
                </div>
              </div>
            </div>
          </template>
        </el-skeleton>
      </div>
    </div>

    <!-- 右侧主聊天区 -->
    <div class="flex-1 flex flex-col bg-gray-50 dark:bg-gray-900">
      <!-- 空状态 -->
      <div
          v-if="!activeChatId"
          class="flex-1 flex flex-col items-center justify-center text-gray-500 dark:text-gray-400"
      >
        <!-- <el-icon class="text-6xl mb-4"><ChatRound /></el-icon> -->
        <el-button type="primary" class="mb-2" @click="handleNewChat">
          <!-- <el-icon class="mr-2"><Plus /></el-icon> -->
          <el-icon class="mr-2">
            <ChatRound/>
          </el-icon>
          开启对话
        </el-button>
        <p class="text-lg mb-2">你的搭子AI小明已上线，快来开启对话吧</p>

        <p class="text-sm">&nbsp;&nbsp;&nbsp;试试这些功能：</p>
        <div class="mt-4 grid grid-cols-2 gap-3 max-w-md">
          <div
              v-for="(suggestion, index) in suggestions"
              :key="index"
              class="bg-white dark:bg-gray-800 p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-blue-500 transition-colors cursor-pointer"
          >
            <div class="font-medium text-gray-800 dark:text-gray-200">
              {{ suggestion.title }}
            </div>
            <div class="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {{ suggestion.desc }}
            </div>
          </div>
        </div>
      </div>
      <!-- 聊天内容 -->
      <div v-else class="flex flex-col h-[calc(100vh-64px)]">
        <!-- 消息列表 -->
        <div
            class="flex-grow overflow-y-auto p-4 space-y-6"
            ref="messagesContainer"
        >
          <div
              v-for="message in messages"
              :key="message.messageId"
              class="group"
          >
            <div class="max-w-4xl mx-auto flex space-x-4">
              <!-- // 头像 -->
              <div
                  :class="[
                  'flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center',
                  message.role === 'user'
                    ? 'bg-blue-100 text-blue-600'
                    : 'bg-purple-100 text-purple-600',
                ]"
              >
                <el-icon v-if="message.role === 'user'">
                  <User/>
                </el-icon>
                <el-icon v-else>
                  <MagicStick/>
                </el-icon>
              </div>
              <!-- // 消息内容 -->
              <div class="flex-1 min-w-0">
                <div
                    v-html="message.message"
                    v-if="message.role === 'assistant'"
                    :class="[
                    'message-content whitespace-pre-wrap p-4 rounded-lg',
                    message.role === 'user'
                      ? 'bg-blue-50 dark:bg-blue-900/30'
                      : 'bg-white dark:bg-gray-800 shadow-sm',
                  ]"
                ></div>
                <div
                    v-else
                    :class="[
                    'message-content whitespace-pre-wrap p-4 rounded-lg',
                    message.role === 'user'
                      ? 'bg-blue-50 dark:bg-blue-900/30'
                      : 'bg-white dark:bg-gray-800 shadow-sm',
                  ]"
                >
                  {{ message.message }}
                </div>
                <!-- 时间 -->
                <div
                    class="message-time text-xs text-gray-400 mt-2 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  {{ formatTime(message.createTime) }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 输入区域 -->
        <div
            class="border-t border-gray-200 dark:border-gray-700 p-4 bg-white dark:bg-gray-800 sticky bottom-0"
        >
          <div class="max-w-4xl mx-auto">
            <div class="flex items-center space-x-2">
              <input
                  v-model="inputMessage"
                  @keyup.enter="handleStreamSendMessage"
                  placeholder="给小明发送消息吧"
                  class="flex-1 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
              <el-button
                  type="primary"
                  :disabled="!inputMessage.trim()"
                  @click="handleStreamSendMessage"
                  class="!px-4 !py-3"
              >
                <el-icon class="mr-1">
                  <Promotion/>
                </el-icon>
                发送
              </el-button>
            </div>
            <div
                class="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center"
            >
              对话内容由AI生成，请谨慎辨别
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
  <!-- <Footer></Footer> -->
</template>

<script setup>
import {ref, onMounted, nextTick} from "vue";
import {
  sendMessage,
  createNewChat,
  deleteChat,
  getChatHistory,
  getChatMessages,
} from "@/api/frontend/aichat";
import {chatAPI} from "@/api/frontend/ai";
import {showMessage} from "@/composables/utils";
import Header from "@/layouts/frontend/components/Header.vue";
import Footer from "@/layouts/frontend/components/Footer.vue";
import {
  Plus,
  Delete,
  ChatRound,
  User,
  MagicStick,
  Promotion,
} from "@element-plus/icons-vue";
import {useRoute} from 'vue-router';
import {useUserStore} from "@/stores/user.js";

const userStore = useUserStore()
const userId = userStore.userInfo.userId || null
// 数据状态
const chatList = ref([]);
const messages = ref([]);
const activeChatId = ref(null);
const inputMessage = ref("");
const loading = ref(false);
const sending = ref(false);
const fileInput = ref(null);
const messagesContainer = ref(null);
// 建议功能列表
const suggestions = ref([
  {title: "代码解释", desc: "解释这段代码的功能"},
  {title: "文章润色", desc: "帮我优化这篇文章"},
  {title: "翻译", desc: "将这段文字翻译成英文"},
  {title: "总结", desc: "总结这篇文章的主要内容"},
]);

// 获取当前路由对象
const route = useRoute();
//发送消息

// 新增函数：处理流式响应
const processStreamResponse = async (reader, callback) => {
  const decoder = new TextDecoder("utf-8");
  let accumulatedContent = "";
  while (true) {
    const {done, value} = await reader.read();
    if (done) break;

    const chunk = decoder.decode(value);
    accumulatedContent += chunk;
    callback(accumulatedContent);
  }
};

// 发送消息（流式）
// 发送流式消息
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
    const reader = await chatAPI.sendStreamMessage(
        {
          message: messageContent,
          chatId: activeChatId.value, // 确保传递了chatId
          userId
        }
    );

    //用封装的函数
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

// 滚动到底部函数
const scrollToBottom = () => {
  nextTick(() => {
    if (messagesContainer.value) {
      messagesContainer.value.scrollTo({
        top: messagesContainer.value.scrollHeight,
        behavior: "smooth",
      });
    }
  });
};

// 加载对话历史
const loadChatHistory = async () => {
  loading.value = true;
  try {
    const res = await getChatHistory(userId);
    if (res.success == true) {
      chatList.value = res.data;
    }
  } catch (error) {
    showMessage("加载对话历史失败", "error");
  } finally {
    loading.value = false;
  }
};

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

// 切换对话
const switchChat = (chatId) => {
  activeChatId.value = chatId;
  loadChatMessages(chatId).then(() => {
    scrollToBottom(); // 切换对话后滚动
  });
};

// 新建对话
const handleNewChat = async () => {
  try {
    const title = `新对话`
    const res = await createNewChat({title, userId});
    if (res.success == true) {
      await loadChatHistory();
      switchChat(res.data.chatId);
      showMessage("对话创建成功");
    }
  } catch (error) {
    showMessage("创建对话失败", "error");
  }
};

// 删除对话
const handleDeleteChat = async (chatId) => {
  try {
    const res = await deleteChat(chatId);
    if (res.success == true) {
      await loadChatHistory();
      if (activeChatId.value === chatId) {
        activeChatId.value = null;
        messages.value = [];
      }
      showMessage("对话已删除");
    }
  } catch (error) {
    showMessage("删除对话失败", "error");
  }
};

// 修改格式化时间函数
const formatTime = (timeArray) => {
  if (!timeArray || !Array.isArray(timeArray) || timeArray.length < 6) {
    return "未知时间";
  }

  try {
    // 数组格式: [年, 月, 日, 时, 分, 秒]
    const [year, month, day, hour, minute, second] = timeArray;
    const date = new Date(year, month - 1, day, hour, minute, second);

    if (isNaN(date.getTime())) {
      return "无效时间";
    }

    // 格式化为本地时间字符串，例如: "2025/5/11 18:39:07"
    // return `${year}/${month}/${day} ${hour}:${minute.toString().padStart(2, '0')}:${second.toString().padStart(2, '0')}`;

    // 或者使用更友好的格式
    return date.toLocaleString();
  } catch (e) {
    console.error("时间格式化错误:", e);
    return "时间错误";
  }
};

// 初始化加载
onMounted(() => {
  loadChatHistory();
  // 检查URL中是否有chatId参数
  const chatIdFromQuery = route.query.chatId;
  if (chatIdFromQuery) {
    // 如果有chatId参数，则切换到该对话
    switchChat(chatIdFromQuery);
  }
});
</script>

<style scoped>
/* 优化消息容器样式 */
.overflow-y-auto {
  scroll-behavior: smooth;
  overscroll-behavior: contain;
}

/* 添加消息加载动画 */
.message-content {
  transition: all 0.3s ease;
}

/* 自定义滚动条样式 */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #555;
}

.dark ::-webkit-scrollbar-track {
  background: #374151;
}

.dark ::-webkit-scrollbar-thumb {
  background: #6b7280;
}

.dark ::-webkit-scrollbar-thumb:hover {
  background: #9ca3af;
}
</style>
