<template>
    <div>
    <button class="back-button" @click="BackToOverview()">
      <img
        src="../components/icons/IconBackGrey.png"
        alt="Back icon"
        class="icon"
      />
      Back to overview
    </button>
  </div>
  
  <div class="create-house-view">
    <h1>Create new listing</h1>
  </div>
</template>
import { useRouter } from 'vue-router';
const router = useRouter();

const BackToOverview = () => {
  router.push('/');
};

<style scoped></style>
