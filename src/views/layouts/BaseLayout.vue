<script setup lang="ts">

</script>

<template>
  <div>这是 菜单</div>

  <div>
    <router-link :to="{name: 'space-apps-list'}">space-apps-list</router-link>
    <router-link :to="{name: 'auth-login'}">auth-login</router-link>
  </div>

  <router-view></router-view>
</template>
