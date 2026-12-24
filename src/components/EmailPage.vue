<!-- The pages reached from the review email. Same colors, sizes and position as the email, so that they feel like one
     thing: when one changes, change the other too (buildEmail in the app, app/models/emails.server.ts). -->
<script lang="ts" setup>
import { onMounted, onUnmounted } from 'vue';

onMounted(() => document.documentElement.classList.add('email-page'));
onUnmounted(() => document.documentElement.classList.remove('email-page'));
</script>

<template>
  <main class="email">
    <div class="email__card">
      <slot />
    </div>
    <div class="email__footer">
      <slot name="footer" />
    </div>
  </main>
</template>

<style lang="scss">
// Light also when the device is dark, like the email.
html.email-page {
  color-scheme: light;
  background: #f5f6f8;

  body {
    display: block;
    background: #f5f6f8;
  }

  #app {
    max-width: none;
    padding: 0;
    text-align: left;
  }
}

.email {
  max-width: 560px;
  margin: 0 auto;
  padding: 24px 16px;
  font: 16px/1.6 Arial, Helvetica, sans-serif;
  color: #222;

  &__card {
    padding: 28px;
    background: #fff;
    border-radius: 8px;
  }

  &__footer {
    margin: 16px 4px 0;
    font-size: 13px;
    color: #666;

    a {
      color: #666;
      font-weight: normal;
      text-decoration: underline;
    }
  }

  h1 {
    margin: 0 0 12px;
    font-size: 20px;
    line-height: 1.4;
  }

  p {
    margin: 0 0 24px;
  }
}
</style>
