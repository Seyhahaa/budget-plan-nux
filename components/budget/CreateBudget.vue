<script lang="ts" setup>
const props = defineProps(['show']);


</script>
<template>
  <ClientOnly>
    <BudgetModel v-show="show" ></BudgetModel>
  </ClientOnly>

</template>


<style></style>
