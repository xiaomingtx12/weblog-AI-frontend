const DEV_BASE_URL = "http://localhost:5173/api";
const PROD_BASE_URL = "http://luxiaoming.com/api";

export const chatAPI = {
  // 发送流式聊天消息
  async sendStreamMessage(data) {
    try {
      const url = new URL(`${PROD_BASE_URL}/ai/chat/stream/send`);
      // if (chatId) {
      //   url.searchParams.append("chatId", chatId);
      // }
      // 确保message参数被正确传递
      url.searchParams.append("message", data.message);
      
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: data.message,
          chatId: data.chatId,
          userId: data.userId,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.body.getReader();
    } catch (error) {
      console.error("API Error:", error);
      throw error;
    }
  },
  async sendGameStreamMessage(data, chatId) {
    try {
      const url = new URL(`${PROD_BASE_URL}/ai/game/stream/send`);
      if (chatId) {
        url.searchParams.append("chatId", chatId);
      }
      // 确保message参数被正确传递
      url.searchParams.append("message", data.message);
      
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: data.message,
          chatId: data.chatId,
          userId: data.userId,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return response.body.getReader();
    } catch (error) {
      console.error("API Error:", error);
      throw error;
    }
  },
  async sendRAGStreamMessage(data, chatId) {
    try {
      const url = new URL(`${PROD_BASE_URL}/ai/rag/stream/send`);
      if (chatId) {
        url.searchParams.append("chatId", chatId);
      }
      // 确保message参数被正确传递
      url.searchParams.append("message", data.message);

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: data.message,
          chatId: data.chatId,
          userId: data.userId,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.body.getReader();
    } catch (error) {
      console.error("API Error:", error);
      throw error;
    }
  },
};
