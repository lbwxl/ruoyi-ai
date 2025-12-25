import { ref, onMounted } from 'vue'
import { useTabStore } from '@/store/modules/toolbar'

export function useToolbarInitialization() {
  const store = useTabStore()
  const isInit = ref(false)

  // 相当于 React 的 useEffect(..., [])
  onMounted(async () => {
    try {
      await store.initialize()
    } catch (error) {
      console.error('Failed to initialize toolbar tabs:', error)
    } finally {
      isInit.value = true
    }
  })

  // 返回响应式引用
  return isInit
}