<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Perfil / Sobre</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content :fullscreen="true" class="ion-padding">
      <ion-card>
        <ion-card-header>
          <ion-card-title>Informações do Usuário</ion-card-title>
        </ion-card-header>
        <ion-card-content>
          <ion-item>
            <ion-label position="stacked">Nome</ion-label>
            <ion-input v-model="userName" placeholder="Seu nome"></ion-input>
          </ion-item>
          <ion-item>
            <ion-label position="stacked">Email</ion-label>
            <ion-input v-model="userEmail" placeholder="seu.email@exemplo.com" type="email"></ion-input>
          </ion-item>
          <p class="ion-text-center ion-margin-top">*O nome será salvo automaticamente.</p>
        </ion-card-content>
      </ion-card>

      <ion-card class="ion-margin-top">
        <ion-card-header>
          <ion-card-title>Sobre o SmartEvent</ion-card-title>
        </ion-card-header>
        <ion-card-content>
          <p>O SmartEvent é um aplicativo desenvolvido para ajudar você a descobrir e acompanhar os melhores eventos locais, como shows, palestras, esportes e workshops.</p>
          <p>Versão: 1.0.0</p>
          <p>Desenvolvido por: Manus AI</p>
        </ion-card-content>
      </ion-card>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonInput } from '@ionic/vue';

const userName = ref("Usuário SmartEvent");
const userEmail = ref("usuario@smartevent.com");

// Exemplo de uso de watch() para reagir a mudanças no input
watch(userName, (newValue, oldValue) => {
  console.log(`Nome alterado de "${oldValue}" para "${newValue}"`);
  // Aqui você poderia salvar o nome em um armazenamento local, por exemplo
});

watch(userEmail, (newValue, oldValue) => {
  console.log(`Email alterado de "${oldValue}" para "${newValue}"`);
});
</script>

<style scoped>
ion-card {
  margin-top: 20px;
}

ion-item {
  --padding-start: 0;
  --inner-padding-end: 0;
}
</style>
