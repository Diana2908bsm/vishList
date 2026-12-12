<script setup lang="ts">
import type { IGift } from '../types/index'

defineProps<{
    gift: IGift
}>()

const emit = defineEmits<{
    confirm: []
    cancel: []
}>()
</script>

<template>
    <div class="modal-overlay" @click.self="emit('cancel')">
        <div class="modal">
            <div class="modal__header">
                <h3>Подтверждение</h3>
            </div>
            <div class="modal__body">
                <p>Вы уверены, что хотите {{ gift.is_reserved ? 'разбронировать' : 'забронировать' }} подарок?</p>
                <p class="modal__gift-name">{{ gift.name }}</p>
            </div>
            <div class="modal__footer">
                <button class="modal__btn modal__btn--cancel" @click="emit('cancel')">Отмена</button>
                <button class="modal__btn modal__btn--confirm" @click="emit('confirm')">Подтвердить</button>
            </div>
        </div>
    </div>
</template>

<style scoped>
.modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
}

.modal {
    background: #fff;
    border-radius: 15px;
    padding: 30px;
    max-width: 420px;
    width: 90%;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
}

.modal__header h3 {
    font-size: 22px;
    margin-bottom: 15px;
    color: #333;
}

.modal__body {
    margin-bottom: 25px;
}

.modal__body p {
    font-size: 16px;
    color: #555;
    margin-bottom: 8px;
}

.modal__gift-name {
    font-weight: bold;
    color: #333;
}

.modal__footer {
    display: flex;
    gap: 12px;
    justify-content: flex-end;
}

.modal__btn {
    padding: 10px 24px;
    border-radius: 12px;
    font-size: 15px;
    cursor: pointer;
    border: none;
    transition: background 0.2s;
}

.modal__btn--cancel {
    background: #f0f0f0;
    color: #333;
}

.modal__btn--cancel:hover {
    background: #e0e0e0;
}

.modal__btn--confirm {
    background: #AE3E43;
    color: #fff;
}

.modal__btn--confirm:hover {
    background: #90292e;
}
</style>
