import nprogress from "nprogress"

// 消息提示
export function showMessage(message = '提示内容', type = 'success', customClass = '',duration = 1000) {
    return ElMessage({
        type: type,
        message,
        customClass,
        duration
    })
}

// 显示页面加载 Loading
export function showPageLoading() {
    nprogress.start()
}

// 隐藏页面加载 Loading
export function hidePageLoading() {
    nprogress.done()
}

// 弹出确认框
export function showModel(content = '提示内容', type = 'warning', title = '') {
    return ElMessageBox.confirm(
        content,
        title,
        {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type,
        }
    )
}

// 格式化日期数组
export function formatDate(dateArray) {
    if (!dateArray || dateArray.length < 2) return ''

    const [year, month, day, hour, minute, second] = dateArray

    if (day !== undefined) {
        // 年月日格式
        let result = `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`

        // 如果有时分秒，则添加时间部分
        if (hour !== undefined && minute !== undefined && second !== undefined) {
            result += ` ${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}:${second.toString().padStart(2, '0')}`
        }

        return result
    } else {
        // 年月格式
        return `${year}-${month.toString().padStart(2, '0')}`
    }
}
