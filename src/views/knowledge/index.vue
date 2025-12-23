<script setup lang="ts">
import { h, onMounted, reactive, ref } from "vue";
import {
	NButton,
	// NDataTable, // NDataTable 已被移除，可以注释或删除
	DrawerPlacement,
	NDrawer,
	NDrawerContent,
	NForm,
	NFormItem,
	NInput,
	NSpace,
	useMessage,
	NGrid,
	NGi,
	NSwitch,
	NInputNumber,
	NSelect,
	NPagination,
	NCard, // 添加 NCard 导入
} from "naive-ui";
import {
	createKnowledgeReq,
	getKnowledge,
	delKnowledge,
} from "@/api/knowledge";
import { useRouter } from "vue-router";
import { t } from "@/locales";
import { getModelListByCategory } from "@/api/model";
import { getPromptTemplateListByCategory } from "@/api/promptTemplate";

onMounted(() => {
	fetchData(), getModelList(), getPromptTemplateList();
});

const router = useRouter();
const message = useMessage();

// 初始化表单数据对象
const formValue = ref({
	id: "", // 知识库id
	kid: "", // 附件id
	uid: "", // 用户id
	kname: "", // 知识库名称
	share: "0", // 是否分享
	description: "", // 知识库描述
	knowledgeSeparator: "", // 知识分隔符
	questionSeparator: "", // 提问分隔符
	overlapChar: 50, // 重叠字符数
	retrieveLimit: 3, // 知识库中检索的条数
	textBlockSize: 500, // 文本块大小
	vectorModelName: "weaviate", //  向量库
	embeddingModelId: "", //  向量模型ID
	embeddingModelName: "", //  向量模型
	promptTemplateId: "", //  提示词模板ID
});

async function submitForm() {
	// 关闭弹框
	active.value = false;
	console.log(formValue.value)
	const result = await createKnowledgeReq(formValue.value);
	if (result.code == 200) {
		message.success("添加成功");
		// 重新获取数据，更新表格
		await fetchData();
	}
}

async function delKnowledgeForm(kid: string) {
	// 发起一个请求
	const req = {
		kid: kid, // 知识库id
	};
	const result = await delKnowledge(req);
	if (result.code == 200) {
		message.success("删除成功!");
	} else {
		message.error("删除失败!" + result.data.msg);
	}
	// 重新获取数据，更新表格
	await fetchData();
}

function handleActionButtonClick(row: any, action1: string): void {
	// 跳转到知识库附件页面
	router.push({ path: "/annex/t", query: { kid: row.id } });
}

function handleUpdateValue(value: string) {
	formValue.value.share = value;
}

// 定义一个激活抽屉的函数，接受一个 DrawerPlacement 类型的参数
const activate = (place: DrawerPlacement) => {
	active.value = true;
	placement.value = place;
};

// 使用 ref 来创建响应式变量
const active = ref(false);
const placement = ref<DrawerPlacement>("right");

const getVector = reactive([
	{ label: "weaviate", value: "weaviate" },
	{ label: "milvus", value: "milvus" },
]);

const getVectorModel = ref([]);
const getPromptTemplate = ref([]);

async function getModelList() {
	try {
		const res = await getModelListByCategory('vector');
		getVectorModel.value = res.rows;
	} catch (error) {
		message.error("获取模型列表失败");
	}
}

async function getPromptTemplateList() {
	try {
		const res = await getPromptTemplateListByCategory('vector');
		getPromptTemplate.value = res.rows;
	} catch (error) {
		message.error("获取提示词模板列表失败");
	}
}


const createColumns = () => {
	return [
		...(false
			? [
				{
					title: "ID",
					key: "id",
					width: 80,
					ellipsis: true,
				},
			]
			: []),
		{
			title: t("knowledge.number"),
			key: "kid",
			width: 200,
		},
		{
			title: t("knowledge.name"),
			key: "kname",
			width: 200,
		},
		{
			title: t("knowledge.description"),
			key: "description",
			width: 200,
		},
		{
			title: t("knowledge.actions"),
			key: "actions",
			width: 200,
			render: (row: any) => {
				return [
					h(
						NButton,
						{
							onClick: () => delKnowledgeForm(row.kid),
							style: "margin-left: 8px; color: #FF4500;",
							class: "table-button",
							bordered: false,
						},
						{ default: () => t("knowledge.delete") }
					),

					h(
						NButton,
						{
							onClick: () => handleActionButtonClick(row, "action3"),
							style: "margin-left: 8px; color: #32CD32;",
							class: "table-button",
							bordered: false,
						},
						{ default: () => t("knowledge.attachment") }
					),
				];
			},
		},
	];
};

const tableData = ref([]);

const pagination = reactive({
	page: 1,
	pageSize: 12,
	itemCount: 0,
	pageSizes: [12, 24, 36, 48],
	onUpdatePage: (page: number) => {
		pagination.page = page;
		fetchData();
	},
	onUpdatePageSize: (pageSize: number) => {
		pagination.pageSize = pageSize;
		pagination.page = 1;
		fetchData();
	},
});

const fetchData = async () => {
	try {
		// 发起一个请求
		const result = await getKnowledge(pagination.page, pagination.pageSize);
		if (result.code == 200) {
			tableData.value = result.rows;
			console.log('Knowledge data:', result);
			pagination.itemCount = result.total; // 根据后端返回的数据结构，使用 total 作为总数
		} else {
            // Mock data if API fails or returns error
             console.warn('API returned error, using mock data')
             useMockData()
        }
	} catch (error) {
		console.error('Fetch error:', error)
        useMockData()
	}
};

const useMockData = () => {
    tableData.value = [
        { id: '1', kid: 'k1', kname: '示例知识库', description: '这是一个示例知识库', createTime: '2024-05-20', share: '0' },
        { id: '2', kid: 'k2', kname: '项目文档', description: '项目相关文档集合', createTime: '2024-05-19', share: '1' }
    ]
    pagination.itemCount = 2
}

const handleEmbeddingModelChange = (value) => {
	const selectedOption = getVectorModel.value.find(option => option.id === value);
	formValue.value.embeddingModelName = selectedOption ? selectedOption.modelName : '';
};
</script>

<template>
  <div class="page-container p-6">
    <div class="flex items-center justify-between mb-8">
      <div>
        <h1 class="text-2xl font-bold text-gray-900 dark:text-gray-100 tracking-tight">知识库</h1>
        <p class="text-gray-500 text-sm mt-1">管理和维护您的企业知识资产</p>
      </div>
      <n-button type="primary" @click="activate('right')" class="px-6 rounded-lg font-medium shadow-sm hover:shadow-md transition-shadow">
        <template #icon>
          <span class="text-lg">+</span>
        </template>
        创建知识库
      </n-button>
    </div>

    <div class="content-panel">
      <div v-if="tableData.length > 0" class="knowledge-card-list">
        <n-grid :x-gap="24" :y-gap="24" cols="1 s:2 m:3 l:4" responsive="screen">
          <n-gi v-for="item in tableData" :key="item.id">
            <div class="group relative bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-300 cursor-pointer h-full flex flex-col shadow-sm hover:shadow-md" @click="handleActionButtonClick(item, 'action3')">
              <div class="flex items-start justify-between mb-4">
                <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-800/30">
                  <span class="text-xl font-bold">{{ item.kname ? item.kname.charAt(0).toUpperCase() : 'K' }}</span>
                </div>
                <div class="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity" @click.stop>
                  <n-button size="tiny" type="error" ghost circle @click="delKnowledgeForm(item.kid)">
                     <template #icon><span class="text-xs">✕</span></template>
                  </n-button>
                </div>
              </div>
              
              <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{{ item.kname }}</h3>
              <p class="text-sm text-gray-500 dark:text-gray-400 mb-6 line-clamp-2 flex-grow leading-relaxed">{{ item.description || '暂无描述' }}</p>
              
              <div class="flex items-center justify-between pt-4 border-t border-gray-50 dark:border-gray-700 mt-auto">
                <span class="text-xs text-gray-400 flex items-center">
                  <span class="w-1.5 h-1.5 rounded-full bg-gray-300 mr-2"></span>
                  {{ item.createTime || '2024-05-20' }}
                </span>
                <span :class="`text-xs px-2 py-0.5 rounded-full ${item.share === '1' ? 'bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400' : 'bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400'}`">
                  {{ item.share === '1' ? '公开' : '私有' }}
                </span>
              </div>
            </div>
          </n-gi>
        </n-grid>
      </div>
      <div v-else class="flex flex-col items-center justify-center py-32 text-gray-400 bg-white dark:bg-gray-800 rounded-xl border border-dashed border-gray-200 dark:border-gray-700">
        <div class="w-20 h-20 bg-gray-50 dark:bg-gray-700/50 rounded-full flex items-center justify-center mb-4">
          <span class="text-3xl grayscale opacity-50">📂</span>
        </div>
        <p class="text-lg font-medium text-gray-500">暂无知识库</p>
        <p class="text-sm text-gray-400 mt-1">点击上方按钮创建一个新的知识库</p>
      </div>

      <div class="pagination-wrapper mt-8 flex justify-end">
        <n-pagination
          v-model:page="pagination.page"
          :item-count="pagination.itemCount"
          v-model:page-size="pagination.pageSize"
          :page-sizes="pagination.pageSizes"
          show-size-picker
          @update:page="pagination.onUpdatePage"
          @update:page-size="pagination.onUpdatePageSize"
        />
      </div>
    </div>
  </div>

  <n-drawer class="knowledge-drawer" v-model:show="active" :width="600" :placement="placement"
    display-directive="show" :mask-closable="false">
    <n-drawer-content :title="$t('knowledge.createKnowledgeBase')" closable>
      <n-form ref="formRef" :model="formValue" label-placement="top" class="pt-2">
        <n-grid :cols="2" :x-gap="24" :y-gap="24">
          <n-gi :span="2">
            <n-form-item label="知识库名称" required>
              <n-input v-model:value="formValue.kname" placeholder="请输入知识库名称" size="large" />
            </n-form-item>
          </n-gi>

          <n-gi :span="2">
            <n-form-item :label="$t('knowledge.knowledgeDescription')">
              <n-input maxlength="200" type="textarea" v-model:value="formValue.description"
                placeholder="简要描述知识库内容"
                :autosize="{ minRows: 3, maxRows: 5 }" show-count />
            </n-form-item>
          </n-gi>

          <n-gi>
            <n-form-item label="向量库" required>
              <n-select :options="getVector" v-model:value="formValue.vectorModelName" placeholder="选择向量库" />
            </n-form-item>
          </n-gi>

          <n-gi>
            <n-form-item label="向量模型" required>
              <n-select :options="getVectorModel" v-model:value="formValue.embeddingModelId"
                @update:value="handleEmbeddingModelChange"
                value-field="id" label-field="modelName" placeholder="选择模型" />
            </n-form-item>
          </n-gi>
          
           <n-gi>
            <n-form-item label="提示词模板">
                <n-select
                    :options="getPromptTemplate"
                    v-model:value="formValue.promptTemplateId"
                    value-field="id"
                    label-field="templateContent"
                    placeholder="请选择提示词模板"
                    clearable
                >
                </n-select>
            </n-form-item>
          </n-gi>

           <n-gi>
            <n-form-item label="文本块大小" required>
              <n-input-number v-model:value="formValue.textBlockSize" :min="100" :max="2000" class="w-full" />
            </n-form-item>
          </n-gi>

          <n-gi>
            <n-form-item label="检索条数" required>
              <n-input-number v-model:value="formValue.retrieveLimit" :min="1" :max="20" class="w-full" />
            </n-form-item>
          </n-gi>
          
           <n-gi>
            <n-form-item label="重叠字符">
              <n-input-number v-model:value="formValue.overlapChar" :min="0" :max="200" class="w-full" />
            </n-form-item>
          </n-gi>

          <n-gi>
            <n-form-item label="是否公开">
              <n-switch v-model:value="formValue.share" checked-value="1" unchecked-value="0">
                <template #checked>公开</template>
                <template #unchecked>私有</template>
              </n-switch>
            </n-form-item>
          </n-gi>
        </n-grid>
      </n-form>

      <template #footer>
        <div class="flex justify-end space-x-3">
          <n-button @click="active = false" size="large">取消</n-button>
          <n-button type="primary" @click="submitForm" size="large">确认创建</n-button>
        </div>
      </template>
    </n-drawer-content>
  </n-drawer>
</template>

<style scoped>
.page-container {
  min-height: 100%;
}
</style>
