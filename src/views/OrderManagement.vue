<template>
  <div class="page-container">
    <div class="summary-grid">
      <el-card v-for="c in cards" :key="c.label" shadow="never" class="summary-card">
        <div class="summary-label">{{ c.label }}</div>
        <div class="summary-value" :style="{ color: c.color }">{{ c.value }}</div>
      </el-card>
    </div>

    <el-card shadow="never" class="row">
      <div class="toolbar">
        <el-radio-group v-model="tab">
          <el-radio-button label="全部" />
          <el-radio-button label="已支付" />
          <el-radio-button label="待支付" />
          <el-radio-button label="退款中" />
        </el-radio-group>
        <el-input
          v-model="keyword"
          placeholder="搜索订单号 / 玩家"
          :prefix-icon="Search"
          clearable
          style="width: 240px"
        />
      </div>

      <el-table :data="filtered" style="width: 100%" stripe>
        <el-table-column prop="id" label="订单号" width="150" />
        <el-table-column prop="player" label="玩家" width="120" />
        <el-table-column prop="item" label="商品" min-width="140" />
        <el-table-column prop="channel" label="支付渠道" width="120" />
        <el-table-column prop="amount" label="金额" width="110" sortable>
          <template #default="{ row }">
            <span class="amount">￥{{ row.amount }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="time" label="下单时间" width="180" />
        <el-table-column prop="status" label="状态" width="110">
          <template #default="{ row }">
            <el-tag :type="statusType(row.status)" size="small">{{ row.status }}</el-tag>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { Search } from '@element-plus/icons-vue'

const tab = ref('全部')
const keyword = ref('')

const cards = [
  { label: '今日订单数', value: '1,284', color: '#409eff' },
  { label: '今日成交额', value: '￥128,430', color: '#17b26a' },
  { label: '待支付订单', value: '96', color: '#fa8c16' },
  { label: '退款中订单', value: '12', color: '#f04438' },
]

const items = ['至尊月卡', '648 礼包', '周卡', '钻石×1200', '年卡', '首充礼包', '战令通行证']
const players = ['风清扬', '独孤求败', '令狐冲', '任盈盈', '东方不败', '岳灵珊', '林平之']
const channels = ['微信支付', '支付宝', 'Apple 内购', '云闪付']
const statuses = ['已支付', '已支付', '已支付', '待支付', '退款中']
const amounts = [30, 648, 18, 128, 328, 6, 88]

const orders = ref(
  Array.from({ length: 26 }, (_, i) => ({
    id: 'TY2026082' + String(700 + i),
    player: players[i % players.length],
    item: items[i % items.length],
    channel: channels[i % channels.length],
    amount: amounts[i % amounts.length],
    time: `2026-08-27 ${String(8 + (i % 12)).padStart(2, '0')}:${String((i * 7) % 60).padStart(2, '0')}`,
    status: statuses[i % statuses.length],
  })),
)

const filtered = computed(() =>
  orders.value.filter((o) => {
    const matchTab = tab.value === '全部' || o.status === tab.value
    const kw = keyword.value.trim()
    const matchKw = !kw || o.id.includes(kw) || o.player.includes(kw)
    return matchTab && matchKw
  }),
)

function statusType(status) {
  return { 已支付: 'success', 待支付: 'warning', 退款中: 'danger' }[status] || 'info'
}
</script>

<style scoped>
.summary-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}
@media (max-width: 1100px) {
  .summary-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
.summary-label {
  color: #8a909c;
  font-size: 13px;
}
.summary-value {
  font-size: 26px;
  font-weight: 700;
  margin-top: 8px;
}
.row {
  margin-top: 20px;
}
.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  flex-wrap: wrap;
  gap: 12px;
}
.amount {
  font-weight: 600;
  color: #f5222d;
}
</style>
