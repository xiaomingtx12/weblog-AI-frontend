import axios from "@/axios";

// 获取作者申请分页数据
export function getAuthorPageList(data) {
    return axios.post("/admin/author/list", data)
}
// 删除作者申请
export function deleteAuthorApply(id) {
    return axios.post("/admin/author/delete", {id})
}
// 审核作者申请
export function examineAuthorApply(data) {
    return axios.post("/admin/author/examine", data)
}