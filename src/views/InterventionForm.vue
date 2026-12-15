<template>
  <div class="form-page">
    <header class="header">
      <button class="back-btn" aria-label="返回" @click="router.push('/')">←</button>
      <h1>人工介入</h1>
      <div class="header-spacer"></div>
    </header>

    <main class="form-body">
      <section class="panel">
        <h2>Flow 单次复检</h2>
        <p class="description">打开受信 Console 核对当前稿件、轮次和动作。本页不保存反馈、不签署决定，也不提交任务。</p>

        <form class="review-form" @submit.prevent="openReview">
          <div class="field">
            <label for="console">Console 的局域网或 Tailscale 地址</label>
            <input
              id="console"
              v-model="consoleAddress"
              type="url"
              autocomplete="url"
              placeholder="http://主机:端口"
              spellcheck="false"
              required
            />
            <p class="hint">只填写协议、主机和可选端口，不要填写公网地址或页面路径。</p>
          </div>

          <div class="field">
            <label for="observation">观察编号（可选）</label>
            <input
              id="observation"
              v-model="observation"
              maxlength="24"
              autocomplete="off"
              autocapitalize="off"
              spellcheck="false"
              placeholder="来自 Console 人工事项详情的 24 位编号"
            />
          </div>

          <p v-if="error" class="error" role="alert">{{ error }}</p>
          <button class="submit-btn" type="submit">打开复检核对页 ↗</button>
        </form>
      </section>

      <p class="network-note">手机必须能访问 Console 所在的局域网或 Tailscale。无法打开时请核对网络连接和原事项，不要另行派单。</p>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useStorage } from '../composables/useStorage.js'
import { buildFlowReviewUrl } from '../shared/console-link.mjs'

const router = useRouter()
const storage = useStorage()
const consoleAddress = ref(storage.getConsoleUrl())
const observation = ref('')
const error = ref('')

function openReview() {
  error.value = ''
  try {
    const url = buildFlowReviewUrl(consoleAddress.value, observation.value.trim())
    storage.setConsoleUrl(new URL(url).origin)
    window.open(url, '_blank', 'noopener,noreferrer')
  } catch {
    error.value = '请核对 Console 的内网地址与观察编号。地址只需协议、主机和端口。'
  }
}
</script>

<style scoped>
.form-page { min-height: 100vh; background: #f5f5f5; }
.header { display: flex; align-items: center; justify-content: space-between; padding: 16px 20px; background: white; border-bottom: 1px solid #e8e8e8; }
.header h1 { font-size: 18px; font-weight: 700; }
.back-btn { background: none; border: none; font-size: 20px; padding: 4px 8px; color: #444; border-radius: 6px; }
.back-btn:hover { background: #f0f0f0; }
.header-spacer { width: 36px; }
.form-body { width: 100%; max-width: 500px; margin: 0 auto; padding: 16px; }
.panel { padding: 20px; background: white; border-radius: 12px; box-shadow: 0 1px 4px rgba(0,0,0,0.06); }
.panel h2 { font-size: 17px; }
.description { margin-top: 8px; color: #666; font-size: 14px; }
.review-form { display: flex; flex-direction: column; gap: 18px; margin-top: 20px; }
.field { display: flex; flex-direction: column; gap: 8px; }
.field label { color: #444; font-size: 14px; font-weight: 600; }
.field input { width: 100%; padding: 11px 12px; border: 1px solid #d0d7de; border-radius: 8px; outline: none; font-size: 15px; }
.field input:focus { border-color: #0969da; box-shadow: 0 0 0 3px rgba(9,105,218,0.1); }
.hint, .network-note { color: #777; font-size: 12px; }
.submit-btn { width: 100%; padding: 12px; border: none; border-radius: 8px; background: #0969da; color: white; font-size: 15px; font-weight: 600; }
.error { color: #d1242f; font-size: 14px; }
.network-note { margin: 14px 4px 0; line-height: 1.7; }
</style>
