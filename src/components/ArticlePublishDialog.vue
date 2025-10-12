<template>
  <el-dialog v-model="dialogVisible" :fullscreen="true" :show-close="false" :close-on-press-escape="false">
    <template #header="{ close, titleId, titleClass }">
      <!-- 固钉组件，固钉到顶部 -->
      <el-affix :offset="20" style="width: 100%;">
        <!-- 指定 flex 布局， 高度为 10， 背景色为白色 -->
        <div class="flex h-10 bg-white">
          <!-- 字体加粗 -->
          <h4 class="font-bold">写文章</h4>
          <!-- 靠右对齐 -->
          <div class="ml-auto flex">
            <el-button @click="handleCancel">取消</el-button>
            <el-button type="primary" @click="handlePublish">
              <el-icon class="mr-1">
                <Promotion />
              </el-icon>
              发布
            </el-button>
          </div>
        </div>
      </el-affix>
    </template>
    <!-- label-position="top" 用于指定 label 元素在上面 -->
    <el-form :model="form" ref="publishArticleFormRef" label-position="top" size="large" :rules="rules">
      <el-form-item label="标题" prop="title">
        <el-input v-model="form.title" autocomplete="off" size="large" maxlength="40" show-word-limit clearable />
      </el-form-item>
      <el-form-item label="内容" prop="content">
        <!-- Markdown 编辑器 -->
        <MdEditor v-model="form.content" editorId="publishArticleEditor" @onUploadImg="onUploadImg" />
      </el-form-item>
      <el-form-item label="封面" prop="cover">
        <el-upload class="avatar-uploader" action="#" :on-change="handleCoverChange" :auto-upload="false"
                   :show-file-list="false">
          <img v-if="form.cover" :src="form.cover" class="avatar" />
          <el-icon v-else class="avatar-uploader-icon">
            <Plus />
          </el-icon>
        </el-upload>
      </el-form-item>
      <el-form-item label="摘要" prop="summary">
        <!-- :rows="3" 指定 textarea 默认显示 3 行 -->
        <el-input v-model="form.summary" :rows="3" type="textarea" placeholder="请输入文章摘要" />
      </el-form-item>
      <el-form-item label="分类" prop="categoryId">
        <el-select v-model="form.categoryId" clearable placeholder="---请选择---" size="large">
          <el-option v-for="item in categories" :key="item.value" :label="item.label" :value="item.value" />
        </el-select>
      </el-form-item>
      <el-form-item label="标签" prop="tags">
        <span class="w-60">
          <!-- 标签选择 -->
          <el-select v-model="form.tags" multiple filterable remote reserve-keyword placeholder="请输入文章标签"
                     remote-show-suffix allow-create default-first-option :remote-method="remoteMethod"
                     :loading="tagSelectLoading" size="large">
            <el-option v-for="item in tags" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </span>
      </el-form-item>
    </el-form>
  </el-dialog>
</template>

<script setup>
import { ref, reactive, defineProps, defineEmits, watch } from 'vue'
import { MdEditor } from 'md-editor-v3'
import 'md-editor-v3/lib/style.css'
import { Plus, Promotion } from '@element-plus/icons-vue'
import { uploadFile } from '@/api/admin/file'
import { searchTags } from '@/api/admin/tag'
import { showMessage } from '@/composables/utils'

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  categories: {
    type: Array,
    default: () => []
  },
  tags: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['update:visible', 'publish', 'cancel'])

// 对话框可见性
const dialogVisible = ref(false)

// 监听父组件传入的visible属性
watch(() => props.visible, (newVal) => {
  dialogVisible.value = newVal
})

// 监听对话框可见性变化，同步到父组件
watch(dialogVisible, (newVal) => {
  emit('update:visible', newVal)
})

// 发布文章表单引用
const publishArticleFormRef = ref(null)

// 表单对象
const form = reactive({
  id: null,
  title: '',
  content: '请输入内容',
  cover: '',
  categoryId: null,
  tags: [],
  summary: ""
})

// 表单校验规则
const rules = {
  title: [
    { required: true, message: '请输入文章标题', trigger: 'blur' },
    { min: 1, max: 40, message: '文章标题要求大于1个字符，小于40个字符', trigger: 'blur' },
  ],
  content: [{ required: true }],
  cover: [{ required: true }],
  categoryId: [{ required: true, message: '请选择文章分类', trigger: 'blur' }],
  tags: [{ required: true, message: '请选择文章标签', trigger: 'blur' }],
}

// 标签 select Loading 状态，默认不显示
const tagSelectLoading = ref(false)

// 根据用户输入的标签名称，远程模糊查询
const remoteMethod = (query) => {
  // 如果用户的查询关键词不为空
  if (query) {
    // 显示 loading
    tagSelectLoading.value = true
    // 调用标签模糊查询接口
    searchTags(query).then((e) => {
      if (e.success) {
        // 设置到 tags 变量中
        emit('update:tags', e.data)
      }
    }).finally(() => tagSelectLoading.value = false) // 隐藏 loading
  }
}

// 上传文章封面图片
const handleCoverChange = (file) => {
  // 表单对象
  let formData = new FormData()
  // 添加 file 字段，并将文件传入
  formData.append('file', file.raw)

  uploadFile(formData).then((e) => {
    // 响参失败，提示错误消息
    if (e.success == false) {
      let message = e.message
      showMessage(message, 'error')
      return
    }

    // 成功则设置表单对象中的封面链接，并提示上传成功
    form.cover = e.data.url
    showMessage('上传成功')
  }).catch(error => {
    console.error('上传失败:', error)
    showMessage('上传失败，请检查控制台', 'error')
  })
}

// 编辑器图片上传
const onUploadImg = async (files, callback) => {
  const res = await Promise.all(
      files.map((file) => {
        return new Promise((rev, rej) => {
          console.log('==> 编辑器开始上传文件...')
          let formData = new FormData()
          formData.append("file", file);
          uploadFile(formData).then((res) => {
            if (res.success) {
              rev(res.data.url)
            } else {
              rej(res.message)
            }
          }).catch(err => rej(err))
        })
      })
  )
  callback(res)
}

// 取消按钮点击事件
const handleCancel = () => {
  dialogVisible.value = false
  emit('cancel')
}

// 发布按钮点击事件
const handlePublish = () => {
  publishArticleFormRef.value.validate((valid) => {
    if (!valid) {
      return false
    }
    emit('publish', { ...form })
  })
}

// 重置表单
const resetForm = () => {
  form.id = null
  form.title = ''
  form.content = '请输入内容'
  form.cover = ''
  form.categoryId = null
  form.tags = []
  form.summary = ""
  if (publishArticleFormRef.value) {
    publishArticleFormRef.value.resetFields()
  }
}

// 暴露方法给父组件
defineExpose({
  resetForm
})
</script>

<style scoped>
.avatar-uploader .avatar {
  width: 178px;
  height: 178px;
  display: block;
}

.avatar-uploader .el-upload {
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
  border-color: var(--el-color-primary);
}

.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  text-align: center;
}
</style>