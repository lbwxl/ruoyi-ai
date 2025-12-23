<script setup lang='ts'>
import type { Ref } from "vue"
import { computed, onMounted, onUnmounted, ref, watch } from "vue"
import { useRoute } from "vue-router"
import { storeToRefs } from "pinia"
import {
  NAutoComplete,
  NButton,
  NInput,
  useDialog,
  useMessage
} from "naive-ui"
import html2canvas from "html2canvas"
import { Message } from "./components"
import { useScroll } from "./hooks/useScroll"
import { useChat } from "./hooks/useChat"
import { SvgIcon } from "@/components/common"
import { useBasicLayout } from "@/hooks/useBasicLayout"
import {
  gptConfigStore,
  gptsUlistStore,
  homeStore,
  useChatStore,
  usePromptStore
} from "@/store"
import {
  fetchChatAPIProcess,
  gptsType,
  mlog,
} from "@/api"
import { listBySession } from '@/api/chatmsg'
import { t } from "@/locales"
import drawListVue from "../mj/drawList.vue"
import aiGPT from "../mj/aiGpt.vue"
import AiSiderInput from "../mj/aiSiderInput.vue"
import aiGptInput from "../mj/aiGptInput.vue"

let controller = new AbortController()

const openLongReply = import.meta.env.VITE_GLOB_OPEN_LONG_REPLY === "true"

const route = useRoute()
const dialog = useDialog()
const ms = useMessage()

const chatStore = useChatStore()

const { isMobile } = useBasicLayout()
const { updateChat, updateChatSome } = useChat()
const { scrollRef, scrollToBottom, scrollToBottomIfAtBottom } = useScroll()

// 使用计算属性获取当前对话 UUID，支持响应式更新
const currentUuid = computed(() => {
  const routeUuid = route.params?.uuid
  if (routeUuid) return Number(routeUuid)
  return chatStore.active ?? 0
})

// 兼容旧代码的 uuid 变量
const uuid = computed(() => String(currentUuid.value))

const dataSources = computed(() => chatStore.getChatByUuid(currentUuid.value))

const prompt = ref<string>("")
const loading = ref<boolean>(false)
const inputRef = ref<Ref | null>(null)

// 添加PromptStore
const promptStore = usePromptStore()

// 使用storeToRefs，保证store修改后，联想部分能够重新渲染
const { promptList: promptTemplate } = storeToRefs<any>(promptStore)

// 未知原因刷新页面，loading 状态不会重置，手动重置
dataSources.value.forEach((item, index) => {
  if (item.loading) updateChatSome(currentUuid.value, index, { loading: false })
})

// 进入会话窗口时，加载并展示后端历史对话记录
async function loadHistoryBySession(sessionId: number) {
  try {
    const resp: any = await listBySession(sessionId, { pageNum: 1, pageSize: 100, orderByColumn: 'createTime', isAsc: 'asc' })
    const rows: any[] = resp?.rows ?? resp?.data?.rows ?? []
    // 替换本地会话消息
    chatStore.clearChatByUuid(sessionId)
    for (const r of rows) {
      const chat: Chat.Chat = {
        dateTime: String(r.createTime ?? new Date().toLocaleString()),
        text: String(r.content ?? ''),
        inversion: String(r.role ?? '').toLowerCase() === 'user',
        error: false,
        loading: false,
        conversationOptions: null,
        requestOptions: { prompt: String(r.role ?? '').toLowerCase() === 'user' ? String(r.content ?? '') : '', options: {} },
        model: r.modelName ?? undefined,
        uuid: sessionId,
        myid: String(r.id ?? Date.now())
      }
      chatStore.addChatByUuid(sessionId, chat)
    }
  } catch (e) {
    // 加载失败不影响页面，保留本地数据
    mlog('loadHistoryBySession error', e)
  }
}

onMounted(() => {
  const sid = currentUuid.value
  if (!Number.isNaN(sid) && sid > 0) loadHistoryBySession(sid)
})

watch(() => route.params?.uuid, (n) => {
  const sid = Number(n)
  if (!Number.isNaN(sid) && sid > 0) loadHistoryBySession(sid)
})

function handleSubmit() {
  let message = prompt.value
  if (!message || message.trim() === "") return
  if (loading.value) return
  loading.value = true
  homeStore.setMyData({
    act: "gpt.submit",
    actData: { prompt: prompt.value, uuid: currentUuid.value },
  })
  prompt.value = ""
}

async function onRegenerate(index: number) {
  if (loading.value) return

  controller = new AbortController()

  const { requestOptions } = dataSources.value[index]

  let message = requestOptions?.prompt ?? ""

  let options: Chat.ConversationRequest = {}

  if (requestOptions.options) options = { ...requestOptions.options }

  loading.value = true

  updateChat(currentUuid.value, index, {
    dateTime: new Date().toLocaleString(),
    text: "",
    inversion: false,
    error: false,
    loading: true,
    conversationOptions: null,
    requestOptions: { prompt: message, options: { ...options } },
  })

  try {
    let lastText = ""
    const fetchChatAPIOnce = async () => {
      await fetchChatAPIProcess<Chat.ConversationResponse>({
        prompt: message,
        options,
        signal: controller.signal,
        onDownloadProgress: ({ event }) => {
          const xhr = event.target
          const { responseText } = xhr
          // Always process the final line
          const lastIndex = responseText.lastIndexOf(
            "\n",
            responseText.length - 2
          )
          let chunk = responseText
          if (lastIndex !== -1) chunk = responseText.substring(lastIndex)
          try {
            const data = JSON.parse(chunk)
            updateChat(currentUuid.value, index, {
              dateTime: new Date().toLocaleString(),
              text: lastText + (data.text ?? ""),
              inversion: false,
              error: false,
              loading: true,
              conversationOptions: {
                conversationId: data.conversationId,
                parentMessageId: data.id,
              },
              requestOptions: { prompt: message, options: { ...options } },
            })

            if (
              openLongReply &&
              data.detail.choices[0].finish_reason === "length"
            ) {
              options.parentMessageId = data.id
              lastText = data.text
              message = ""
              return fetchChatAPIOnce()
            }
          } catch (error) {
            //
          }
        },
      })
      updateChatSome(currentUuid.value, index, { loading: false })
    }
    await fetchChatAPIOnce()
  } catch (error: any) {
    if (error.message === "canceled") {
      updateChatSome(currentUuid.value, index, {
        loading: false,
      })
      return
    }

    const errorMessage = error?.message ?? t("common.wrong")

    updateChat(currentUuid.value, index, {
      dateTime: new Date().toLocaleString(),
      text: errorMessage,
      inversion: false,
      error: true,
      loading: false,
      conversationOptions: null,
      requestOptions: { prompt: message, options: { ...options } },
    })
  } finally {
    loading.value = false
  }
}

function handleExport() {
  if (loading.value) return

  const d = dialog.warning({
    title: t("chat.exportImage"),
    content: t("chat.exportImageConfirm"),
    positiveText: t("common.yes"),
    negativeText: t("common.no"),
    onPositiveClick: async () => {
      try {
        d.loading = true
        const ele = document.getElementById("image-wrapper")
        const canvas = await html2canvas(ele as HTMLDivElement, {
          useCORS: true,
        })
        const imgUrl = canvas.toDataURL("image/png")
        const tempLink = document.createElement("a")
        tempLink.style.display = "none"
        tempLink.href = imgUrl
        tempLink.setAttribute("download", "chat-shot.png")
        if (typeof tempLink.download === "undefined")
          tempLink.setAttribute("target", "_blank")

        document.body.appendChild(tempLink)
        tempLink.click()
        document.body.removeChild(tempLink)
        window.URL.revokeObjectURL(imgUrl)
        d.loading = false
        ms.success(t("chat.exportSuccess"))
        Promise.resolve()
      } catch (error: any) {
        ms.error(t("chat.exportFailed"))
      } finally {
        d.loading = false
      }
    },
  })
}

function handleDelete(index: number) {
  if (loading.value) return

  dialog.warning({
    title: t("chat.deleteMessage"),
    content: t("chat.deleteMessageConfirm"),
    positiveText: t("common.yes"),
    negativeText: t("common.no"),
    onPositiveClick: () => {
      chatStore.deleteChatByUuid(currentUuid.value, index)
    },
  })
}

function handleClear() {
  if (loading.value) return

  dialog.warning({
    title: t("chat.clearChat"),
    content: t("chat.clearChatConfirm"),
    positiveText: t("common.yes"),
    negativeText: t("common.no"),
    onPositiveClick: () => {
      chatStore.clearChatByUuid(currentUuid.value)
    },
  })
}

function handleEnter(event: KeyboardEvent) {
  if (!isMobile.value) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault()
      handleSubmit()
    }
  } else {
    if (event.key === "Enter" && event.ctrlKey) {
      event.preventDefault()
      handleSubmit()
    }
  }
}

function handleStop() {
  if (loading.value) {
    homeStore.setMyData({ act: "abort" })
    controller.abort()
    loading.value = false
  }
}

// 可优化部分
// 搜索选项计算，这里使用value作为索引项，所以当出现重复value时渲染异常(多项同时出现选中效果)
// 理想状态下其实应该是key作为索引项,但官方的renderOption会出现问题，所以就需要value反renderLabel实现
const searchOptions = computed(() => {
  if (prompt.value.startsWith("/")) {
    const abc = promptTemplate.value
      .filter((item: { key: string }) =>
        item.key.toLowerCase().includes(prompt.value.substring(1).toLowerCase())
      )
      .map((obj: { value: any }) => {
        return {
          label: obj.value,
          value: obj.value,
        }
      })
    mlog("搜索选项", abc)
    return abc
  } else if (prompt.value == "@") {
    const abc = gptsUlistStore.myData.slice(0, 10).map((v: gptsType) => {
      return {
        label: v.info,
        gpts: v,
        value: v.gid,
      }
    })
    return abc
  } else {
    return []
  }
})


const placeholder = computed(() => {
  if (isMobile.value) return t("chat.placeholderMobile")
  return t("chat.placeholder")
})

const buttonDisabled = computed(() => {
  return loading.value || !prompt.value || prompt.value.trim() === ""
})

const footerClass = computed(() => {
  let classes = ["p-4"]
  if (isMobile.value)
    classes = ["sticky", "left-0", "bottom-0", "right-0", "p-2", "pr-3"] //, 'overflow-hidden'
  return classes
})

onMounted(() => {
  scrollToBottom()
  if (inputRef.value && !isMobile.value) inputRef.value?.focus()
})

onUnmounted(() => {
  if (loading.value) controller.abort()
  homeStore.setMyData({ isLoader: false })
})

const local = computed(() => homeStore.myData.local)
watch(
  () => homeStore.myData.act,
  (n) => {
    if (n == "draw") scrollToBottom()
    if (n == "scrollToBottom") scrollToBottom()
    if (n == "scrollToBottomIfAtBottom") scrollToBottomIfAtBottom()
    if (n == "gpt.submit" || n == "gpt.resubmit") {
      loading.value = true
    }
    if (n == "stopLoading") {
      loading.value = false
    }
  }
)
const st = ref({ inputme: true })

watch(
  () => loading.value,
  (n) => homeStore.setMyData({ isLoader: n })
)

const ychat = computed(() => {
  let text = prompt.value
  if (loading.value) text = ""
  else {
    scrollToBottomIfAtBottom()
  }
  return { text, dateTime: t("chat.preview") } as Chat.Chat
})

</script>

<template>


  <div class="flex flex-col w-full h-full chat-content" :class="[isMobile ? '' : 'chat-content-noMobile']">

    <main class="flex-1 overflow-hidden">

      <div id="scrollRef" ref="scrollRef" class="h-full overflow-hidden overflow-y-auto">

        <div id="image-wrapper" class="w-full max-w-[1100px] m-auto dark:bg-[#101014]"
          :class="[isMobile ? 'p-2' : 'p-4']">
          <template v-if="!dataSources.length">
            <div v-if="homeStore.myData.session.notify" v-html="homeStore.myData.session.notify"
              class="text-neutral-300 mt-4">

            </div>

            <!-- Empty State Redesign -->
            <div class="flex flex-col items-center justify-center mt-20 select-none" v-else>
              <div class="mb-8 transform transition-all duration-500 hover:scale-105">
                 <div class="w-24 h-24 mx-auto mb-6 rounded-3xl bg-gradient-to-tr from-[#E0F2FE] to-[#F0F9FF] dark:from-[#172554] dark:to-[#1E3A8A] flex items-center justify-center shadow-xl shadow-blue-100/50 dark:shadow-blue-900/20">
                    <SvgIcon icon="fluent:bot-24-filled" class="text-6xl text-blue-600 dark:text-blue-400" style="width: 1em; height: 1em;" />
                 </div>
                 <h2 class="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2 text-center tracking-tight">AI 智能助手</h2>
                 <p class="text-slate-500 dark:text-slate-400 text-center text-sm">随时为您提供帮助，请告诉我您的需求</p>
              </div>
              
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl w-full px-4" v-if="local !== 'draw'">
                 <div class="p-4 rounded-xl bg-white dark:bg-[#1f1f22] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-blue-200 dark:hover:border-blue-800 transition-all duration-300 cursor-pointer group" @click="prompt='写一段 Python 代码，实现快速排序算法'; if(!isMobile) inputRef?.focus()">
                    <div class="flex items-center gap-3 mb-2">
                      <span class="p-2 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/40 transition-colors">
                        <SvgIcon icon="ri:code-box-line" class="text-xl" style="width: 1em; height: 1em;" />
                      </span>
                      <span class="font-medium text-slate-700 dark:text-slate-200">编程助手</span>
                    </div>
                    <p class="text-sm text-slate-500 dark:text-slate-400 text-left line-clamp-1">代码生成、调试与优化</p>
                 </div>

                 <div class="p-4 rounded-xl bg-white dark:bg-[#1f1f22] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-purple-200 dark:hover:border-purple-800 transition-all duration-300 cursor-pointer group" @click="prompt='请帮我把这段文字翻译成英文：'; if(!isMobile) inputRef?.focus()">
                    <div class="flex items-center gap-3 mb-2">
                      <span class="p-2 rounded-lg bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 group-hover:bg-purple-100 dark:group-hover:bg-purple-900/40 transition-colors">
                        <SvgIcon icon="ri:translate-2" class="text-xl" style="width: 1em; height: 1em;" />
                      </span>
                      <span class="font-medium text-slate-700 dark:text-slate-200">多语言翻译</span>
                    </div>
                    <p class="text-sm text-slate-500 dark:text-slate-400 text-left line-clamp-1">精准流畅的语言转换</p>
                 </div>

                 <div class="p-4 rounded-xl bg-white dark:bg-[#1f1f22] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-emerald-200 dark:hover:border-emerald-800 transition-all duration-300 cursor-pointer group" @click="prompt='请帮我写一篇关于人工智能发展的文章大纲'; if(!isMobile) inputRef?.focus()">
                    <div class="flex items-center gap-3 mb-2">
                      <span class="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-100 dark:group-hover:bg-emerald-900/40 transition-colors">
                        <SvgIcon icon="ri:quill-pen-line" class="text-xl" style="width: 1em; height: 1em;" />
                      </span>
                      <span class="font-medium text-slate-700 dark:text-slate-200">创意写作</span>
                    </div>
                    <p class="text-sm text-slate-500 dark:text-slate-400 text-left line-clamp-1">文章、故事与文案创作</p>
                 </div>

                 <div class="p-4 rounded-xl bg-white dark:bg-[#1f1f22] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-amber-200 dark:hover:border-amber-800 transition-all duration-300 cursor-pointer group" @click="prompt='如何高效地管理时间？'; if(!isMobile) inputRef?.focus()">
                    <div class="flex items-center gap-3 mb-2">
                      <span class="p-2 rounded-lg bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 group-hover:bg-amber-100 dark:group-hover:bg-amber-900/40 transition-colors">
                        <SvgIcon icon="ri:lightbulb-flash-line" class="text-xl" style="width: 1em; height: 1em;" />
                      </span>
                      <span class="font-medium text-slate-700 dark:text-slate-200">知识问答</span>
                    </div>
                    <p class="text-sm text-slate-500 dark:text-slate-400 text-left line-clamp-1">百科知识与生活解惑</p>
                 </div>
              </div>
            </div>

          </template>

          <template v-else>
            <div>
              <Message v-for="(item, index) of dataSources" :key="index" :date-time="item.dateTime" :text="item.text"
                :inversion="item.inversion" :error="item.error" :loading="item.loading"
                @regenerate="onRegenerate(index)" @delete="handleDelete(index)" :chat="item" :index="index" />
              <Message v-if="ychat.text && !homeStore.myData.session.isCloseMdPreview" :key="dataSources.length"
                :inversion="true" :date-time="$t('mj.typing')" :chat="ychat" :text="ychat.text"
                :index="dataSources.length" />
              <div class="sticky bottom-0 left-0 flex justify-center">
                <NButton v-if="loading" type="warning" @click="handleStop">
                  <template #icon>
                    <SvgIcon icon="ri:stop-circle-line" style="width: 1em; height: 1em;" />
                  </template>
                  {{ t('common.stopResponding') }}
                </NButton>
              </div>
            </div>
          </template>
        </div>
      </div>
    </main>

    <footer :class="footerClass" class="footer-content" v-if="local !== 'draw'">
      <!-- max-w-screen-xl -->
      <div class="w-full max-w-[1100px] m-auto">
        <aiGptInput @handle-clear="handleClear" @export="handleExport"
          v-if="['gpt-4o-mini', 'gpt-3.5-turbo-16k'].indexOf(gptConfigStore.myData.model) > -1 || st.inputme"
          v-model:modelValue="prompt" :disabled="buttonDisabled" :searchOptions="searchOptions" />
        <div class="flex items-center justify-between space-x-2" v-else>
          <NAutoComplete v-model:value="prompt" :options="searchOptions">
            <template #default="{ handleInput, handleBlur, handleFocus }">
              <NInput ref="inputRef" v-model:value="prompt" type="textarea" :placeholder="placeholder"
                :autosize="{ minRows: 1, maxRows: isMobile ? 4 : 8 }" @input="handleInput" @focus="handleFocus"
                @blur="handleBlur" @keypress="handleEnter" />
            </template>
          </NAutoComplete>
          <NButton type="primary" :disabled="buttonDisabled" @click="handleSubmit">
            <template #icon>
              <span class="dark:text-black">
                <SvgIcon icon="ri:send-plane-fill" style="width: 1em; height: 1em;" />
              </span>
            </template>
          </NButton>

        </div>
      </div>
    </footer>
  </div>

  <drawListVue />
  <aiGPT @finished="loading = false" />
  <AiSiderInput v-if="isMobile" :button-disabled="false" />

</template>

<style>
.new-chat-header {
  width: 100%;
  padding: 0 24px;
  height: 70px;
  line-height: 70px;
  max-width: 300px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-size: 16px;
  font-weight: 500;
}

</style>
