<script setup>

const props = defineProps(['budget'])
  const percent = ref((props?.budget?.expense / props?.budget?.total) * 100)
</script>
<template> 
    <NuxtLink
      :to="`/expense/${budget?.budgetId}`">
      <div class="p-5 border rounded-lg hover:shadow-md cursor-pointer h-[170px]">
        <div class="flex gap-2 items-center justify-between">
          <div class="flex gap-2 items-center">
            <h2
              class="tex-3xl p-3 bg-slate-100 rounded-full 
            ">
              {{budget?.icon}}
            </h2>
          </div>
          <div class="">
            <h2 class="font-bold ">ថវិការ</h2>
            <h2 class="text-sm text-gray-500"> {{ budget?.budgetName }}</h2>
          </div>
          <h2 class="font-bold text-primary text-lg"> {{budget?.total}}$</h2>
        </div>
        <div class="mt-5">
          <div class="flex items-center justify-between mb-3">
            <h2 class="text-xs text-slate-400">
              ${{ budget?.expense }} ចំណាយអស់
            </h2>
            <h2 class="text-xs text-slate-400">
              ${{ (budget?.total) - (budget?.expense) }} នៅសល់
            </h2>
          </div>
          <div class="w-full bg-slate-300 h-2 rounded-full">
            <div v-if="isPending">loading...</div>
            <div velse
              class="bg-red-500 h-2 rounded-full " :style="{ 'width': percent + '%' }">{{  }}</div>
          </div>
        </div>
      </div>
    </NuxtLink>
</template>