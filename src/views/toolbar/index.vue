<script setup lang="ts">
import TabBar from './tabBar.vue'
import { useToolbarInitialization } from '@/hooks/useToolbarInitialization'

const isInitialized = useToolbarInitialization()
</script>

<template>
  <div class="titlebar-container w-full bg-[#f0f0f0]">
    
    <div class="toolbar-content flex flex-row items-center h-full">
      <div class="pl-[80px] flex-1 h-full">
        <TabBar v-if="isInitialized" />
      </div>
    </div>

  </div>
</template>

<style scoped>
.titlebar-container {
  height: 32px; /* 必须与主进程 overlay 高度一致 */
  -webkit-app-region: drag;
  position: relative;
  overflow: hidden;
}

.toolbar-content {
  /* 关键点 1：宽度设为系统算出的可用宽度 */
  width: env(titlebar-area-width, 100%);
  
  /* 关键点 2：起始位置设为系统算出的起始 X 轴 */
  /* 在 Windows 上，这通常是 0，但显式指定能解决大多数对齐偏差 */
  position: absolute;
  left: env(titlebar-area-x, 0);
  top: 0;
}

:deep(.titlebar-button) {
  -webkit-app-region: no-drag;
}
</style>