<script setup>
import moment from 'moment'
import { api } from '~/convex/_generated/api';
  const emit = defineEmits(['editExspense'])
  const props = defineProps(["expense"])
 
  const deleteExpense = useConvexMutation(api.expense.deleteExpense)
  async function delExpense(id){
    promptUser("តើអ្នកពិតជាចង់លុបចំណាយនេះ?").then(async () => {
      await deleteExpense.mutate({expenseId:id})
    });
  }
  
</script>

<template>
  <div class="mt-3">
       <h2 class="font-bold mb-3">ចំណាយថ្មីៗ</h2>
      <div class="grid grid-cols-4 bg-slate-200 p-2">
        <h2 class="font-bold">ឈ្មោះចំណាយ</h2>
        <h2 class="font-bold">ចំនួន</h2>
        <h2 class="font-bold">កាលបរិច្ឆេត</h2>
        <h2 class="font-bold"></h2>
      </div>
        <div class="grid grid-cols-4 bg-slate-50 p-2" v-for="(item, index) in expense" :key="index">
          <h2>{{item.title}}</h2>
          <h2>{{item.amount}}</h2>
          <h2>{{moment(item?._creationTime).format("DD-MMM-YYYY")}}</h2>
          <h2 class="flex gap-5">
            <LucideEdit @click="emit('editExspense',item)" class="text-blue-600 cursor-pointer" />
            <LucideTrash @click="delExpense(item?._id)" class="text-red-600 cursor-pointer" />
          </h2>
        </div>
    </div>
</template>



<style>

</style>