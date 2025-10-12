import { ref, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

export function usePersistedPagination(options = {}) {
    const route = useRoute()
    const router = useRouter()

    const {
        defaultPage = 1,
        defaultSize = 10,
        defaultTab, // 可选：需要记忆某个 tab 时传入默认值，如 'recommend'
        storage = window.sessionStorage,
    } = options

    const storageKey = 'pagination:' + (route.name || route.path)

    const current = ref(defaultPage)
    const size = ref(defaultSize)
    const tab = ref(defaultTab)

    const readSaved = () => {
        try {
            const raw = storage.getItem(storageKey)
            return raw ? JSON.parse(raw) : null
        } catch {
            return null
        }
    }

    const normalizeAndReplaceQuery = (q) => {
        const query = { ...q, page: current.value, size: size.value }
        if (defaultTab !== undefined) query.tab = tab.value
        router.replace({ query })
    }

    const load = () => {
        const q = route.query
        const saved = readSaved()

        current.value = Number(q.page) || saved?.page || defaultPage
        size.value = Number(q.size) || saved?.size || defaultSize
        if (defaultTab !== undefined) {
            tab.value = (q.tab ?? saved?.tab ?? defaultTab)
        }

        normalizeAndReplaceQuery(q) // 规范化 URL
    }

    const persist = () => {
        const payload = { page: current.value, size: size.value }
        if (defaultTab !== undefined) payload.tab = tab.value
        storage.setItem(storageKey, JSON.stringify(payload))
        normalizeAndReplaceQuery(route.query)
    }

    onMounted(load)

    // 数据变化 -> 同步到 URL 与 storage
    watch([current, size, tab], persist)

    // URL 变化（前进/后退）-> 同步到数据
    watch(() => route.query, (q) => {
        if (q.page !== undefined) current.value = Number(q.page) || defaultPage
        if (q.size !== undefined) size.value = Number(q.size) || defaultSize
        if (defaultTab !== undefined && q.tab !== undefined) tab.value = q.tab
    })

    const reset = () => {
        storage.removeItem(storageKey)
        current.value = defaultPage
        size.value = defaultSize
        if (defaultTab !== undefined) tab.value = defaultTab
        persist()
    }

    return { current, size, tab, load, reset }
}