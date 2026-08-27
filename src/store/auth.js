import { defineStore } from 'pinia'
import { ref } from 'vue'

const STORAGE_KEY = 'tiaoyue-auth'

export const useAuthStore = defineStore('auth', () => {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
  const token = ref(saved?.token || '')
  const user = ref(saved?.user || null)

  function persist() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ token: token.value, user: user.value }))
  }

  // Mock login: any non-empty credentials succeed. Demo account: admin / 123456
  function login({ username, password }) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (username && password) {
          token.value = 'mock-token-' + Date.now()
          user.value = {
            name: username === 'admin' ? '超级管理员' : username,
            role: '运营管理员',
            avatar: '',
          }
          persist()
          resolve(user.value)
        } else {
          reject(new Error('用户名或密码不能为空'))
        }
      }, 400)
    })
  }

  function logout() {
    token.value = ''
    user.value = null
    localStorage.removeItem(STORAGE_KEY)
  }

  return { token, user, login, logout }
})
