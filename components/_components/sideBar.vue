
<script setup>
import { LucideLayoutGrid, LucidePiggyBank, LucideReceiptText, LucideShieldCheck } from '#components';

  const menuList = ref([
    { id: 1, name: "Dashboard", icon: LucideLayoutGrid , path: '/' },
    { id: 2, name: "Budgets", icon: LucidePiggyBank, path: '/budget' },
    { id: 3, name: "Expenses", icon: LucideReceiptText, path: '/expense' },
   // { id: 4, name: "Upgrade", icon: LucideShieldCheck, path: '/upgrade' },
  ])
</script>

<template>
  <div className="h-screen border p-5 shadow-sm">
      <img src="/logo.svg" alt="logo" class="w-[160px] h-[100px]" />
      <div class="mt-5" v-for="(menu, index) in menuList" :key="index">
          <NuxtLink :to="menu.path"
            class="gap-2 flex text-gray-500 items-center 
                    p-5 cursor-pointer rounded-md font-medium hover:text-primary hover:bg-blue-200 ">
            <component :is="menu.icon" />
            <h2>{{ menu.name }}</h2>
          </NuxtLink>
 

      </div>
      <div class="fixed bottom-10 p-5 flex gap-2 items-center">
        <!-- <UserButton /> -->
        Profile
      </div>
    </div>
</template>

