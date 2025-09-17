<script setup> 
import { useForm } from 'vee-validate';
import { toTypedSchema } from '@vee-validate/zod';
import { z } from 'zod';
const {user} = useUser()
import { api } from '~/convex/_generated/api';
const createExpense = useConvexMutation(api.expense.createExpense)

const route = useRoute()
    const { handleSubmit,errors, defineField, setValues } = useForm({
  validationSchema: toTypedSchema(
    z.object({
      title: z.string().min(4),
      amount: z.number().min(1)
    })
  )
})
const [ title, titleAltr ] = defineField("title")
const [ amount, amountAltr ] = defineField("amount")
const loading = ref(false)
const submitInput = handleSubmit(async(values)=>{
    loading.value = true

  try {
    const res = await createExpense.mutate({
      ...values,
      budgetId: route.params?.id,
      createdBy: user.value?.fullName
    })
    loading.value = false
    successMsg("ចំណាយបានរក្សាទុកដោយជោគជ័យ")
  } catch (error) {
    loading.value = false;
    showError(error)
    
  }
})

</script>
    
<template>

<div class="border p-5 rounded-lg">
      <h2 class="font-bold text-lg">បន្ថែមចំណាយថ្មី</h2>
      <div class="mt-2">
        <h2 class="text-black font-medium my-1">ឈ្មោះការចំណាយ</h2>
        <input v-model="title" type="text" placeholder="e.g Food" 
          class="focus:bg-focus-900  h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 focus:border-gray-700 focus:focus:border-brand-800"/>
          <div class="text-red-400">{{ errors?.title }}</div>
      </div>
      <div class="mt-2">
        <h2 class="text-black font-medium my-1">ចំនួនចំណាយ</h2>
        <input v-model="amount" min="1" type="number" placeholder="e.g 100"
          class="focus:bg-focus-900  h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 focus:border-gray-700 focus:focus:border-brand-800" />
          <div class="text-red-400">{{ errors?.amount }}</div>
      </div>
      <BaseBtn 
      @click="submitInput"
      :loading="loading"
       :label="'រក្សាទុក'"
       class="mt-3 w-full">
    </BaseBtn>
    </div>
</template>