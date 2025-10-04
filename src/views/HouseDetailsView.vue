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
  <div>
    <img :src="image" alt="House image" class="house-image" />

    <div class="listing-details">
      <h1 class="address">{{ location.street }}</h1>

      <div class="stats">
        <span class="stat">
          <img
            src="../components/icons/IconLocation.png"
            alt="Location icon"
            class="icon"
          />{{ location.zip }} {{ location.city }}
        </span>
        <span class="stat">
          <img
            src="../components/icons/IconPrice.png"
            alt="Price icon"
            class="icon"
          />
          {{ price.toLocaleString() }}
        </span>
        <span class="stat">
          <img
            src="../components/icons/IconSize.png"
            alt="Size icon"
            class="icon"
          />{{ size }} m²
        </span>
        <span class="stat">
          <img
            src="../components/icons/IconConstructionYear.png"
            alt="Construction year icon"
            class="icon"
          />
          Built in 1990
        </span>
        <span class="stat">
          <img
            src="../components/icons/IconBed.png"
            alt="Bed icon"
            class="icon"
          />
          {{ rooms.bedrooms }}
        </span>
        <span class="stat">
          <img
            src="../components/icons/IconBath.png"
            alt="bath icon"
            class="icon"
          />{{ rooms.bathrooms }}
        </span>
        <span class="stat">
          <img
            src="../components/icons/IconGarage.png"
            alt="Garage icon"
            class="icon"
          />
          Yes
        </span>
      </div>
      <div>
        <p>
          Lorem ipsum dolor sit amet. Nam repellat reiciendis aut corrupti
          architecto id beatae nisi. Et nihil sapiente et recusandae soluta vel
          quis nostrum. Non aperiam corporis et adipisci fugit ut quod tempore
          ut autem dignissimos et fugiat voluptatum vel error autem.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup></script>

<style scoped></style>
