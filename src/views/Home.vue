<script setup lang="ts">
import { onMounted, ref } from 'vue';
import type { IGift } from '../types/index';
import { wishlistApi } from '../api/wishlist';
import Gifts from '@/components/gifts.vue';

const gifts = ref<IGift[]>([])
const loading = ref(false)
const error = ref<string | null>(null)

async function fetchGifts() {
    loading.value = true
    error.value = null
    try {
        const data = await wishlistApi.getItems()
        gifts.value = data
    } catch (err) {
        error.value = err instanceof Error ? err.message : 'Unknown error'
        console.error('Failed to fetch gifts:', err)
    } finally {
        loading.value = false
    }
}

async function toggleReserve(gift: IGift) {
    const oldStatus = gift.is_reserved
    try {
        const updated = await wishlistApi.toggleReserve(gift.id)
        // Обновляем объект в массиве без замены ссылки
        Object.assign(gift, updated)
    } catch (err) {
        console.error('Failed to toggle reserve:', err)
        // Откат при ошибке
        gift.is_reserved = oldStatus
    }
}

const sharedGifts = ref<IGift[]>([])
const dianaGifts = ref<IGift[]>([])
const danyaGifts = ref<IGift[]>([])

function updateFilteredGifts() {
    sharedGifts.value = gifts.value.filter(g => g.type === 'shared')
    dianaGifts.value = gifts.value.filter(g => g.type === 'diana')
    danyaGifts.value = gifts.value.filter(g => g.type === 'danya')
}

// Наблюдаем за изменениями gifts и пересчитываем фильтры
import { watch } from 'vue'
watch(gifts, updateFilteredGifts, { deep: true })

onMounted(() => {
    fetchGifts()
})
</script>


<template>
    <header class="header">
        <div class="header__container container">
            <div class="header__vishlist">Вишлист</div>
            <h1 class="header__title">New Year 🎄</h1>
            <p class="header__text">Это наш общий вишлист. Здесь собраны как подарки для нас обоих, так и
                индивидуальные пожелания каждого</p>
        </div>
    </header>

    <div class="main container">
        <div v-if="loading" class="loading">Загрузка...</div>
        <div v-else-if="error" class="error">{{ error }}</div>

        <template v-else>
            <div class="main__box" v-if="sharedGifts.length > 0">
                <h2 class="title">Общее</h2>
                <div class="main__inner">
                    <div v-for="item in sharedGifts" :key="item.id">
                        <Gifts :gift="item" @toggle-reserve="toggleReserve" />
                    </div>
                </div>
            </div>
            <div class="main__box" v-if="dianaGifts.length > 0">
                <h2 class="title">Диана</h2>
                <div class="main__inner">
                    <div v-for="item in dianaGifts" :key="item.id">
                        <Gifts :gift="item" @toggle-reserve="toggleReserve" />
                    </div>
                </div>
            </div>
            <div class="main__box" v-if="danyaGifts.length > 0">
                <h2 class="title">Даня</h2>
                <div class="main__inner">
                    <div v-for="item in danyaGifts" :key="item.id">
                        <Gifts :gift="item" @toggle-reserve="toggleReserve" />
                    </div>
                </div>
            </div>
        </template>
    </div>
</template>
