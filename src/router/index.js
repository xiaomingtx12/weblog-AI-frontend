import Index from "@/pages/frontend/index.vue";
import Login from "@/pages/admin/login.vue";
import {createRouter, createWebHashHistory} from "vue-router";
import AdminIndex from "@/pages/admin/index.vue";
import Admin from "@/layouts/admin/admin.vue";
import AdminArticleList from "@/pages/admin/article-list.vue";
import AdminCategoryList from "@/pages/admin/category-list.vue";
import AdminTagList from "@/pages/admin/tag-list.vue";
import AdminWikiList from "@/pages/admin/wiki-list.vue";
import AdminBlogSetting from "@/pages/admin/blog-setting.vue";
import ArchiveList from "@/pages/frontend/archive-list.vue";
import CategoryList from "@/pages/frontend/category-list.vue";
import CategoryArticleList from "@/pages/frontend/category-article-list.vue";
import TagArticleList from "@/pages/frontend/tag-article-list.vue";
import TagList from "@/pages/frontend/tag-list.vue";
import ArticleDetail from "@/pages/frontend/article-detail.vue";
import NotFound from "@/pages/frontend/404.vue";
import WikiList from "@/pages/frontend/wiki-list.vue";
import WikiDetail from "@/pages/frontend/wiki-detail.vue";
import AiHubList from "@/pages/frontend/ai-hub-list.vue";
import AiHubChat from "@/pages/frontend/ai-hub-chat.vue";
import AiHubPdf from "@/pages/frontend/ai-hub-pdf.vue";
import AiGameInterviewChat from "@/pages/frontend/ai-hub-interview.vue";
import Register from "@/pages/admin/register.vue";
import AdminUserList from "@/pages/admin/user-list.vue";
import userCenter from "@/pages/frontend/user-center.vue";
import AdminCommentList from '@/pages/admin/comment-list.vue'
import AdminApplyList from "@/pages/admin/author-list.vue";

// 统一在这里声明所有路由
const routes = [
    {
        path: "/", // 路由地址
        component: Index, // 对应组件
        meta: {
            // meta 信息
            title: "Weblog 首页", // 页面标题
        },
    },
    {
        path: "/login",
        component: Login,
        meta: {
            title: "Weblog 登录",
        },
    },
    {
        path: "/register",
        component: Register,
        meta: {
            title: "Weblog 注册",
        },
    },
    {
        path: "/admin", // 后台首页
        component: Admin,
        // 使用到 admin.vue 布局的，都需要放置在其子路由下面
        children: [
            {
                path: "/admin/index",
                component: AdminIndex,
                meta: {
                    title: "仪表盘",
                },
            },
            {
                path: "/admin/article/list",
                component: AdminArticleList,
                meta: {
                    title: "文章管理",
                },
            },
            {
                path: "/admin/category/list",
                component: AdminCategoryList,
                meta: {
                    title: "分类管理",
                },
            },
            {
                path: "/admin/tag/list",
                component: AdminTagList,
                meta: {
                    title: "标签管理",
                },
            },
            {
                path: "/admin/blog/setting",
                component: AdminBlogSetting,
                meta: {
                    title: "博客设置",
                },
            },
            {
                path: "/admin/wiki/list",
                component: AdminWikiList,
                meta: {
                    title: '知识库管理'
                }
            },
            {
                path: "/admin/user/list",
                component: AdminUserList,
                meta: {
                    title: "用户管理",
                },
            },
            {
                path: "/admin/comment/list",
                component: AdminCommentList,
                meta: {
                    title: '评论管理'
                }
            },
            {
                path: "/admin/apply/list",
                component: AdminApplyList,
                meta: {
                    title: '作者申请'
                }
            },
        ],
    },
    {
        path: "/archive/list", // 归档页
        component: ArchiveList,
        meta: {
            // meta 信息
            title: "Weblog 归档页",
        },
    },
    {
        path: "/category/list", // 分类页
        component: CategoryList,
        meta: {
            // meta 信息
            title: "Weblog 分类页",
        },
    },
    {
        path: "/category/article/list", // 分类文章页
        component: CategoryArticleList,
        meta: {
            // meta 信息
            title: "Weblog 分类文章页",
        },
    },
    {
        path: "/tag/list", // 标签列表页
        component: TagList,
        meta: {
            // meta 信息
            title: "Weblog 标签列表页",
        },
    },
    {
        path: "/tag/article/list",
        component: TagArticleList,
        meta: {
            title: "Weblog 标签文章页",
        },
    },
    {
        path: "/article/:articleId", // 文章详情页
        component: ArticleDetail,
        meta: {
            // meta 信息
            title: "Weblog 详情页",
        },
    },
    {
        path: "/:pathMatch(.*)*",
        name: "NotFound",
        component: NotFound,
        meta: {
            title: "404 页",
        },
    },
    {
        path: "/wiki/list", // 知识库
        component: WikiList,
        meta: {
            title: "知识库",
        },
    },
    {
        path: "/wiki/:wikiId", // 知识库详情页
        component: WikiDetail,
        meta: {
            title: "知识库详情",
        },
    },
    {
        path: "/AiHub/list",
        component: AiHubList,
        meta: {
            title: "AI 研究馆",
        },
    },
    {
        path: "/AiHub/chat",
        component: AiHubChat,
        meta: {
            title: "AI 聊天助手",
        },
    },
    {
        path: "/AiHub/gameChat",
        component: AiGameInterviewChat,
        meta: {
            title: "AI 模拟面试官游戏",
        },
    },
    {
        path: "/AiHub/chatPdf",
        component: AiHubPdf,
        meta: {
            title: "AI PDF助手",
        }
    },
    {
      path: '/user/:userId',
      name: 'UserCenter',
      component: () => import('@/pages/frontend/user-center.vue'),
      meta: {
        title: '个人中心'
      }
    }
];

// 创建路由
const router = createRouter({
    // 指定路由的历史管理方式，hash 模式指的是 URL 的路径是通过 hash 符号（#）进行标识
    history: createWebHashHistory(),
    // routes: routes 的缩写
    routes,
    // 每次切换路由后，页面滚动到顶部
    scrollBehavior() {
        return {top: 0};
    },
});
// ES6 模块导出语句，它用于将 router 对象导出，以便其他文件可以导入和使用这个对象
export default router;
