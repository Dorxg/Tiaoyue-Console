<template>
  <div class="page-container">
    <el-card shadow="never" class="filter-card">
      <div class="filter-bar">
        <span class="card-title">数据分析</span>
        <div class="filter-right">
          <el-date-picker
            v-model="dateRange"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            size="default"
          />
          <el-select v-model="platform" placeholder="平台" style="width: 140px">
            <el-option label="全部平台" value="all" />
            <el-option label="iOS" value="ios" />
            <el-option label="Android" value="android" />
          </el-select>
          <el-button type="primary" :icon="Search">查询</el-button>
        </div>
      </div>
    </el-card>

    <el-row :gutter="20" class="row">
      <el-col :xs="24" :lg="12">
        <el-card shadow="never" class="chart-card">
          <template #header><span class="card-title">留存率分析</span></template>
          <v-chart class="chart" :option="retentionOption" autoresize />
        </el-card>
      </el-col>
      <el-col :xs="24" :lg="12">
        <el-card shadow="never" class="chart-card">
          <template #header><span class="card-title">付费金额分布</span></template>
          <v-chart class="chart" :option="payOption" autoresize />
        </el-card>
      </el-col>
    </el-row>

    <el-card shadow="never" class="chart-card row">
      <template #header><span class="card-title">月度营收对比</span></template>
      <v-chart class="chart tall" :option="monthlyOption" autoresize />
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Search } from '@element-plus/icons-vue'
import VChart from 'vue-echarts'
import '@/plugins/echarts'

const dateRange = ref('')
const platform = ref('all')

const retentionOption = {
  tooltip: { trigger: 'axis' },
  grid: { left: 45, right: 20, top: 30, bottom: 30 },
  xAxis: { type: 'category', data: ['次日', '3日', '7日', '14日', '30日'] },
  yAxis: { type: 'value', axisLabel: { formatter: '{value}%' } },
  series: [
    {
      type: 'line',
      smooth: true,
      data: [62, 48, 35, 24, 16],
      areaStyle: { opacity: 0.2 },
      itemStyle: { color: '#7b5cff' },
    },
  ],
}

const payOption = {
  tooltip: { trigger: 'item' },
  legend: { bottom: 0 },
  series: [
    {
      type: 'pie',
      radius: '65%',
      data: [
        { value: 3200, name: '0-30 元' },
        { value: 2400, name: '30-100 元' },
        { value: 1800, name: '100-500 元' },
        { value: 900, name: '500 元以上' },
      ],
    },
  ],
}

const monthlyOption = {
  tooltip: { trigger: 'axis' },
  legend: { data: ['2025', '2026'], right: 0 },
  grid: { left: 50, right: 20, top: 40, bottom: 30 },
  xAxis: {
    type: 'category',
    data: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月'],
  },
  yAxis: { type: 'value', name: '万元' },
  series: [
    { name: '2025', type: 'bar', data: [120, 132, 101, 134, 90, 230, 210, 182], itemStyle: { color: '#c0c6d4', borderRadius: [4, 4, 0, 0] } },
    { name: '2026', type: 'bar', data: [150, 162, 141, 174, 130, 280, 265, 240], itemStyle: { color: '#409eff', borderRadius: [4, 4, 0, 0] } },
  ],
}
</script>

<style scoped>
.filter-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}
.filter-right {
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
}
.row {
  margin-top: 20px;
}
.chart-card {
  border-radius: 10px;
}
.chart {
  height: 300px;
}
.chart.tall {
  height: 360px;
}
</style>
