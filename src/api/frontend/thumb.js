import axios from "@/axios";

// 点赞
export function doThumb(data) {
    return axios.post('/thumb/do', data)
}

// 取消点赞
export function undoThumb(data) {
    return axios.post('/thumb/undo', data)
}

// 获取点赞列表
export function findThumbList(data) {
    return axios.post('/thumb/list', data)
}