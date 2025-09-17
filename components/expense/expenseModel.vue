
<script setup>
import { ErrorMessage, Field, Form } from 'vee-validate';
import * as Yup from "yup";
import { api } from '~/convex/_generated/api';
const route = useRoute()
const { user } = useUser()
const props = defineProps(['show']);
const emit = defineEmits(['toggleCreateExpense']);
  const expenseStore = useExpenseStore()
  const { expenseInput, isUpdatate } = storeToRefs(expenseStore)
const titleAtr = Yup.string().required("សូមបញ្ចូលឈ្មោះថវិការ").min(4, "ត្រូវមានអក្សរចាប់ពី 4 តួឡើងទៅ")
const amountAtr = Yup.number().required("សូមបញ្ចូលចំនួនសរុប").min(1, "ត្រូវមានចំនួនចាប់ពី 1 លើស")
const loading = ref(false)
const updataExpense = useConvexMutation(api.expense.updateExpense)

const submitInput = async(values)=>{
    loading.value = true

  try {
    const res = await updataExpense.mutate({
      ...values,
      budgetId: expenseInput.value.budgetId,
      expenseId: expenseInput.value._id,
      createdBy: user.value?.fullName
    })
    loading.value = false
    loading.value = false;
    expenseInput.value = {id: "",title: "", amount: 0}
    emit('toggleCreateExpense')
    successMsg("ចំណាយបានរក្សាទុកដោយជោគជ័យ")
  } catch (error) {
    loading.value = false;
    showError(error)
    
  }
}

</script>
<template>
  <BaseModel v-show="show">
    <template #title class="flex justify-between">
      <h1 class="">បង្កើតចំណាយថ្មី</h1>
      <button @click="emit('toggleCreateExpense')">✕</button>
    </template>
    <template #body>
      <Form @submit="submitInput">
        <div class="mt-2">
        <h2 class="text-black font-medium my-1">ឈ្មោះការចំណាយ</h2>
        <Field v-model="expenseInput.title" type="text" placeholder="e.g Food" name="title" :rules="titleAtr"
          class="focus:bg-focus-900  h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 focus:border-gray-700 focus:focus:border-brand-800"/>
          <ErrorMessage name="title" class="text-red-400" />
      </div>
      <div class="my-2">
        <h2 class="text-black font-medium my-1">ចំនួនចំណាយ</h2>
        <Field v-model="expenseInput.amount" min="1" type="number" placeholder="e.g 100" name="amount" :rules="amountAtr"
          class="focus:bg-focus-900  h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 focus:border-gray-700 focus:focus:border-brand-800" />
          <ErrorMessage name="amount" class="text-red-400" />
      </div>
      <BaseBtn :loading="loading" :label="isUpdatate ? 'រក្សាទុក' : 'បង្កើត'" class="w-full"/>
    </Form>
    </template>
  </BaseModel>
</template>
<style>

</style>