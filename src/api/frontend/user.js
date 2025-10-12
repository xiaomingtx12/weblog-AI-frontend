import axios from "@/axios";


// 用户信息修改
export function updateUserInfo(data) {
    return axios.post('/user/update', data)
}
//上传用户头像文件  可以复用上传文件的接口
export function uploadAvatar(data) {
    return axios.post('/user/file/upload', data)
}
// 获取用户个人中心信息
export function findUserProfile(data) {
    return axios.post('/user/profile', data)
}
//获取用户个人信息通过id
export function findUserInfo(data) {
    return axios.post('/user/findUserById', data)
}
//申请成为作者
export function applyAuthor(data) {
    return axios.post('/user/apply',data)
}

//获取作者排行榜
export function getAuthorRank(data){
    return axios.post('/user/authorRank',data)
}