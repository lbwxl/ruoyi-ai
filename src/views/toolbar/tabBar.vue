<script setup lang="ts">
import { storeToRefs } from "pinia";
import { Reorder, AnimatePresence, motion } from "motion-v";
import { MdAdd } from "vue-icons-plus/md"; // 建议使用 vue-icons-plus 或类似的库
import { useTabStore } from '@/store/modules/toolbar'
import { DefaultPageObj } from "@/utils/constant";
import Tab from "./tab.vue";

// 1. 初始化 Store
const store = useTabStore();

// 2. 提取响应式状态 (使用 storeToRefs 保持解构后的响应性)
const { items, selectedTabId, selectedTabIndex } = storeToRefs(store);

// 3. 提取方法
const { setSelectedTab, remove, add, reorder } = store;

/**
 * 当拖拽排序完成后，motion-v 会触发 update:values 事件。
 * 我们通过 v-model 绑定 items，并在排序变动时通知主进程。
 */
const handleReorder = (newOrder: any[]) => {
  reorder(newOrder);
};
</script>

<template>
  <div class="flex flex-row w-full flex-grow h-full">
    <Reorder.Group
      as="ul"
      axis="x"
      :values="items"
      @update:values="handleReorder"
      class="flex-grow flex-nowrap flex justify-start items-center pr-[10px] w-[300px]"
    >
      <AnimatePresence :initial="false">
        <Tab
          v-for="(item, index) in items"
          :key="item.id"
          :item="item"
          :is-selected="selectedTabId === item.id"
          :show-separator="index !== selectedTabIndex - 1 && items.length > 2"
          @click="setSelectedTab(item)"
          @remove="remove(item)"
        />

        <motion.button
          key="add-button"
          class="titlebar-button flex items-center justify-center hover:bg-white/5
            rounded-full h-6 w-6 transition-all duration-300 ml-2"
          :while-tap="{ scale: 0.9 }"
          @click="add(DefaultPageObj.url)"
        >
          <MdAdd class="opacity-55 hover:opacity-100 transition-all text-white duration-300" />
        </motion.button>
      </AnimatePresence>
    </Reorder.Group>
  </div>
</template>

<style scoped>
/* 如果有特定样式可以在这里添加 */
.titlebar-button {
  -webkit-app-region: no-drag; /* 确保在 Electron 标题栏中可以点击 */
}
</style>