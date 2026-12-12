<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';
import type { IGift } from '../types/index';
import { wishlistApi } from '../api/wishlist';
import Gifts from '@/components/gifts.vue';
import ConfirmModal from '@/components/ConfirmModal.vue';
import headerBg from '@/assets/header.png';

const pendingGift = ref<IGift | null>(null)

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

function requestConfirm(gift: IGift) {
    pendingGift.value = gift
}

async function confirmToggle() {
    if (!pendingGift.value) return
    const gift = pendingGift.value
    pendingGift.value = null
    const oldStatus = gift.is_reserved
    try {
        const updated = await wishlistApi.toggleReserve(gift.id)
        Object.assign(gift, updated)
    } catch (err) {
        console.error('Failed to toggle reserve:', err)
        gift.is_reserved = oldStatus
    }
}

function cancelToggle() {
    pendingGift.value = null
}

const sharedGifts = ref<IGift[]>([])
const dianaGifts = ref<IGift[]>([])
const danyaGifts = ref<IGift[]>([])

function updateFilteredGifts() {
    sharedGifts.value = gifts.value.filter(g => g.type === 'shared')
    dianaGifts.value = gifts.value.filter(g => g.type === 'diana')
    danyaGifts.value = gifts.value.filter(g => g.type === 'danya')
}

watch(gifts, updateFilteredGifts, { deep: true })

onMounted(() => {
    fetchGifts()
})
</script>


<template>
    <header class="header" :style="{ backgroundImage: `url(${headerBg})` }">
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
                        <Gifts :gift="item" @confirm-reserve="requestConfirm" />
                    </div>
                </div>
            </div>
            <div class="main__box" v-if="dianaGifts.length > 0">
                <h2 class="title">Диана</h2>
                <div class="main__inner">
                    <div v-for="item in dianaGifts" :key="item.id">
                        <Gifts :gift="item" @confirm-reserve="requestConfirm" />
                    </div>
                </div>
            </div>
            <div class="main__box" v-if="danyaGifts.length > 0">
                <h2 class="title">Даня</h2>
                <div class="main__inner">
                    <div v-for="item in danyaGifts" :key="item.id">
                        <Gifts :gift="item" @confirm-reserve="requestConfirm" />
                    </div>
                </div>
            </div>
        </template>
    </div>

    <ConfirmModal
        v-if="pendingGift"
        :gift="pendingGift"
        @confirm="confirmToggle"
        @cancel="cancelToggle"
    />
</template>
