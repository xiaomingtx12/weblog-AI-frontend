<template>
  <div>
    <!-- 查询条件卡片 -->
    <el-card shadow="never" class="mb-5">
      <div class="flex items-center">
        <el-text>用户名称</el-text>
        <div class="ml-3 w-52 mr-5">
          <el-input v-model="searchUsername" placeholder="请输入（模糊查询）"/>
        </div>
        <el-text>创建日期</el-text>
        <div class="ml-3 w-30 mr-5">
          <el-date-picker
              v-model="pickDate"
              type="daterange"
              range-separator="至"
              start-placeholder="开始时间"
              end-placeholder="结束时间"
              :shortcuts="shortcuts"
              size="default"
              @change="datepickerChange"
          />
        </div>

        <el-button type="primary" class="ml-3" :icon="Search" @click="getTableData">查询</el-button>
        <el-button class="ml-3" :icon="RefreshRight" @click="reset">重置</el-button>
      </div>
    </el-card>

    <!-- 用户列表卡片 -->
    <el-card shadow="never">
      <!-- 用户表格 -->
      <el-table :data="tableData" border stripe style="width: 100%" v-loading="tableLoading">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="nickname" label="用户名" width="180" />
        <el-table-column prop="username" label="用户账号" width="180" />
        <el-table-column prop="avatar" label="头像" width="120">
          <template #default="scope">
            <el-image
                style="width: 50px; height: 50px; border-radius: 50%"
                :src="scope.row.avatar"
                :preview-src-list="[scope.row.avatar]"
                fit="cover"
                preview-teleported
            />
          </template>
        </el-table-column>
        <el-table-column prop="role" label="角色" width="180" >
          <template #default="scope">
            <el-tag v-if="scope.row.role === 'ROLE_ADMIN'" type="danger">管理员</el-tag>
            <el-tag v-else-if="scope.row.role === 'ROLE_AUTHOR'" type="warning">作者</el-tag>
            <el-tag v-else>普通用户</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="180">
          <template #default="scope">
            {{ formatDate(scope.row.createTime) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="280">
          <template #default="scope">
            <el-button size="small"  @click="handleEditRole(scope.row)">
              <el-icon class="mr-1">
                <Edit />
              </el-icon>
              修改角色
            </el-button>
            <el-button size="small" type="danger" @click="handleDelete(scope.row)">
              <el-icon class="mr-1">
                <Delete />
              </el-icon>
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 添加修改角色对话框 -->
      <el-dialog v-model="roleDialogVisible" title="修改用户角色" width="30%">
        <el-form :model="roleForm" label-width="80px">
          <el-form-item label="用户名">
            <el-input v-model="roleForm.nickname" disabled />
          </el-form-item>
          <el-form-item label="角色">
            <el-select v-model="roleForm.role" placeholder="请选择角色">
              <el-option label="管理员" value="ROLE_ADMIN" />
              <el-option label="作者" value="ROLE_AUTHOR" />
              <el-option label="普通用户" value="ROLE_VISITOR" />
            </el-select>
          </el-form-item>
        </el-form>
        <template #footer>
          <el-button @click="roleDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="submitRoleChange">确认</el-button>
        </template>
      </el-dialog>
      <!-- 分页 -->
      <div class="mt-10 flex justify-center">
        <el-pagination
            v-model:current-page="current"
            v-model:page-size="size"
            :page-sizes="[10, 20, 50]"
            :small="false"
            :background="true"
            layout="total, sizes, prev, pager, next, jumper"
            :total="total"
            @size-change="handleSizeChange"
            @current-change="getTableData"
        />
      </div>
    </el-card>

  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { Search, RefreshRight, Delete ,Edit } from '@element-plus/icons-vue'
import { getUserList, updateUserRole, deleteUser } from '@/api/admin/user'
import {formatDate, showMessage, showModel} from '@/composables/utils'
import moment from 'moment'

// 表格数据
const tableData = ref([])
const tableLoading = ref(false)
const current = ref(1)
const size = ref(10)
const total = ref(0)
const searchUsername = ref('')
const pickDate = ref('')
const isEditMode = ref(false)

// 查询条件：开始结束时间
const startDate = reactive({})
const endDate = reactive({})

// 日期选择快捷方式
const shortcuts = [
  {
    text: '最近一周',
    value: () => {
      const end = new Date()
      const start = new Date()
      start.setTime(start.getTime() - 3600 * 1000 * 24 * 7)
      return [start, end]
    },
  },
  {
    text: '最近一个月',
    value: () => {
      const end = new Date()
      const start = new Date()
      start.setTime(start.getTime() - 3600 * 1000 * 24 * 30)
      return [start, end]
    },
  },
  {
    text: '最近三个月',
    value: () => {
      const end = new Date()
      const start = new Date()
      start.setTime(start.getTime() - 3600 * 1000 * 24 * 90)
      return [start, end]
    },
  }
]


// 表单数据
const form = reactive({
  id: null,
  username: '',
  password: '',
  role: ''
})

// 获取表格数据
function getTableData() {
  tableLoading.value = true
  getUserList({
    current: current.value,
    size: size.value,
    nickname: searchUsername.value,
    startDate: startDate.value,
    endDate: endDate.value
  }).then(res => {
    if (res.success) {
      tableData.value = res.data
      current.value = res.current
      size.value = res.size
      total.value = res.total
    }
  }).finally(() => {
    tableLoading.value = false
  })
}

// 日期选择变化
function datepickerChange(e) {
  startDate.value = moment(e[0]).format('YYYY-MM-DD')
  endDate.value = moment(e[1]).format('YYYY-MM-DD')
}

// 重置查询条件
function reset() {
  searchUsername.value = ''
  pickDate.value = ''
  startDate.value = ''
  endDate.value = ''
  getTableData()
}





// 删除用户
function handleDelete(row) {
  showModel(`确定要删除用户 ${row.username} 吗？`).then(() => {
    deleteUser({ username: row.username }).then(res => {
      if (res.success) {
        showMessage('删除成功')
        getTableData()
      } else {
        showMessage(res.message || '删除失败', 'error')
      }
    })
  })
}
// 修改角色相关
const roleDialogVisible = ref(false)
const roleForm = reactive({
  id: null,
  nickname: '',
  role: ''
})

// 修改角色按钮点击事件
function handleEditRole(row) {
  roleForm.id = row.id
  roleForm.username = row.username
  roleForm.nickname = row.nickname
  roleForm.role = row.role
  roleDialogVisible.value = true
}

// 提交角色修改
function submitRoleChange() {
  // console.log('提交角色修改:', roleForm) // 调试用
  if (!roleForm.role) {
    showMessage('请选择角色', 'error')
    return
  }
  updateUserRole({
    username: roleForm.username,
    userRole: roleForm.role
  }).then(res => {
    if (res.success) {
      showMessage('角色修改成功')
      roleDialogVisible.value = false
      getTableData() // 刷新表格数据
    } else {
      showMessage(res.message || '修改失败', 'error')
    }
  })
}

// 初始化获取数据
getTableData()

</script>