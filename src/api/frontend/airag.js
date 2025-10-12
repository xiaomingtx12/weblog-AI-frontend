import axios from "@/axios";

const BASE_URL = "/ai/rag";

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
export function getChatHistory(data) {
  return axios.post(`${BASE_URL}/history`,data);
}

// 获取对话消息
export function getChatMessages(chatId) {
  return axios.post(`${BASE_URL}/messages`, {
    chatId: chatId,
  });
}
//上传文件
export function uploadFile(file,chatId) {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('chatId', chatId);
  return axios.post(`${BASE_URL}/upload`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
      'Accept': 'application/json'
    }
  })
}