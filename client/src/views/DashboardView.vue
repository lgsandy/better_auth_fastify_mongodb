<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { authClient } from "../auth-client.js";

const router = useRouter();
const user = ref(null);

onMounted(async () => {
  try {
    const res = await fetch("/api/me", { credentials: "include" });
    if (res.ok) {
      const session = await res.json();
      user.value = session.user;
    }
  } catch {
    router.push("/login");
  }
});

const logout = async () => {
  await authClient.signOut();
  router.push("/login");
};
</script>

<template>
  <div style="padding: 40px; font-family: sans-serif;">
    <h1>Dashboard</h1>
    <div v-if="user">
      <p>Welcome, {{ user.name || user.email }}</p>
      <button
        @click="logout"
        style="padding: 8px 16px; font-size: 14px; cursor: pointer; border: 1px solid #ccc; border-radius: 4px; background: white;"
      >
        Sign Out
      </button>
    </div>
    <div v-else>
      <p>Loading...</p>
    </div>
  </div>
</template>
