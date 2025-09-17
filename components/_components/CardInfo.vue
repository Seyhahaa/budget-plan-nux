<script setup>
import { LucideWallet } from '#components';
import { api } from '~/convex/_generated/api';
const { user } = useUser()
const userName = user?.value?.fullName
const {data} = useConvexQuery(api.budget.getBudget, {})
const {data: getAmountBudget, isPending} = useConvexQuery(api.budget.getCountbudget, { })
const {data: getAmountExpense} = useConvexQuery(api.expense.getAllExpense, {})

</script>


<template>
  <div v-if="isPending" class="mt-7 grid grid-cols-1 md:grid-cols-2 gap-5 lg:grid-cols-3">
    <div v-for="(item, index) in 3" :key="index" class="skeleton skeleton-animated  h-[7.5rem] border rounded-lg">
    </div>
  </div>
  <div v-else>
    <div class="mt-7 grid grid-cols-1 md:grid-cols-2 gap-5 lg:grid-cols-3">
        <div class="p-7 border rounded-lg flex justify-between items-center">
          <div>
            <h2 class="text-lg">ថវិការសរុប</h2>
            <div>
              
              <h2 class="font-bold text-2xl text-blue-600">{{ getAmountBudget }} $</h2>
            </div>
          </div>
          <LucidePiggyBank color="white" class=" bg-[#4845d2] p-3 h-12 w-12 rounded-full" />
        </div>
  
        <div class="p-7 border rounded-lg flex justify-between items-center">
          <div>
            <h2 class="text-lg">ចំណាយសរុប</h2>
            <h2 class="font-bold text-2xl text-yellow-500">{{ getAmountExpense }} $</h2>
          </div>
          <LucideReceiptCent color="white" class=" bg-[#4845d2] p-3 h-12 w-12 rounded-full" />
        </div>
  
        <div class="p-7 border rounded-lg flex justify-between items-center">
          <div>
            <h2 class="text-lg">ចំនួនថវិការ</h2>
            <h2 class="font-bold text-2xl">{{ data?.length }}</h2>
          </div>
          <LucideWallet color="white" class="bg-[#4845d2] p-3 h-12 w-12 rounded-full" />
        </div>
  
      </div>
  </div>
</template>


<style>

</style>