<template>
  <ion-card>
    <ion-item lines="none">
      <ion-label>
        <h2>{{ event.name }}</h2>
        <p>{{ event.date }} - {{ event.location }}</p>
      </ion-label>
      <ion-button fill="clear" @click="toggleFavorite">
        <ion-icon :icon="isFavorite ? heart : heartOutline" :color="isFavorite ? 'danger' : ''"></ion-icon>
      </ion-button>
    </ion-item>
    <ion-card-content>
      <p>{{ event.description }}</p>
    </ion-card-content>
  </ion-card>
</template>

<script setup lang="ts">
import { defineProps, defineEmits } from 'vue';
import { IonCard, IonItem, IonLabel, IonButton, IonIcon, IonCardContent } from '@ionic/vue';
import { heart, heartOutline } from 'ionicons/icons';

const props = defineProps({
  event: { type: Object, required: true },
  isFavorite: { type: Boolean, default: false },
});

const emits = defineEmits(['toggle-favorite']);

const toggleFavorite = () => {
  emits('toggle-favorite', props.event.id);
};
</script>

<style scoped>
ion-card {
  margin-bottom: 15px;
}

ion-item {
  --padding-start: 0;
  --inner-padding-end: 0;
}

ion-label h2 {
  font-weight: bold;
}

ion-label p {
  font-size: 0.8em;
  color: var(--ion-color-medium);
}

ion-icon {
  font-size: 1.5em;
}
</style>
