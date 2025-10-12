import axios from "@/axios";

// 获取文章列表
export function getArticlePageList(data) {
    return axios.post("/article/list", data)
}

// 获取文章详情
export function getArticleDetail(data) {
    return axios.post("/article/detail", data)
}

export function collectArticle(data) {
    return axios.post("/article/collect", data)
}

export function cancelCollectArticle(data) {
    return axios.post("/article/cancelCollect", data)
}

export function findCollectList(data) {
    return axios.post("/article/collectList", data)
}
export function findArticlePageList(data) {
    return axios.post("/article/myList", data)
}