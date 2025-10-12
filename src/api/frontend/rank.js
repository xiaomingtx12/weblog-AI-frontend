import axios from "@/axios";

// 获取文章榜单
export function listArticleRank(data) {
    return axios.post("/rank/article", data)
}
// 获取作者榜单
export function listAuthorRank(data) {
    return axios.post("/rank/author", data)
}