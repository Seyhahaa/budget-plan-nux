<template>
  <div>
      <div class="fixed md:w-64 hidden md:block">
        <SideBar />
      </div>
      <div class="md:ml-64">
        <DashboardHeader />
        <slot></slot>
      </div>
    </div>
</template>

<script lang="ts" setup>
import DashboardHeader from '~/components/_components/dashboardHeader.vue';
import SideBar from '~/components/_components/sideBar.vue';


</script>

<style>

</style>