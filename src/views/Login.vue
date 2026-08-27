<template>
  <div class="login-wrap">
    <div class="login-bg">
      <div class="brand-side">
        <div class="brand-logo">
          <div class="brand-mark">跃</div>
          <span>跳跃视界</span>
        </div>
        <h1 class="brand-title">运营管理后台</h1>
        <p class="brand-desc">一站式管理玩家、订单与运营数据，让每一次决策都有据可依。</p>
        <ul class="brand-points">
          <li><el-icon><CircleCheck /></el-icon> 实时运营数据大盘</li>
          <li><el-icon><CircleCheck /></el-icon> 玩家与订单精细化管理</li>
          <li><el-icon><CircleCheck /></el-icon> 多维度数据分析报表</li>
        </ul>
      </div>
    </div>

    <div class="login-panel">
      <div class="login-card">
        <h2 class="login-title">欢迎登录</h2>
        <p class="login-subtitle">跳跃视界运营管理后台</p>

        <el-form
          ref="formRef"
          :model="form"
          :rules="rules"
          size="large"
          @keyup.enter="onSubmit"
        >
          <el-form-item prop="username">
            <el-input v-model="form.username" placeholder="用户名" :prefix-icon="User" />
          </el-form-item>
          <el-form-item prop="password">
            <el-input
              v-model="form.password"
              type="password"
              placeholder="密码"
              show-password
              :prefix-icon="Lock"
            />
          </el-form-item>
          <div class="login-options">
            <el-checkbox v-model="form.remember">记住我</el-checkbox>
            <el-link type="primary" :underline="false">忘记密码？</el-link>
          </div>
          <el-button
            type="primary"
            class="login-btn"
            :loading="loading"
            @click="onSubmit"
          >
            登 录
          </el-button>
        </el-form>

        <div class="login-tip">
          演示账号：<b>admin</b> / 密码：<b>123456</b>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { User, Lock } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { useAuthStore } from '@/store/auth'

const auth = useAuthStore()
const router = useRouter()
const route = useRoute()

const formRef = ref()
const loading = ref(false)
const form = reactive({ username: 'admin', password: '123456', remember: true })

const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
}

async function onSubmit() {
  await formRef.value.validate(async (valid) => {
    if (!valid) return
    loading.value = true
    try {
      await auth.login({ username: form.username, password: form.password })
      ElMessage.success('登录成功')
      router.push(route.query.redirect || '/dashboard')
    } catch (e) {
      ElMessage.error(e.message || '登录失败')
    } finally {
      loading.value = false
    }
  })
}
</script>

<style scoped>
.login-wrap {
  height: 100vh;
  display: flex;
}

.login-bg {
  flex: 1.2;
  background: linear-gradient(135deg, #3a54d6 0%, #7b5cff 100%);
  position: relative;
  display: flex;
  align-items: center;
  color: #fff;
  overflow: hidden;
}

.login-bg::after {
  content: '';
  position: absolute;
  width: 520px;
  height: 520px;
  right: -140px;
  bottom: -160px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
}

.login-bg::before {
  content: '';
  position: absolute;
  width: 320px;
  height: 320px;
  left: -100px;
  top: -80px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.06);
}

.brand-side {
  padding: 0 70px;
  z-index: 1;
}

.brand-logo {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 22px;
  font-weight: 700;
}

.brand-mark {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
}

.brand-title {
  font-size: 42px;
  margin: 30px 0 16px;
  letter-spacing: 2px;
}

.brand-desc {
  font-size: 16px;
  opacity: 0.9;
  max-width: 420px;
  line-height: 1.7;
}

.brand-points {
  list-style: none;
  padding: 0;
  margin: 40px 0 0;
  font-size: 15px;
}

.brand-points li {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
  opacity: 0.95;
}

.login-panel {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
}

.login-card {
  width: 360px;
}

.login-title {
  font-size: 28px;
  margin: 0 0 8px;
  color: #1f2329;
}

.login-subtitle {
  color: #8a909c;
  margin: 0 0 34px;
}

.login-options {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
}

.login-btn {
  width: 100%;
  height: 46px;
  font-size: 16px;
  letter-spacing: 4px;
}

.login-tip {
  margin-top: 22px;
  text-align: center;
  color: #8a909c;
  font-size: 13px;
}

@media (max-width: 900px) {
  .login-bg {
    display: none;
  }
}
</style>
