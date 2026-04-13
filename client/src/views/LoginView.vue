<script setup>
import { authClient } from "../auth-client.js";

const loginWithKeycloak = async () => {
  await authClient.signIn.oauth2({
    providerId: "keycloak",
    callbackURL: "/dashboard",
  });
};
</script>

<template>
  <div style="display: flex; justify-content: center; align-items: center; min-height: 100vh; font-family: sans-serif;">
    <div style="text-align: center;">
      <h1>Welcome</h1>
      <p>Please sign in to continue.</p>
      <button
        @click="loginWithKeycloak"
        style="padding: 12px 24px; font-size: 16px; cursor: pointer; border: none; border-radius: 6px; background: #1a73e8; color: white;"
      >
        Sign in with Keycloak
      </button>
    </div>
  </div>
</template>
