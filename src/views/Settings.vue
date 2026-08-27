<template>
  <div class="page-container">
    <el-row :gutter="20">
      <el-col :xs="24" :lg="16">
        <el-card shadow="never">
          <template #header><span class="card-title">基础设置</span></template>
          <el-form :model="form" label-width="120px" style="max-width: 560px">
            <el-form-item label="平台名称">
              <el-input v-model="form.siteName" />
            </el-form-item>
            <el-form-item label="客服邮箱">
              <el-input v-model="form.email" />
            </el-form-item>
            <el-form-item label="运营时区">
              <el-select v-model="form.timezone" style="width: 100%">
                <el-option label="(UTC+08:00) 北京" value="Asia/Shanghai" />
                <el-option label="(UTC+00:00) 伦敦" value="Europe/London" />
                <el-option label="(UTC-08:00) 洛杉矶" value="America/Los_Angeles" />
              </el-select>
            </el-form-item>
            <el-form-item label="维护模式">
              <el-switch v-model="form.maintenance" />
              <span class="hint">开启后玩家将无法登录游戏</span>
            </el-form-item>
            <el-form-item label="消息通知">
              <el-checkbox-group v-model="form.notify">
                <el-checkbox value="order">订单异常</el-checkbox>
                <el-checkbox value="server">服务器告警</el-checkbox>
                <el-checkbox value="report">日报推送</el-checkbox>
              </el-checkbox-group>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="save">保存设置</el-button>
              <el-button @click="reset">重置</el-button>
            </el-form-item>
          </el-form>
        </el-card>
      </el-col>
      <el-col :xs="24" :lg="8">
        <el-card shadow="never">
          <template #header><span class="card-title">系统信息</span></template>
          <el-descriptions :column="1" border>
            <el-descriptions-item label="系统版本">v0.1.0</el-descriptions-item>
            <el-descriptions-item label="前端框架">Vue 3 + Vite</el-descriptions-item>
            <el-descriptions-item label="UI 组件库">Element Plus</el-descriptions-item>
            <el-descriptions-item label="当前用户">{{ auth.user?.name }}</el-descriptions-item>
            <el-descriptions-item label="角色">{{ auth.user?.role }}</el-descriptions-item>
            <el-descriptions-item label="运行环境">Cursor Cloud Agent</el-descriptions-item>
          </el-descriptions>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { useAuthStore } from '@/store/auth'

const auth = useAuthStore()

const defaults = {
  siteName: '跳跃视界运营管理后台',
  email: 'ops@tiaoyue.com',
  timezone: 'Asia/Shanghai',
  maintenance: false,
  notify: ['order', 'server'],
}

const form = reactive({ ...defaults })

function save() {
  ElMessage.success('设置已保存')
}

function reset() {
  Object.assign(form, defaults)
  ElMessage.info('已重置为默认设置')
}
</script>

<style scoped>
.hint {
  margin-left: 12px;
  color: #8a909c;
  font-size: 13px;
}
</style>
