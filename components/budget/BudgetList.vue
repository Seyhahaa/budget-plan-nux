<script setup>
import { api } from "~/convex/_generated/api";
import CreateBudget from "./CreateBudget.vue";
import { storeToRefs } from "pinia";
const budgetStore = useBudgetStore();
const { data } = storeToRefs(budgetStore);

const showModel = ref(false);
function toggleCreateBudget() {
  showModel.value = !showModel.value;

}
</script>

<template>
  <div class="mt-7">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      <NuxtLink to="" @click="toggleCreateBudget">
        <div
          class="bg-slate-100 p-10 rounded-md items-center h-[170px] flex flex-col border-2 border-dashed cursor-pointer hover:shadow-md"
        >
          <h2 className="text-3xl">+</h2>
          <h2 class="">បង្កើតថវិការថ្មី</h2>
        </div>
      </NuxtLink>
      <CreateBudget
        :show="showModel"
        @toggleCreateBudget="toggleCreateBudget"
      />
      <div v-for="(item, index) in data" :key="index">
        <BudgedItem :budget="item" />
      </div>

      <div class="flex items-center space-x-4">
        
      </div>
    </div>
  </div>
</template>

<style></style>
