<script setup>
import { api } from '~/convex/_generated/api';
import { ErrorMessage, Field, Form } from 'vee-validate';
import * as Yup from "yup";
import EmojiPicker from 'vue3-emoji-picker'
const route = useRoute()

// import css
import 'vue3-emoji-picker/css'
import Input from '../Input.vue';

const budgetStore = useBudgetStore()
const { budgetInput, isUpdatate } = storeToRefs(budgetStore)
console.log(isUpdatate.value)
const {user} = useUser()
const selectEmoji = ref('🤗')

const props = defineProps(['show','budgetInfo']);
const emit = defineEmits(['toggleCreateBudget']);


const loading = ref(false)

const createBudget = useConvexMutation(api.budget.createBudget)
const updataBudget = useConvexMutation(api.budget.updateBudget)

const submitInput = async(values) => {
  loading.value = true

  try {
      if(isUpdatate.value){
      const res = await updataBudget.mutate({
        ...values,
        budgetId: route.params?.id,
        icon:budgetInput.value.icon,
        createdBy: user.value?.fullName
      })
    }else{
      const res = await createBudget.mutate({
        ...values,
        icon:budgetInput.value.icon,
        createdBy: user.value?.fullName
      })
    }
    isUpdatate.value = false
    loading.value = false
    successMsg("ថវិការបានបង្កើតដោយជោគជ័យ")
    emit('toggleCreateBudget')
    budgetInput.value = {title: '', amount: null, icon: ''}
  } catch (error) {
    loading.value = false;
    showError(error)
    
  }
}
function onSelectEmoji(emoji){
  budgetInput.value.icon = emoji.i
  openEmoji.value = false
} 
const openEmoji = ref(false)
function setOpenEmojiPicker(){
  openEmoji.value = !openEmoji.value
}


const titleAtr = Yup.string().required("សូមបញ្ចូលឈ្មោះថវិការ").min(4, "ត្រូវមានអក្សរចាប់ពី 4 តួឡើងទៅ")
const amountAtr = Yup.number().required("សូមបញ្ចូលចំនួនសរុប").min(1, "ត្រូវមានចំនួនចាប់ពី 1 លើស")
</script>


<template>
  <BaseModel v-show="show">
    <template #title class="flex justify-between">
      <h1 class="">បង្កើតថវិការថ្មី</h1>
      <button @click="emit('toggleCreateBudget')">✕</button>
    </template>
    <template #body>
      <Form @submit="submitInput">
        <div class="mt-2">
          <button 
                  class="text-2xl border px-5 py-2 rounded-lg"
                  @click.prevent="setOpenEmojiPicker">{{ budgetInput?.icon ? budgetInput?.icon : 'ជ្រើសរើសអេម៉ូជី' }}
          </button>
          <div class="absolute z-50">
            <EmojiPicker v-show="openEmoji" :native="true" @select="onSelectEmoji" />
          </div>
        </div>
        
      <div class="mt-2">
        <!-- <Input v-model="budgetInput.title" type="'text'" placeholder="'e.g 100'"/> -->
        <h3>ឈ្មោះថវិការ</h3>
          <Field v-model="budgetInput.title" type="text" placeholder="e.g 100" name="title" :rules="titleAtr"
          class="focus:bg-focus-900  h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 focus:border-gray-700 focus:focus:border-brand-800" />
          <ErrorMessage name="title" class="text-red-400" />

          
      </div>
      <div class="my-2">
        <h3>ចំនួនសរុប</h3>
          <Field v-model="budgetInput.amount" min="1" type="number" placeholder="e.g 100" name="amount" :rules="amountAtr"
          class="focus:bg-focus-900  h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 focus:border-gray-700 focus:focus:border-brand-800" />
          <ErrorMessage name="amount" class="text-red-400" />
      </div>
      <BaseBtn :loading="loading" :label="isUpdatate ? 'រក្សាទុក' : 'បង្កើត'" class="w-full"/>
    </Form>
    </template>
    <template #footer>
    </template>
  </BaseModel>
</template>


<style>

</style>