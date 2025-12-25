<script setup lang="ts">
import { Reorder, motion } from "motion-v";
import { VscClose } from "vue-icons-plus/vsc";
import { cn } from "@/utils/cn";
import { AiFillHome } from "vue-icons-plus/ai";

type TabInfo = {
	id: number;
	name: string;
	mode?: string | null;
};

interface Props {
	item: TabInfo;
	isSelected: boolean;
	showSeparator: boolean;
}

const props = defineProps<Props>();
const emit = defineEmits(["click", "remove"]);

// 阻止冒泡，防止点击删除触发 tab 切换
const handleRemove = (e: PointerEvent) => {
	e.stopPropagation();
	emit("remove");
};
</script>

<template>
    <Reorder.Item
        :value="item"
        :id="item.id.toString()"
        :initial="{ opacity: 1, y: 10 }"
        :animate="{
            opacity: 1,
            y: 0,
            transition: { duration: 0.1, ease: 'easeInOut' },
        }"
        :exit="{ opacity: 0, scale: 0.9, transition: { duration: 0.15 } }"
        :class="
            cn(
                'titlebar-button max-w-52 h-[28px] mt-[4px]', // 稍微减小高度并下移，留出顶部间隙
                'relative cursor-pointer flex justify-between items-center flex-1 overflow-hidden select-none px-3',
                'rounded-t-[8px] transition-colors duration-200', // 设置 Chrome 风格的顶部小圆角
                isSelected ? 'bg-white shadow-sm' : 'hover:bg-white/10'
            )
        "
        @pointerdown="emit('click')"
    >
        <motion.span
            :style="{
                maskImage: 'linear-gradient(to left, transparent 15px, #fff 35px)',
                WebkitMaskImage: 'linear-gradient(to left, transparent 15px, #fff 35px)',
            }"
            :class="
                cn(
                    'text-xs font-medium flex-shrink flex-grow leading-none whitespace-nowrap block min-w-0 pr-4',
                    // isSelected ? '' : 'text-white/90' 
					'text-black'
                )
            "
            layout="position"
        >
            <div class="flex items-center gap-2">
                <AiFillHome
                    class="w-3.5 h-3.5"
                    v-if="item.name === '首页'"
                    :style="{
                        display: 'block',
                        verticalAlign: 'middle',
                        // color: isSelected ? 'black' : 'white',
						color: 'black',
                    }"
                />
                {{ item.name }}
            </div>
        </motion.span>

        <motion.div
            layout
            class="flex items-center justify-end flex-shrink-0"
        >
            <motion.button
                @pointerdown="handleRemove"
                class="group/btn relative flex items-center justify-center w-5 h-5"
                :initial="false"
            >
                <VscClose
                    :size="14"
                    :class="
                        cn(
                            'rounded-sm transition-all duration-200',
                                'text-black hover:bg-black/10' 
                        )
                    "
                />
            </motion.button>

            <div
                v-if="!isSelected && showSeparator"
                class="absolute right-0 top-1/4 bottom-1/4 w-[1px] bg-white/20"
            />
        </motion.div>
    </Reorder.Item>
</template>

<style scoped>
/* 确保 Tab 内部不触发窗口拖拽 */
.titlebar-button {
  -webkit-app-region: no-drag;
}

/* 隐藏 Chrome 默认的点击蓝框 */
button:focus {
  outline: none;
}
</style>