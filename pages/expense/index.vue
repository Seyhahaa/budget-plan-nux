<script setup>
import { api } from '~/convex/_generated/api';

const {data, isPending} = useConvexQuery(api.budget.getBudgetList,{}) 

const {data: getExpenseList} = useConvexQuery(api.expense.get, {})

</script>


<template>
  <div class="p-10">
    <h1 class="text-2xl">ការចំណាយទាំងអស់</h1>
    <div class="grid grid-cols-1 md:grid-cols-2 mt-6 gap-5">
        <div class="md:grid-cols-span-2">
        <ExpenseList :expense="getExpenseList"></ExpenseList>

        </div>
        <div class="grid gap-3">
          <h2 class="font-bold">Latest Budgets</h2>
            <div v-for="(item, index) in data" :key="index">
              <BudgedItem :budget="item" />
            </div>
        </div>
      </div>
  </div>
</template>


<style>

</style>