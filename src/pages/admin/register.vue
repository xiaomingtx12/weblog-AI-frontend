<template>
  <div class="grid grid-cols-2 h-screen">
    <!-- 左侧图片区域（与登录页相同） -->
    <div class="col-span-2 order-2 p-10 md:col-span-1 md:order-1 bg-slate-900">
      <div class="flex justify-center items-center h-full flex-col animate__animated animate__bounceInLeft animate__fast">
        <h2 class="font-bold text-4xl mb-7 text-white">Weblog 博客注册</h2>
        <p class="text-white">一款由 Spring Boot + Mybaits Plus + Vue 3.2 + Vite 4 开发的前后端分离博客。</p>
        <img src="@/assets/developer.png" class="w-1/2">
      </div>
    </div>

    <!-- 右侧表单区域 -->
    <div class="flex flex-col col-span-2 order-1 md:col-span-1 md:order-2 bg-white dark:bg-gray-800">
      <div class="flex justify-center items-center h-full flex-col animate__animated animate__bounceInRight animate__fast">
        <h1 class="font-bold text-4xl mb-5 dark:text-white">创建账号</h1>
        <div class="flex items-center justify-center mb-7 text-gray-400 space-x-2 dark:text-gray-500">
          <span class="h-[1px] w-16 bg-gray-200 dark:bg-gray-700"></span>
          <span>账号密码注册</span>
          <span class="h-[1px] w-16 bg-gray-200"></span>
        </div>
        <el-form class="w-5/6 md:w-2/5" ref="formRef" :rules="rules" :model="form" @keyup.enter="onSubmit">
          <el-form-item prop="username">
            <el-input size="large" v-model="form.username" placeholder="请输入用户名" :prefix-icon="User" clearable />
          </el-form-item>
          <el-form-item prop="password">
            <el-input size="large" type="password" v-model="form.password" placeholder="请输入密码"
                      :prefix-icon="Lock" clearable show-password />
          </el-form-item>
          <el-form-item prop="confirmPassword">
            <el-input size="large" type="password" v-model="form.confirmPassword" placeholder="请确认密码"
                      :prefix-icon="Lock" clearable show-password />
          </el-form-item>
          <el-form-item>
            <el-button class="w-full mt-2" size="large" :loading="loading" type="primary" @click="onSubmit">注册</el-button>
          </el-form-item>
          <div class="text-sm text-gray-500 mt-4">
            已有账号？<a class="text-blue-500 hover:underline cursor-pointer" @click="router.push('/login')">立即登录</a>
          </div>
        </el-form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { User, Lock } from "@element-plus/icons-vue";
import { register } from "@/api/admin/user";
import { ref, reactive } from "vue";
import { useRouter } from "vue-router";
import { showMessage } from '@/composables/utils';

const router = useRouter();
const form = reactive({
  username: "",
  password: "",
  confirmPassword: ""
});

const formRef = ref(null);
const loading = ref(false);

const rules = {
  username: [
    { required: true, message: '用户名不能为空', trigger: 'blur' },
    { min: 4, max: 16, message: '用户名长度4-16个字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '密码不能为空', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度6-20个字符', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请确认密码', trigger: 'blur' },
    {
      validator: (rule, value, callback) => {
        if (value !== form.password) {
          callback(new Error('两次输入密码不一致'));
        } else {
          callback();
        }
      },
      trigger: 'blur'
    }
  ]
};

const onSubmit = () => {
  formRef.value.validate((valid) => {
    if (!valid) return false;
    loading.value = true;
    register(form.username, form.password)
        .then((res) => {
          if (res.success) {
            showMessage('注册成功');
            router.push("/login");
          } else {
            showMessage(res.message || '注册失败', 'error');
          }
        })
        .finally(() => {
          loading.value = false;
        });
  });
};
</script>