<template>
  <div>
    <!-- 表头分页查询条件， shadow="never" 指定 card 卡片组件没有阴影 -->
    <el-card shadow="never" class="mb-5">
      <!-- flex 布局，内容垂直居中 -->
      <div class="flex items-center">
        <el-text>用户昵称</el-text>
        <div class="ml-3 w-52 mr-5">
          <el-input v-model="searchNickname" placeholder="请输入（模糊查询）" clearable/>
        </div>

        <el-text>创建日期</el-text>
        <div class="ml-3 w-30 mr-5">
          <!-- 日期选择组件（区间选择） -->
          <el-date-picker v-model="pickDate" type="daterange" range-separator="至" start-placeholder="开始时间"
                          end-placeholder="结束时间" size="default" :shortcuts="shortcuts" @change="datepickerChange"/>
        </div>

        <el-text>状态</el-text>
        <div class="ml-3 w-30 mr-5 w-[150px]">
          <el-select v-model="status" placeholder="---请选择---">
            <el-option v-for="item in statusOptions" :key="item.value" :label="item.label"
                       :value="item.value"/>
          </el-select>
        </div>

        <el-button type="primary" class="ml-3" :icon="Search" @click="getTableData">查询</el-button>
        <el-button class="ml-3" :icon="RefreshRight" @click="reset">重置</el-button>
      </div>
    </el-card>

    <el-card shadow="never">
      <!-- 分页列表 -->
      <el-table :data="tableData" border stripe v-loading="tableLoading" table-layout="auto">
        <el-table-column type="index" label="序号" width="60"/>
        <!--        <el-table-column prop="avatar" label="头像" width="60">-->
        <!--          <template #default="scope">-->
        <!--            <el-avatar :size="40" :src="scope.row.avatar"/>-->
        <!--          </template>-->
        <!--        </el-table-column>-->
        <el-table-column prop="name" label="姓名"/>
        <el-table-column prop="userId" label="用户id"/>
        <el-table-column prop="phone" label="手机号"/>
        <el-table-column prop="email" label="邮箱"/>
        <el-table-column prop="applyReason" label="申请理由"/>
        <el-table-column prop="createTime" label="申请时间" width="180">
          <template #default="scope">
            {{ formatDate(scope.row.createTime) }}
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态">
          <template #default="scope">
            <el-tag type="warning" v-if="scope.row.status == 0">待审核</el-tag>
            <el-tag type="success" v-else-if="scope.row.status == 1">已通过</el-tag>
            <el-tag type="danger" v-else-if="scope.row.status == 2">已拒绝</el-tag>
          </template>
        </el-table-column>
        <el-table-column fixed="right" label="操作" width="150">
          <template #default="scope">
            <el-tooltip class="box-item" effect="dark" content="详情" placement="bottom">
              <el-button size="small" :icon="Tickets" circle @click="showDetailDialog(scope.row)">
              </el-button>
            </el-tooltip>
            <el-tooltip v-if="scope.row.status == 0" class="box-item" effect="dark" content="审核"
                        placement="bottom">
              <el-button size="small" :icon="Edit" circle @click="showEditDetailDialog(scope.row)">
              </el-button>
            </el-tooltip>
            <el-tooltip class="box-item" effect="dark" content="删除" placement="bottom">
              <el-button type="danger" size="small" :icon="Delete" @click="deleteAuthorApplySubmit(scope.row)"
                         circle>
              </el-button>
            </el-tooltip>

          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <div class="mt-10 flex justify-center">
        <el-pagination v-model:current-page="current" v-model:page-size="size" :page-sizes="[10, 20, 50]"
                       :small="false" :background="true" layout="total, sizes, prev, pager, next, jumper" :total="total"
                       @size-change="handleSizeChange" @current-change="getTableData"/>
      </div>

    </el-card>
    <!-- 查看申请详情 -->
    <el-dialog v-model="detailDialogVisible" title="申请详情" width="700">
      <el-form :model="authorDetail" label-width="auto">
        <el-form-item label="姓名">
          <el-input v-model="authorDetail.name" disabled/>
        </el-form-item>
        <el-form-item label="邮箱">
          <el-input v-model="authorDetail.email" disabled/>
        </el-form-item>
        <el-form-item label="申请理由">
          <el-input type="textarea" v-model="authorDetail.applyReason" disabled/>
        </el-form-item>
        <el-form-item label="申请时间">
          <el-input v-model="authorDetail.createTime" disabled/>
        </el-form-item>
        <el-form-item label="状态">
          <el-tag type="warning" v-if="authorDetail.status == 0">待审核</el-tag>
          <el-tag type="success" v-else-if="authorDetail.status == 1">已通过</el-tag>
          <el-tag type="danger" v-else-if="authorDetail.status == 2">已拒绝</el-tag>
        </el-form-item>
        <el-form-item label="拒绝原因" v-if="authorDetail.status == 2">
          <el-input type="textarea" v-model="authorDetail.reason" disabled/>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="detailDialogVisible = false">退出</el-button>
        </div>
      </template>
    </el-dialog>

    <!-- 申请审核 -->
    <FormDialog ref="editDialogRef" title="审核申请" destroyOnClose @submit="onSubmit">
      <el-form ref="formRef" :rules="rules" :model="form" label-width="auto">
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="form.status">
            <el-radio label="1">通过</el-radio>
            <el-radio label="2">不通过</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="拒绝原因" prop="reason" v-if="form.status == 2">
          <el-input type="textarea" placeholder="请填写拒绝原因" v-model="form.reason" :rows="6"/>
        </el-form-item>
      </el-form>
    </FormDialog>


  </div>
</template>

<script setup>
import {ref, reactive} from 'vue'
import {Search, RefreshRight, Delete, Edit, Tickets} from '@element-plus/icons-vue'
import moment from 'moment'
import {formatDate, showMessage, showModel} from '@/composables/utils'
import {getAuthorPageList, deleteAuthorApply, examineAuthorApply} from '@/api/admin/author'
import FormDialog from '@/components/FormDialog.vue'
// 申请详情对话框是否展示
const detailDialogVisible = ref(false)
// 申请数据
const authorDetail = ref({})

// 模糊搜索的昵称
const searchNickname = ref('')
// 日期
const pickDate = ref('')

// 查询条件：开始结束时间
const startDate = reactive({})
const endDate = reactive({})

//使用封装好的对话框
// 表单引用
const formRef = ref(null)
// 申请审核表单对象
const form = reactive({
  id: null,
  status: '1', // 默认状态 1，表示审核通过
  reason: ''
})

// 规则校验
const rules = {
  status: [
    {
      required: true,
      message: '状态不能为空',
      trigger: 'blur',
    },
  ],
  reason: [
    {
      required: true,
      message: '拒绝原因不能为空',
      trigger: 'blur',
    },
  ]
}

// 申请审核对话框引用
const editDialogRef = ref(null)
// 展示申请审核对话框
const showEditDetailDialog = (row) => {
  editDialogRef.value.open()
  // 设置表单对象的申请 ID
  form.id = row.id
}
//FormDialog 组件的提交事件
const onSubmit = () => {
  // 先验证 form 表单字段
  formRef.value.validate((valid) => {
    if (!valid) {
      console.log('表单验证不通过')
      return false
    }

    // 显示提交按钮 loading
    editDialogRef.value.showBtnLoading()
    examineAuthorApply(form).then((res) => {
      if (!res.success) {
        // 获取服务端返回的错误消息
        let message = res.message
        // 提示错误消息
        showMessage(message, 'error')
        return
      }

      showMessage('审核完成')
      // 将表单内容重置
      form.id = null
      form.status = 1
      form.rejectReason = ''
      // 隐藏对话框
      editDialogRef.value.close()
      // 重新请求分页接口，渲染数据
      getTableData()
    }).finally(() => editDialogRef.value.closeBtnLoading()) // 隐藏提交按钮 loading

  })
}
// 展示申请详情对话框
const showDetailDialog = (row) => {
  detailDialogVisible.value = true
  authorDetail.value = row
}
// 删除申请
const deleteAuthorApplySubmit = (row) => {
  showModel('是否确定要删除该申请？').then(() => {
    deleteAuthorApply(row.id).then((res) => {
      if (!res.success) {
        // 获取服务端返回的错误消息
        let message = res.message
        // 提示错误消息
        showMessage(message, 'error')
        return
      }

      showMessage('删除成功')
      // 重新请求分页接口，渲染数据
      getTableData()
    })
  }).catch((e) => {
    console.log('取消了')
  })
}

// 监听日期组件改变事件，并将开始结束时间设置到变量中
const datepickerChange = (e) => {
  startDate.value = moment(e[0]).format('YYYY-MM-DD')
  endDate.value = moment(e[1]).format('YYYY-MM-DD')

  console.log('开始时间：' + startDate.value + ', 结束时间：' + endDate.value)
}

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
  },
]

// 当前选择的申请状态
const status = ref(null)
// 申请状态 select
const statusOptions = [
  {
    value: 0,
    label: '待审核',
  },
  {
    value: 1,
    label: '已通过',
  },
  {
    value: 2,
    label: '已拒绝',
  },
]

// 重置
const reset = () => {
  pickDate.value = ''
  startDate.value = null
  endDate.value = null
  searchNickname.value = ''
  status.value = null
}

// 表格加载 Loading
const tableLoading = ref(false)
// 表格数据
const tableData = ref([])
// 当前页码，给了一个默认值 1
const current = ref(1)
// 总数据量，给了个默认值 0
const total = ref(0)
// 每页显示的数据量，给了个默认值 10
const size = ref(10)

// 获取分页数据
function getTableData() {
  // 显示表格 loading
  tableLoading.value = true
  // 调用后台分页接口，并传入所需参数
  getAuthorPageList({
    current: current.value, size: size.value, startDate: startDate.value,
    endDate: endDate.value, nickname: searchNickname.value, status: status.value
  })
      .then((res) => {
        if (res.success == true) {
          tableData.value = res.data
          current.value = res.current
          size.value = res.size
          total.value = res.total
        }
      })
      .finally(() => tableLoading.value = false) // 隐藏表格 loading
}

getTableData()

// 每页展示数量变更事件
const handleSizeChange = (chooseSize) => {
  console.log('选择的页码' + chooseSize)
  size.value = chooseSize
  getTableData()
}


</script>