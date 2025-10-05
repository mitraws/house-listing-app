<template>
  <div>
    <span class="back-button">
      <img
        src="../components/icons/IconBack.png"
        alt="Back icon"
        class="icon"
      />
      <button @click="BackToOverview()">Back to overview</button>
    </span>
  </div>
  <div v-if="loading">Loading...</div>
  <div v-if="error" class="error-message">{{ error }}</div>
  <div v-else-if="house">
    <img :src="house.image" alt="House image" class="house-image" />

    <div class="listing-details">
      <h1 class="address">{{ house.location.street }}</h1>

      <div class="stats">
        <span class="stat">
          <img
            src="../components/icons/IconLocation.png"
            alt="Location icon"
            class="icon"
          />{{ house.location.zip }} {{ house.location.city }}
        </span>
        <span class="stat">
          <img
            src="../components/icons/IconPrice.png"
            alt="Price icon"
            class="icon"
          />
          € {{ house.price.toLocaleString() }}
        </span>
        <span class="stat">
          <img
            src="../components/icons/IconSize.png"
            alt="Size icon"
            class="icon"
          />{{ house.size }} m²
        </span>
        <span class="stat">
          <img
            src="../components/icons/IconConstructionYear.png"
            alt="Construction year icon"
            class="icon"
          />
          Built in {{ house.constructionYear }}
        </span>
        <span class="stat">
          <img
            src="../components/icons/IconBed.png"
            alt="Bed icon"
            class="icon"
          />
          {{ house.rooms.bedrooms }}
        </span>
        <span class="stat">
          <img
            src="../components/icons/IconBath.png"
            alt="bath icon"
            class="icon"
          />{{ house.rooms.bathrooms }}
        </span>
        <span class="stat">
          <img
            src="../components/icons/IconGarage.png"
            alt="Garage icon"
            class="icon"
          />
          {{ house.hasGarage ? 'Yes' : 'No' }}
        </span>
      </div>
      <div>
        <p>
          {{ house.description }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { getHouseById } from '@/api'
import { defineProps, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const props = defineProps({
  id: { type: String, required: true },
})

const house = ref(null)
const loading = ref(false)
const error = ref(null)

onMounted(async () => {
  error.value = house.value = null
  loading.value = true

  try {
    house.value = await getHouseById(props.id)
  } catch (error) {
    console.error('Error fetching house:', error)
    error.value = error.toString()
  } finally {
    loading.value = false
  }
})

const BackToOverview = () => {
  router.push('/')
}
</script>

<style scoped></style>
