<script lang="ts" setup>
import { useI18n } from 'vue-i18n';
import EmailPage from '../components/EmailPage.vue';

const { t } = useI18n({ useScope: 'global' });
</script>

<template>
  <EmailPage>
    <h1>{{ t('Thank you for your feedback!') }}</h1>
    <p class="last">{{ t('Your review has been saved. You can close this page.') }}</p>
    <template #footer>
      <router-link to="/">Opentrust</router-link>
    </template>
  </EmailPage>
</template>

<style scoped>
.last {
  margin: 0;
}
</style>
