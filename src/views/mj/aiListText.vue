<script setup lang="ts">
import { gptConfigType } from '@/store';
import { NPopover, NAvatar } from "naive-ui";
import { SvgIcon } from '@/components/common'
defineProps<{myItem:Chat.History,myObj?:gptConfigType, index: any}>()

const getIcon = (index: number) => {
    const icons = [
        'ri:message-3-line',
        'ri:chat-smile-3-line',
        'ri:chat-voice-line', 
        'ri:chat-quote-line'
    ]
    return icons[index % icons.length]
}
</script>
<template>
<span class="flex justify-start items-center">
    <!-- <SvgIcon icon="ri:message-3-line"   v-if="!myObj  "  /> -->
    <n-avatar v-if="myObj?.gpts" :src="myObj.gpts.logo" fallback-src="../../assets/avatar.jpg" :size="18" round/> 
    <SvgIcon :icon="getIcon(index)" class="text-lg" style="width: 1em; height: 1em;" v-else />
</span>
<div class="relative flex-1 overflow-hidden break-all text-ellipsis whitespace-nowrap">
    <slot/> 
    <span v-if="!myObj">{{ myItem.title }}</span>
    <n-popover v-else   placement="right-start" trigger="hover">
        <template #trigger>
        {{ myItem.title }}
        </template>
        <ul  > 
        <template v-if="myObj.gpts">
            <li class="flex justify-start items-center space-x-2">
            <n-avatar :src="myObj.gpts.logo" fallback-src="../../assets/avatar.jpg" round/> 
            <span >{{ myObj.gpts.name }}</span>
            </li>
            <li >ID: {{myObj.model }}</li>
        </template>
            <li v-else> {{ $t('mjset.model') }}: {{ myObj.model }}</li>
            <li> {{ $t('mjchat.historyCnt') }}: {{ myObj.talkCount }}</li>
            <li> {{ $t('mjchat.historyTCnt') }}: {{ myObj.max_tokens }}</li>
            <li v-if="myObj.systemMessage">{{ $t('mjchat.role') }}: {{ myObj.systemMessage }}</li>
        </ul>
    </n-popover>
    
</div>


 
</template>