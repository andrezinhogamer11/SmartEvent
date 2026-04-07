<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Favoritos</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content :fullscreen="true">
      <div v-if="favoritedEvents.length > 0">
        <ion-list>
          <EventoCard
            v-for="evento in favoritedEvents"
            :key="evento.id"
            :event="evento"
            :isFavorite="evento.isFavorite"
            @toggle-favorite="handleToggleFavorite"
            @click="goToEventDetail(evento.id)"
          />
        </ion-list>
      </div>
      <div v-else class="ion-text-center ion-padding-top">
        <ion-icon :icon="heartDislikeOutline" size="large" color="medium"></ion-icon>
        <p>Você ainda não favoritou nenhum evento.</p>
        <ion-button router-link="/eventos" fill="clear">
          Explore Eventos
          <ion-icon slot="end" :icon="arrowForward"></ion-icon>
        </ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonIcon, IonButton } from '@ionic/vue';
import EventoCard from '../components/EventoCard.vue';
import { useEventos } from '../data/events';
import { useRouter } from 'vue-router';
import { heartDislikeOutline, arrowForward } from 'ionicons/icons';

const { eventos, toggleFavorite } = useEventos();
const router = useRouter();

const favoritedEvents = computed(() => {
  return eventos.value.filter(evento => evento.isFavorite);
});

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

.ion-padding-top {
  padding-top: 40px;
}

.ion-text-center ion-icon {
  font-size: 5em;
  margin-bottom: 10px;
}

.ion-text-center p {
  font-size: 1.1em;
  color: var(--ion-color-medium);
}
</style>
