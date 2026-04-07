<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Eventos</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content :fullscreen="true">
      <ion-list>
        <EventoCard
          v-for="evento in eventos"
          :key="evento.id"
          :event="evento"
          :isFavorite="evento.isFavorite"
          @toggle-favorite="handleToggleFavorite"
          @click="goToEventDetail(evento.id)"
        />
      </ion-list>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonList } from '@ionic/vue';
import EventoCard from '../components/EventoCard.vue';
import { useEventos } from '../data/events';
import { useRouter } from 'vue-router';

const { eventos, toggleFavorite } = useEventos();
const router = useRouter();

const handleToggleFavorite = (eventId: number) => {
  toggleFavorite(eventId);
};

const goToEventDetail = (id: number) => {
  router.push(`/eventos/${id}`);
};
</script>

<style scoped>
ion-list {
  padding: 10px;
}
</style>
