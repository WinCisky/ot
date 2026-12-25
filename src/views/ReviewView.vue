<script lang="ts" setup>
import { computed, onMounted, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { useMeta } from 'vue-meta';
import { useRoute, useRouter } from 'vue-router';
import EmailPage from '../components/EmailPage.vue';
import Star from '../components/icons/Star.vue';
import { supabase } from '../supabase';
import type { Database } from '../types/supabase';

const REVIEW_URL = 'https://opentrust.fly.dev/api/reviews';

const { t } = useI18n({ useScope: 'global' });
const route = useRoute();
const router = useRouter();
useMeta({ title: t('Leave a review') });

// Old emails have the store, the order and the name after the "?".
const read = (...values: unknown[]) => values.find((value) => typeof value === 'string' && value) as string | undefined ?? '';
const shop = read(route.params.shop, route.query.shop);
const order = read(route.params.uuid, route.query.order);

const shopName = ref('');
const ready = ref(false);
const score = ref(0);
const description = ref('');
const error = ref('');
const sending = ref(false);

watch([score, description], () => { error.value = ''; });

const title = computed(() => shopName.value
  ? t('How was your order from {store}?', { store: shopName.value })
  : t('How was your order?'));

onMounted(async () => {
  try {
    const { data } = await supabase.from('shop_names').select().eq('shop', shop);
    const rows = data as Database['public']['Views']['shop_names']['Row'][] | null;
    shopName.value = rows?.[0]?.name ?? '';
  } finally {
    ready.value = true;
  }
});

async function submit() {
  if (sending.value) return;
  error.value = !score.value ? t('Choose a score from 1 to 5 stars.')
    : !description.value.trim() ? t('Write a few words about your order.')
    : '';
  if (error.value) return;

  sending.value = true;
  const response = await fetch(`${REVIEW_URL}/${encodeURIComponent(order)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ description: description.value, score: score.value, name: read(route.query.name) }),
  }).catch(() => null);
  sending.value = false;

  // 409: this order already has a review
  if (response?.ok || response?.status === 409) router.push('/thanks');
  else error.value = response?.status === 404
    ? t('This link is not valid.')
    : t('Your review was not saved. Please try again.');
}
</script>

<template>
  <EmailPage>
    <form novalidate @submit.prevent="submit">
      <!-- Keeps its place while the store name arrives, so that nothing jumps. -->
      <h1 :style="{ visibility: ready ? 'visible' : 'hidden' }">{{ title }}</h1>

      <fieldset class="stars">
        <legend>{{ t('Your score') }}</legend>
        <label v-for="n in 5" :key="n" :class="{ active: score >= n }">
          <input v-model="score" type="radio" name="score" :value="n" :aria-label="t('{n} out of 5', { n })">
          <span aria-hidden="true"><Star /></span>
        </label>
      </fieldset>

      <label class="label" for="description">{{ t('Your review') }}</label>
      <textarea id="description" v-model="description" rows="5" maxlength="2000"
        :placeholder="t('What did you like? What could be better?')"></textarea>

      <p v-if="error" class="error" role="alert">{{ error }}</p>
      <button type="submit" :disabled="sending">{{ sending ? t('Sending…') : t('Publish your review') }}</button>
    </form>

    <template #footer>
      {{ t('Your review will be public, next to the first letters of your email address.') }}
      <template v-if="shopName">{{ t('Opentrust collects reviews on behalf of {store}.', { store: shopName }) }}</template>
      <br><router-link to="/privacy">{{ t('Privacy Policy') }}</router-link>
    </template>
  </EmailPage>
</template>

<style scoped lang="scss">
.stars {
  display: flex;
  margin: 0 0 20px;
  padding: 0;
  border: 0;

  label {
    // Room for a finger, without moving the first star away from the margin.
    padding: 0 8px 0 0;
    font-size: 40px;
    line-height: 48px;
    color: #d1d5db;
    cursor: pointer;

    &.active {
      color: #f59e0b;
    }
  }

  input {
    position: absolute;
    opacity: 0;
    pointer-events: none;

    &:focus-visible + span {
      outline: 2px solid #2563eb;
      border-radius: 4px;
    }
  }
}

legend,
.label {
  display: block;
  padding: 0;
  font-weight: bold;
}

textarea {
  display: block;
  width: 100%;
  box-sizing: border-box;
  margin: 6px 0 24px;
  padding: 12px;
  border: 1px solid #cbd0d8;
  border-radius: 6px;
  background: #fff;
  color: #222;
  font: inherit;
  resize: vertical;

  &:focus {
    border-color: #2563eb;
    outline: 1px solid #2563eb;
  }

  &::placeholder {
    color: #6b7280;
  }
}

.error {
  margin: 0 0 16px;
  color: #b91c1c;
}

button {
  padding: 12px 22px;
  border: 0;
  border-radius: 6px;
  background: #2563eb;
  color: #fff;
  font: bold 16px/1.6 Arial, Helvetica, sans-serif;

  &:hover {
    background: #1d4ed8;
  }

  &:disabled {
    opacity: .6;
    cursor: default;
  }
}
</style>
