<template>
  <div className="p-5 shadow-sm border-b flex justify-between">
    <div></div>
    <div>
      <div>
        <SignedIn>
          <UserButton />
        </SignedIn>
      </div>
      <div>
      <SignedOut>
        <SignInButton />
      </SignedOut>
    </div>
    </div>
    
  </div>
</template>

<script lang="ts" setup>
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/nuxt/components";
</script>

<style></style>
