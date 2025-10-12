<template>
  <Header></Header>
  <main class="flex flex-1 h-[calc(100vh-64px)] bg-gray-50 dark:bg-gray-900">
    <!-- 面试准备界面 -->
    <div
      v-if="!isGameStarted"
      class="flex-1 flex flex-col items-center justify-center p-4"
    >
      <div
        class="w-full max-w-md p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg"
        @keyup.enter="startInterview"
      >
        <h2
          class="text-2xl font-bold text-center mb-6 text-gray-800 dark:text-white"
        >
          AI模拟面试官
        </h2>

        <div class="mb-6">
          <label
            class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            应聘职位
          </label>
          <el-input
            v-model="position"
            placeholder="请输入应聘职位(如:前端开发工程师)"
            clearable
            class="custom-input"
          />
          <p class="text-xs text-gray-500 dark:text-gray-400 mt-2">
            不填写将随机分配技术岗位
          </p>
        </div>

        <div class="mb-8">
          <label
            class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
          >
            面试难度
          </label>
          <el-select
            v-model="difficulty"
            class="w-full custom-select"
            popper-class="custom-select-dropdown"
          >
            <el-option label="初级" value="初级" />
            <el-option label="中级" value="中级" />
            <el-option label="高级" value="高级" />
          </el-select>
        </div>

        <el-button
          type="primary"
          class="w-full h-12 rounded-lg"
          @click="startInterview"
          :loading="starting"
        >
          开始面试
        </el-button>
      </div>
    </div>

    <!-- 面试界面 -->
    <div v-else class="flex-1 flex flex-col">
      <!-- 面试进度条 -->
      <div
        class="p-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
      >
        <div class="max-w-4xl mx-auto">
          <div class="flex items-center justify-between mb-2">
            <span class="text-sm font-medium text-gray-700 dark:text-gray-300">
            面试职位: {{ position  }}
            </span>
            <span class="text-sm font-medium text-gray-700 dark:text-gray-300">
              面试难度: {{ difficulty }}
            </span>
            <span class="text-sm font-medium text-gray-800 dark:text-white">
              {{ score }}%
            </span>
          </div>
          <div class="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
            <div
              class="h-2.5 rounded-full transition-all duration-500"
              :class="{
                'bg-red-500': score < 30,
                'bg-yellow-500': score >= 30 && score < 70,
                'bg-green-500': score >= 70,
              }"
              :style="{ width: `${score}%` }"
            ></div>
          </div>
        </div>
      </div>

      <!-- 消息列表 -->
      <div
        class="flex-grow overflow-y-auto p-4 space-y-4"
        ref="messagesContainer"
      >
        <div v-for="(message, index) in messages" :key="index" class="group">
          <div class="max-w-4xl mx-auto flex space-x-3">
            <!-- 头像 -->
            <div
              :class="[
                'flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center shadow-sm',
                message.role === 'user'
                  ? 'bg-blue-100 text-blue-600'
                  : 'bg-purple-100 text-purple-600',
              ]"
            >
              <el-icon v-if="message.role === 'user'"><User /></el-icon>
              <el-icon v-else><MagicStick /></el-icon>
            </div>

            <!-- 消息内容 -->
            <div
              :class="[
                'message-content whitespace-pre-wrap p-4 rounded-lg',
                message.role === 'user'
                  ? 'bg-blue-50 dark:bg-blue-900/30'
                  : 'bg-white dark:bg-gray-800 shadow-sm',
              ]"
            >
              {{ message.message }}
              
            </div>
          </div>
        </div>
      </div>

      <!-- 输入区域 -->
      <div
        v-if="!isInterviewOver"
        class="border-t border-gray-200 dark:border-gray-700 p-4 bg-white dark:bg-gray-800 sticky bottom-0"
      >
        <div class="max-w-4xl mx-auto">
          <div class="flex items-center space-x-2">
            <el-input
              v-model="inputMessage"
              placeholder="回答面试官的问题..."
              class="flex-1 custom-input"
              @keyup.enter="handleStreamSendMessage"
            />

            <el-button
              type="primary"
              @keyup.enter="handleStreamSendMessage"
              @click="handleStreamSendMessage"
              :disabled="!inputMessage.trim() || sending"
              :loading="sending"
              class="h-11 px-4"
            >
              发送
            </el-button>
          </div>
        </div>
      </div>

      <!-- 面试结束面板 -->
      <div
        v-if="isInterviewOver"
        class="border-t border-gray-200 dark:border-gray-700 p-6 bg-white dark:bg-gray-800"
      >
        <div class="max-w-4xl mx-auto text-center">
          <h3 class="text-2xl font-bold mb-4">
            {{
              score >= 100
                ? "🎉 恭喜通过模拟面试!"
                : score <= 0
                ? "很遗憾，模拟面试未通过"
                : "模拟面试已完成"
            }}
          </h3>

          <div class="mb-6">
            <p
              class="text-lg"
              :class="{
                'text-green-600 dark:text-green-400': score >= 100,
                'text-red-600 dark:text-red-400': score <= 0,
              }"
            >
              {{
                score >= 100
                  ? "你太棒了！你将在不久后收到一份100k的offer！"
                  : score <= 0
                  ? "很遗憾，你目前的表现不符合本岗位要求，下去沉淀一下"
                  : "面试已完成"
              }}
            </p>
            <p v-if="score <= 0" class="text-gray-600 dark:text-gray-300 mt-2">
              建议你继续沉淀技术，期待下次面试能看到更好的表现！
            </p>
          </div>

          <p class="mb-6">最终得分: {{ score }}%</p>
          <el-button type="primary" @click="resetInterview">
            重新开始
          </el-button>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, onMounted, nextTick } from "vue";
import { User, MagicStick } from "@element-plus/icons-vue";
import Header from "@/layouts/frontend/components/Header.vue";
import { chatAPI } from "@/api/frontend/ai";
import { showMessage } from "@/composables/utils";
import { getChatHistory } from "@/api/frontend/aichat";
import {useUserStore} from "@/stores/user.js";
const userStore = useUserStore()
const userId = userStore.userInfo.userId || null
//不传默认 生成 技术岗位列表
const techPositions = [
  "前端开发工程师",
  "Java后端工程师",
  "Python开发工程师",
  "全栈工程师",
  "数据工程师",
  "测试工程师",
  "DevOps工程师",
];

// 数据状态
const position = ref("");
const difficulty = ref("中级");
const isGameStarted = ref(false);
const isInterviewOver = ref(false);
const score = ref(20); // 初始20分
const messages = ref([]);
const inputMessage = ref("");
const sending = ref(false);
const starting = ref(false);
const messagesContainer = ref(null);
const activeChatId = ref(null);
const chatList = ref([]);

// 新增函数：处理流式响应
const processStreamResponse = async (reader, callback) => {
  const decoder = new TextDecoder("utf-8");
  let accumulatedContent = "";
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    const chunk = decoder.decode(value);
    accumulatedContent += chunk;
    callback(accumulatedContent);
  }
};

//因为没有传会话ID，所以会创建一个新值
//创建新值之后，用这个新值去传递给handleStreamSendMessage，就是新建一个对话，并在这个对话中去处理的过程
//从哪里获得呢？
//从getChatHistory获得

// 开始面试（流式）
const startInterview = async () => {
  starting.value = true;
  try {
    const interviewPosition =
      position.value.trim() ||
      techPositions[Math.floor(Math.random() * techPositions.length)];

    // 获取流式响应
    const reader = await chatAPI.sendGameStreamMessage({
      message: `开始${interviewPosition}的${difficulty.value}级别面试`,
      chatId: activeChatId.value, // 确保传递了chatId
      userId
    });

    //从后端获取对话列表，并且把最新的对话的id赋值给activeChatId，也就是后端新建立的对话的id
    //这样后续的对话中就是在新建的id中进行的
    let res = await getChatHistory(userId);
    if (res.success == true) {
      chatList.value = res.data;
      if (chatList.value.length > 0) {
        activeChatId.value = chatList.value[0].chatId;
      }
    }
    //接口请求的时候，已经判断过了，所以这里不需要再判断
    // if (!response.ok) {
    //   throw new Error(`HTTP error! status: ${response.status}`);
    // }

    isGameStarted.value = true;

    // 获取流式响应
    // const reader = response.body.getReader();
    // 创建AI消息占位
    let aiMessage = {
      messageId: Date.now() + 1,
      message: "",
      role: "assistant",
      createTime: new Date().toISOString(),
    };
    messages.value.push(aiMessage);

    // 使用封装后的函数处理流
    await processStreamResponse(reader, (content) => {
      aiMessage.message = content;
      messages.value = [...messages.value];
      scrollToBottom();
    });
  } catch (error) {
    console.error("开始面试失败:", error);
    showMessage("开始面试失败", "error");
  } finally {
    starting.value = false;
  }
};

const handleStreamSendMessage = async () => {
  console.log('发送按钮点击', {
    inputMessage: inputMessage.value.trim(),
    activeChatId: activeChatId.value,
    sending: sending.value
  });
  if (!inputMessage.value.trim() || !activeChatId.value || sending.value)
    return;
  console.log("clicked")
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
    const reader = await chatAPI.sendGameStreamMessage({
      message: messageContent,
      chatId: activeChatId.value,
      userId
    });

    const decoder = new TextDecoder("utf-8");
    let accumulatedContent = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value, { stream: true });
      accumulatedContent += chunk;

      // 解析得分和当前分数
      const scoreMatch = accumulatedContent.match(/得分：\s*(-?\d+)/);
      const currentScoreMatch =
        accumulatedContent.match(/当前分数：\s*(\d+)\/100/);

      if (scoreMatch && currentScoreMatch) {
        const newScore = parseInt(currentScoreMatch[1]);
        score.value = newScore;

        // 检查分数是否达到结束条件
        if (newScore <= 0 || newScore >= 100) {
          isInterviewOver.value = true;
        }
      }

      // 更新AI消息内容
      aiMessage.message = accumulatedContent;
      messages.value = [...messages.value];
      scrollToBottom();
    }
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
    messages.value = messages.value.filter(
      (m) => m.messageId !== aiMessage.messageId
    );
    showMessage("发送消息失败", "error");
  } finally {
    sending.value = false;
  }
};

// 重置面试
const resetInterview = () => {
  isGameStarted.value = false;
  isInterviewOver.value = false;
  score.value = 20;
  messages.value = [];
  inputMessage.value = "";
};

// 滚动到底部
const scrollToBottom = () => {
  nextTick(() => {
    if (messagesContainer.value) {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight;
    }
  });
};

// onMounted(async () => {
//   await loadChatHistory();
//     //给const activeChatId = ref(null);赋予初始化值
//     //从chatList.value中获取最后一个chatId
//     //这里赋值不上，因为loadChatHistory，chatList.value是异步的，所以需要在loadChatHistory中赋值

//     // if (chatList.value.length > 0) {
//     //   activeChatId.value = chatList.value[0].chatId;
//     // }
//     // alert(activeChatId.value,"------")
// });
</script>

<style scoped>
/* 自定义输入框样式 */
.custom-input {
  --el-input-border-radius: 0.5rem;
  --el-input-bg-color: theme("colors.white");
  --el-input-border-color: theme("colors.gray.200");
  --el-input-hover-border-color: theme("colors.blue.500");
  --el-input-focus-border-color: theme("colors.blue.500");
}

.dark .custom-input {
  --el-input-bg-color: theme("colors.gray.700");
  --el-input-border-color: theme("colors.gray.600");
  --el-input-text-color: theme("colors.gray.200");
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 自定义滚动条 */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 3px;
}

::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 3px;
}

.dark ::-webkit-scrollbar-track {
  background: #374151;
}

.dark ::-webkit-scrollbar-thumb {
  background: #6b7280;
}

/* 进度条动画 */
.progress-bar {
  transition: width 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

/* 评分反馈动画 */
.feedback-animation {
  animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 消息内容样式 */
.message-content {
  transition: all 0.3s ease;
  animation: fadeIn 0.3s ease-out;
}
</style>
