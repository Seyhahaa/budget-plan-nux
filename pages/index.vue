<script setup>
import BudgedItem from '~/components/budget/budgedItem.vue';
import CardInfo from '~/components/_components/CardInfo.vue';
import ExpenseList from '~/components/expense/ExpenseList.vue';
import { api } from '~/convex/_generated/api';
const { user } = useUser()
 const expenseStore = useExpenseStore()
  const { expenseInput } = storeToRefs(expenseStore)

  const showModel = ref(false)
function toggleCreateExpense() {
    showModel.value = !showModel.value;
  }
function editExspense(item){
  expenseInput.value = item
  toggleCreateExpense()

}


const budgetStore = useBudgetStore();
const { data } = storeToRefs(budgetStore);
const {data: getExpense} = useConvexQuery(api.expense.get,{})

</script>
<template>
  <div class="p-5">
      <h2 class="font-bold text-3xl">សួស្តី,{{ user?.fullName }}  ✌️</h2>
      <p class="text-gray-500">Here&apos;s what happenning with your money, let&apos;s Manage your Expense</p>
      <CardInfo />
      <div class="grid grid-cols-1 md:grid-cols-2 mt-6 gap-5">
        <div class="md:grid-cols-span-2">
        <Bar />
          <ClientOnly>
                <ExpenseModel v-show="showModel" @toggleCreateExpense="toggleCreateExpense"/>
          </ClientOnly>
        <ExpenseList :expense="getExpense" @editExspense="editExspense" ></ExpenseList>

        </div>
        <div class="flex flex-col gap-3">
          <h2 class="text-2xl font-bold">ថវិការថ្មីៗ</h2>
            <div v-for="(item, index) in data" :key="index">
              <BudgedItem :budget="item" />
            </div>
        </div>
      </div>
    </div>
</template>

<style>

</style>