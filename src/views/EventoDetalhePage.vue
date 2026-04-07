<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/eventos"></ion-back-button>
        </ion-buttons>
        <ion-title>{{ event?.name }}</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content :fullscreen="true" class="ion-padding">
      <div v-if="event">
        <ion-card>
          <ion-card-header>
            <ion-card-title>{{ event.name }}</ion-card-title>
            <ion-card-subtitle>{{ event.date }} - {{ event.location }}</ion-card-subtitle>
          </ion-card-header>
          <ion-card-content>
            <p>{{ event.description }}</p>
            <ion-button expand="block" class="ion-margin-top" @click="handleToggleFavorite">
              <ion-icon slot="start" :icon="event.isFavorite ? heart : heartOutline"></ion-icon>
              {{ event.isFavorite ? 'Desfavoritar' : 'Favoritar' }}
            </ion-button>
          </ion-card-content>
        </ion-card>
      </div>
      <div v-else class="ion-text-center ion-margin-top">
        <p>Evento não encontrado.</p>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonButton, IonIcon, IonButtons, IonBackButton } from '@ionic/vue';
import { heart, heartOutline } from 'ionicons/icons';
import { useEventos, Evento } from '../data/events';

const route = useRoute();
const { getEventoById, toggleFavorite } = useEventos();
const event = ref<Evento | undefined>(undefined);

onMounted(() => {
  const eventId = Number(route.params.id);
  event.value = getEventoById(eventId);
});

const handleToggleFavorite = () => {
  if (event.value) {
    toggleFavorite(event.value.id);
    event.value.isFavorite = !event.value.isFavorite; // Atualiza o estado localmente
  }
};
</script>

<style scoped>
ion-card {
  margin-top: 20px;
}
</style>
