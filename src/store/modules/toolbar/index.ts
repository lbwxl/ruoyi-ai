import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { DefaultPageObj, DefaultPageTitle } from '@/utils/constant'

export type TabInfo = {
  id: number
  name: string
  mode?: string | null
}

export const useTabStore = defineStore('tabs', () => {
  const items = ref<TabInfo[]>([{ id: 0, name: DefaultPageTitle }, { id: 1, name: DefaultPageTitle }, { id: 2, name: DefaultPageTitle }, { id: 3, name: DefaultPageTitle }, { id: 4, name: DefaultPageTitle }])
  const selectedTabId = ref<number>(0)

  const selectedTabIndex = computed(() => 
    items.value.findIndex((tab) => tab.id === selectedTabId.value)
  )

  const initialize = async () => {
    const ids = await window.tabs.getAllTabIds()
    if (ids.length === 0) return

    const remoteSelectedTabId = await window.tabs.getSelectedTabId()

    items.value = ids.map((item) => {
      const [id, name] = item.split(',')
      return { id: Number(id), name: name || DefaultPageTitle }
    })

    selectedTabId.value = remoteSelectedTabId === -1 
      ? items.value[0].id 
      : remoteSelectedTabId
  }

  const setSelectedTab = (tab: TabInfo) => {
    window.tabs.select(tab.id)
    selectedTabId.value = tab.id
  }

  const add = async (url: string, title?: string) => {
    const id = await window.tabs.new(url);
    const name = title || await window.tabs.getSelectedTabTitle();
    if (id === -1) return

    items.value.push({
      id,
      name,
    })
    selectedTabId.value = id
  }

  const remove = (tab: TabInfo) => {
    if (items.value.length === 1) {
      items.value = []
      window.tabs.close(tab.id)
      add(DefaultPageObj.url, DefaultPageObj.title)
      return
    }

    const index = items.value.findIndex((t) => t.id === tab.id)
    if (index === -1) return

    // 如果删除的是当前选中的标签
    if (tab.id === selectedTabId.value) {
      if (index === items.value.length - 1) {
        selectedTabId.value = items.value[items.value.length - 2].id
      } else {
        selectedTabId.value = items.value[index + 1].id
      }
      window.tabs.select(selectedTabId.value)
    }

    items.value.splice(index, 1)
    window.tabs.close(tab.id)
  }

  const reorder = (newTabs: TabInfo[]) => {
    window.tabs.reorder(newTabs.map((tab) => tab.id))
    items.value = newTabs
  }

  return {
    items,
    selectedTabId,
    selectedTabIndex,
    initialize,
    setSelectedTab,
    remove,
    add,
    reorder
  }
})