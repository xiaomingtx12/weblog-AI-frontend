import axios from "@/axios";

// 登录接口
export function login(username, password) {
    return axios.post("/login", {username, password})
}
// 获取登录用户信息
export function getUserInfo() {
    return axios.post("/admin/user/info")
}

// 修改用户密码
export function updateAdminPassword(data) {
    return axios.post("/admin/user/password/update", data)
}

//注册接口
export function register(username, password) {
    return axios.post("/admin/user/register", {username, password})
}
//修改用户身份
export function updateUserRole(data) {
    return axios.post("/admin/user/role/update", data)
}
//管理员删除用户
export function deleteUser(data) {
    return axios.post("/admin/user/delete", data)
}
// 获取用户分页列表
export function getUserList(data) {
    return axios.post("/admin/user/list", data)
}


// 生成二维码
export function generateQrCode() {
    return axios.post("/admin/user/wechat/qrcode/generate")
}

// 检查二维码状态
export function checkQrCodeStatus(data) {
    return axios.post("/admin/user/wechat/qrcode/check", data)
}