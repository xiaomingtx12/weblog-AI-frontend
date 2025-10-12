import axios from "@/axios";

const BASE_URL = "/ai/interview";

// 发送面试消息
export function sendInterviewMessage(data) {
  return axios.post(`${BASE_URL}/send`, {
    interviewId: data.interviewId,
    message: data.message
  });
}

// 创建新面试
export function createNewInterview(position) {
  return axios.post(`${BASE_URL}/new`, {
    position: position
  });
}

// 删除面试
export function deleteInterview(interviewId) {
  return axios.post(`${BASE_URL}/delete`, {
    interviewId: interviewId
  });
}

// 获取面试历史列表
export function getInterviewHistory() {
  return axios.post(`${BASE_URL}/history`);
}

// 获取面试消息
export function getInterviewMessages(interviewId) {
  return axios.post(`${BASE_URL}/messages`, {
    interviewId: interviewId
  });
}

// 结束面试
export function endInterview(interviewId) {
  return axios.post(`${BASE_URL}/end`, {
    interviewId: interviewId
  });
}

// 流式发送面试消息
export async function sendInterviewStreamMessage(data, interviewId) {
  try {
    const response = await fetch(`${BASE_URL}/stream/send`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: data.message,
        interviewId: interviewId || data.interviewId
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
}