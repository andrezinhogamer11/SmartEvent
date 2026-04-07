<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>SmartEvent</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content :fullscreen="true" class="ion-padding">
      <div class="ion-text-center ion-margin-top">
        <h1>Bem-vindo ao SmartEvent!</h1>
        <p>Seu guia completo para eventos locais.</p>
        <ion-button expand="block" router-link="/eventos" class="ion-margin-top">
          Ver Eventos
          <ion-icon slot="end" :icon="arrowForward"></ion-icon>
        </ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonIcon } from '@ionic/vue';
import { arrowForward } from 'ionicons/icons';
</script>

<style scoped>
ion-content {
  --background: var(--ion-color-light);
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
}

h1 {
  font-size: 2.5em;
  color: var(--ion-color-primary);
  margin-bottom: 10px;
}

p {
  font-size: 1.2em;
  color: var(--ion-color-medium);
}

ion-button {
  margin-top: 30px;
  --padding-start: 20px;
  --padding-end: 20px;
  --padding-top: 15px;
  --padding-bottom: 15px;
  font-size: 1.1em;
}
</style>
