<template>
  <div class="page-container">
    <el-card shadow="never">
      <div class="toolbar">
        <div class="toolbar-left">
          <el-input
            v-model="keyword"
            placeholder="搜索玩家昵称 / ID"
            :prefix-icon="Search"
            clearable
            style="width: 240px"
          />
          <el-select v-model="statusFilter" placeholder="状态" clearable style="width: 130px">
            <el-option label="正常" value="正常" />
            <el-option label="封禁" value="封禁" />
          </el-select>
        </div>
        <el-button type="primary" :icon="Plus" @click="openCreate">新增玩家</el-button>
      </div>

      <el-table :data="pagedData" style="width: 100%" stripe>
        <el-table-column prop="id" label="玩家 ID" width="110" />
        <el-table-column label="玩家" min-width="160">
          <template #default="{ row }">
            <div class="player-cell">
              <el-avatar :size="30" class="p-avatar">{{ row.name[0] }}</el-avatar>
              <span>{{ row.name }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="level" label="等级" width="90" sortable />
        <el-table-column prop="vip" label="VIP" width="90">
          <template #default="{ row }">
            <el-tag v-if="row.vip > 0" type="warning" size="small">VIP{{ row.vip }}</el-tag>
            <span v-else class="muted">-</span>
          </template>
        </el-table-column>
        <el-table-column prop="recharge" label="累计充值" width="120" sortable>
          <template #default="{ row }">￥{{ row.recharge.toLocaleString() }}</template>
        </el-table-column>
        <el-table-column prop="lastLogin" label="最近登录" width="170" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === '正常' ? 'success' : 'danger'" size="small">
              {{ row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="170" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" size="small" @click="view(row)">详情</el-button>
            <el-button
              link
              :type="row.status === '正常' ? 'danger' : 'success'"
              size="small"
              @click="toggleBan(row)"
            >
              {{ row.status === '正常' ? '封禁' : '解封' }}
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pager">
        <el-pagination
          v-model:current-page="page"
          :page-size="pageSize"
          :total="filtered.length"
          layout="total, prev, pager, next"
          background
        />
      </div>
    </el-card>

    <el-dialog v-model="dialogVisible" title="新增玩家" width="440px">
      <el-form :model="newPlayer" label-width="80px">
        <el-form-item label="昵称">
          <el-input v-model="newPlayer.name" placeholder="请输入昵称" />
        </el-form-item>
        <el-form-item label="初始等级">
          <el-input-number v-model="newPlayer.level" :min="1" :max="100" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmCreate">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { Search, Plus } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const keyword = ref('')
const statusFilter = ref('')
const page = ref(1)
const pageSize = 8

const names = ['风清扬', '独孤求败', '令狐冲', '任盈盈', '东方不败', '岳灵珊', '林平之', '仪琳', '田伯光', '莫大先生', '向问天', '任我行']
const players = ref(
  Array.from({ length: 34 }, (_, i) => ({
    id: 100001 + i,
    name: names[i % names.length] + (i > 11 ? i : ''),
    level: 20 + ((i * 7) % 60),
    vip: i % 3 === 0 ? (i % 6) + 1 : 0,
    recharge: (i * 337) % 9999,
    lastLogin: `2026-08-${String(27 - (i % 20)).padStart(2, '0')} 1${i % 9}:2${i % 6}`,
    status: i % 9 === 0 ? '封禁' : '正常',
  })),
)

const filtered = computed(() =>
  players.value.filter((p) => {
    const kw = keyword.value.trim()
    const matchKw = !kw || p.name.includes(kw) || String(p.id).includes(kw)
    const matchStatus = !statusFilter.value || p.status === statusFilter.value
    return matchKw && matchStatus
  }),
)

const pagedData = computed(() =>
  filtered.value.slice((page.value - 1) * pageSize, page.value * pageSize),
)

const dialogVisible = ref(false)
const newPlayer = reactive({ name: '', level: 1 })

function openCreate() {
  newPlayer.name = ''
  newPlayer.level = 1
  dialogVisible.value = true
}

function confirmCreate() {
  if (!newPlayer.name) return ElMessage.warning('请输入昵称')
  players.value.unshift({
    id: 100001 + players.value.length,
    name: newPlayer.name,
    level: newPlayer.level,
    vip: 0,
    recharge: 0,
    lastLogin: '2026-08-27 09:00',
    status: '正常',
  })
  dialogVisible.value = false
  ElMessage.success('已新增玩家')
}

function view(row) {
  ElMessageBox.alert(
    `玩家 ID：${row.id}<br/>等级：${row.level}<br/>累计充值：￥${row.recharge}`,
    row.name,
    { dangerouslyUseHTMLString: true },
  )
}

function toggleBan(row) {
  row.status = row.status === '正常' ? '封禁' : '正常'
  ElMessage.success(`已${row.status === '正常' ? '解封' : '封禁'} ${row.name}`)
}
</script>

<style scoped>
.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  flex-wrap: wrap;
  gap: 12px;
}
.toolbar-left {
  display: flex;
  gap: 12px;
}
.player-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}
.p-avatar {
  background: linear-gradient(135deg, var(--brand), var(--brand-2));
  color: #fff;
}
.muted {
  color: #c0c6d4;
}
.pager {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
}
</style>
