<script setup>
import { api } from "~/convex/_generated/api";
import AddExpense from "../_components/AddExpense.vue";
import BudgedItem from "~/components/budget/budgedItem.vue";
const budgetStore = useBudgetStore()
const { budgetInput, isUpdatate } = storeToRefs(budgetStore)

const route = useRoute()
const {data: getByBudget} = useConvexQuery(api.expense.getByBudget, {budgetId: route.params?.id})
const {data, isPending} = useConvexQuery(api.budget.getBudgetInfo, {budgetId: route.params?.id})
const delBudget = useConvexMutation(api.budget.deleteBudget)
function deleteBudget(){
  promptUser("តើអ្នកពិតជាចង់លុបថវិការនេះ?")
    .then(async () => {
      await delBudget.mutate({budgetId: route.params?.id})
      navigateTo("/")})
    .catch((error) => showError(error?.message));
}
const showModel = ref(false);

function toggleCreateBudget() {
  showModel.value = !showModel.value;
}

function editProduct(budget){
  toggleCreateBudget()
  budgetInput.value = budget
  isUpdatate.value = true
}
</script>


<template>
  <div class="p-10">
    <div class="flex justify-between">
      <h2 class="text-3xl font-bold flex justify-between items-center">
      ការចំណាយរបស់អ្នក
    </h2>
    <div class="flex gap-2">
      <button @click="editProduct(data)"
         class="font-semibold flex gap-2 bg-blue-600 text-white rounded-lg px-3 py-2" >
        កែប្រែ<LucideEdit3 />
    </button>
    <ClientOnly>
      <BudgetModel v-show="showModel" @toggleCreateBudget="toggleCreateBudget" ></BudgetModel>
    </ClientOnly>
      <button @click="deleteBudget" class="font-semibold flex gap-2 bg-red-500 text-white rounded-lg px-3 py-2" >
        លុប<LucideTrash2 />
    </button>
    </div>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-2 mt-6 gap-3">
      <div>
        <div v-if="isPending">Loading...</div>
      <div v-else>
        <BudgedItem :budget="data" />
      </div>
      </div>
      <AddExpense />
      </div>
      <div>
        <div>
          <ExpenseList :expense='getByBudget'/>
        </div>
      </div>
  </div>
</template>


