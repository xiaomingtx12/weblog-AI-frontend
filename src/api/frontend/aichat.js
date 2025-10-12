import axios from "@/axios";

const BASE_URL = "/ai/chat";
// export async function sendStreamMessage(data, chatId) {
//     try {
//       const url = new URL(`${BASE_URL}/ai/chat/stream/send`);
//     //   if (chatId) {
//     //     url.searchParams.append("chatId", chatId);
//     //   }
//       // 确保message参数被正确传递
//     //   url.searchParams.append("message", data.message);
      
//       const response = await fetch(url, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           message: data.message,
//           chatId: chatId || data.chatId  // 优先使用参数中的chatId
//         }),
//       });

//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }

//       return response.body.getReader();
//     } catch (error) {
//       console.error("API Error:", error);
//       throw error;
//     }
//   }

// 发送消息
export function sendMessage(data) {
  return axios.post(`${BASE_URL}/send`, {
    message: data.message,
    chatId: data.chatId,
  });
}


// 新建对话
export function createNewChat(data) {
  return axios.post(`${BASE_URL}/new`, data, {
    headers: {
      'Content-Type': 'application/json',
    }
  });
}

// 删除对话
export function deleteChat(chatId) {
  return axios.post(`${BASE_URL}/delete`, {
    chatId: chatId,
  });
}

// 获取对话历史列表
export function getChatHistory(userId) {
  return axios.post(`${BASE_URL}/history`, {userId});
}

// 获取对话消息
export function getChatMessages(chatId) {
  return axios.post(`${BASE_URL}/messages`, {
    chatId: chatId,
  });
}
