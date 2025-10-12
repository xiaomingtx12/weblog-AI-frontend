import axios from "@/axios";

// 关注用户
export function followUser(data) {
    return axios.post('/relation/follow', data)
}

// 取消关注
export function unfollowUser(data) {
    return axios.post('/relation/unfollow', data)
}

// 获取关注列表
export function findFollowingList(data) {
    return axios.post('/relation/following/list', data)
}

// 获取粉丝列表
export function findFansList(data) {
    return axios.post('/relation/fans/list', data)
}