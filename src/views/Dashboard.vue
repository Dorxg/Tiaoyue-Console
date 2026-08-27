<template>
  <div class="page-container">
    <div class="stat-grid">
      <el-card v-for="s in stats" :key="s.label" shadow="hover" class="stat-card">
        <div class="stat-inner">
          <div class="stat-icon" :style="{ background: s.bg }">
            <el-icon :size="24"><component :is="s.icon" /></el-icon>
          </div>
          <div class="stat-body">
            <div class="stat-label">{{ s.label }}</div>
            <div class="stat-value">{{ s.value }}</div>
            <div class="stat-trend" :class="s.up ? 'up' : 'down'">
              <el-icon><component :is="s.up ? 'Top' : 'Bottom'" /></el-icon>
              {{ s.delta }} 较昨日
            </div>
          </div>
        </div>
      </el-card>
    </div>

    <el-row :gutter="20" class="row">
      <el-col :xs="24" :lg="16">
        <el-card shadow="never" class="chart-card">
          <template #header>
            <div class="chart-header">
              <span class="card-title">近 7 日营收与活跃趋势</span>
              <el-radio-group v-model="range" size="small">
                <el-radio-button label="7">近 7 日</el-radio-button>
                <el-radio-button label="30">近 30 日</el-radio-button>
              </el-radio-group>
            </div>
          </template>
          <v-chart class="chart" :option="trendOption" autoresize />
        </el-card>
      </el-col>
      <el-col :xs="24" :lg="8">
        <el-card shadow="never" class="chart-card">
          <template #header>
            <span class="card-title">渠道来源占比</span>
          </template>
          <v-chart class="chart" :option="pieOption" autoresize />
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" class="row">
      <el-col :xs="24" :lg="12">
        <el-card shadow="never" class="chart-card">
          <template #header>
            <span class="card-title">各区服在线玩家</span>
          </template>
          <v-chart class="chart" :option="barOption" autoresize />
        </el-card>
      </el-col>
      <el-col :xs="24" :lg="12">
        <el-card shadow="never" class="chart-card">
          <template #header>
            <div class="chart-header">
              <span class="card-title">最新订单</span>
              <el-link type="primary" :underline="false" @click="$router.push('/orders')">
                查看全部
              </el-link>
            </div>
          </template>
          <el-table :data="recentOrders" style="width: 100%">
            <el-table-column prop="id" label="订单号" width="130" />
            <el-table-column prop="player" label="玩家" />
            <el-table-column prop="item" label="商品" />
            <el-table-column prop="amount" label="金额">
              <template #default="{ row }">￥{{ row.amount }}</template>
            </el-table-column>
            <el-table-column prop="status" label="状态">
              <template #default="{ row }">
                <el-tag :type="statusType(row.status)" size="small">{{ row.status }}</el-tag>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import VChart from 'vue-echarts'
import '@/plugins/echarts'

const range = ref('7')

const stats = [
  { label: '今日营收 (元)', value: '¥128,430', delta: '+12.5%', up: true, icon: 'Money', bg: 'linear-gradient(135deg,#409eff,#7b5cff)' },
  { label: '活跃玩家 (DAU)', value: '38,204', delta: '+6.2%', up: true, icon: 'User', bg: 'linear-gradient(135deg,#36cfc9,#00a3a3)' },
  { label: '新增注册', value: '2,915', delta: '-3.1%', up: false, icon: 'CirclePlus', bg: 'linear-gradient(135deg,#ffa940,#fa8c16)' },
  { label: '付费转化率', value: '18.6%', delta: '+1.4%', up: true, icon: 'TrendCharts', bg: 'linear-gradient(135deg,#ff7875,#f5222d)' },
]

const days7 = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
const revenue = [92, 105, 98, 121, 116, 145, 128]
const active = [31, 33, 30, 36, 35, 41, 38]

const trendOption = computed(() => ({
  tooltip: { trigger: 'axis' },
  legend: { data: ['营收 (千元)', '活跃 (千人)'], right: 0 },
  grid: { left: 40, right: 20, top: 40, bottom: 30 },
  xAxis: { type: 'category', boundaryGap: false, data: days7 },
  yAxis: { type: 'value' },
  series: [
    {
      name: '营收 (千元)',
      type: 'line',
      smooth: true,
      data: revenue,
      areaStyle: { opacity: 0.15 },
      itemStyle: { color: '#409eff' },
    },
    {
      name: '活跃 (千人)',
      type: 'line',
      smooth: true,
      data: active,
      areaStyle: { opacity: 0.15 },
      itemStyle: { color: '#7b5cff' },
    },
  ],
}))

const pieOption = computed(() => ({
  tooltip: { trigger: 'item' },
  legend: { bottom: 0 },
  series: [
    {
      name: '渠道来源',
      type: 'pie',
      radius: ['45%', '70%'],
      avoidLabelOverlap: false,
      label: { show: false },
      data: [
        { value: 4200, name: 'App Store' },
        { value: 3800, name: '安卓应用市场' },
        { value: 2100, name: '官网下载' },
        { value: 1500, name: '联运渠道' },
      ],
    },
  ],
}))

const barOption = computed(() => ({
  tooltip: { trigger: 'axis' },
  grid: { left: 40, right: 20, top: 20, bottom: 30 },
  xAxis: { type: 'category', data: ['一区', '二区', '三区', '四区', '五区', '六区'] },
  yAxis: { type: 'value' },
  series: [
    {
      type: 'bar',
      data: [8200, 6400, 9100, 5200, 7300, 6800],
      itemStyle: {
        borderRadius: [6, 6, 0, 0],
        color: '#409eff',
      },
      barWidth: '48%',
    },
  ],
}))

const recentOrders = [
  { id: 'TY20260827A', player: '风清扬', item: '至尊月卡', amount: 30, status: '已支付' },
  { id: 'TY20260827B', player: '独孤求败', item: '648 礼包', amount: 648, status: '已支付' },
  { id: 'TY20260827C', player: '令狐冲', item: '周卡', amount: 18, status: '退款中' },
  { id: 'TY20260827D', player: '任盈盈', item: '钻石×1200', amount: 128, status: '待支付' },
  { id: 'TY20260827E', player: '东方不败', item: '年卡', amount: 328, status: '已支付' },
]

function statusType(status) {
  return { 已支付: 'success', 待支付: 'warning', 退款中: 'danger' }[status] || 'info'
}
</script>

<style scoped>
.stat-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

@media (max-width: 1100px) {
  .stat-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.stat-card :deep(.el-card__body) {
  padding: 20px;
}

.stat-inner {
  display: flex;
  align-items: center;
  gap: 16px;
}

.stat-icon {
  width: 54px;
  height: 54px;
  border-radius: 12px;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.stat-label {
  color: #8a909c;
  font-size: 13px;
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
  margin: 4px 0;
}

.stat-trend {
  font-size: 12px;
  display: flex;
  align-items: center;
  gap: 3px;
}

.stat-trend.up {
  color: #17b26a;
}

.stat-trend.down {
  color: #f04438;
}

.row {
  margin-top: 20px;
}

.chart-card {
  border-radius: 10px;
}

.chart-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.chart {
  height: 320px;
}
</style>
