<template>
  <div>
    <b-button variant="primary" class="fixed-button" @click="goToLogin"
      >חזור לדף התחברות</b-button
    >
    <h1 class="title">ברוכים הבאים לסופר ברון</h1>
    <h3 class="subtitle">יצירת משתמש חדש</h3>
    <div class="d-flex justify-content-center align-items-center">
      <b-card class="p-4" style="max-width: 800px; width: 100%">
        <b-form class="myform" @submit.prevent="onSubmit">
          <b-form-group
            id="input-group-2"
            label="שם משתמש"
            label-for="input-2"
            class="form-label"
          >
            <b-form-input
              id="input-2"
              v-model="form.username"
              required
              style="text-align: center"
            ></b-form-input>
          </b-form-group>

          <b-form-group
            id="input-group-1"
            label="מייל"
            label-for="input-1"
            class="form-label"
          >
            <b-form-input
              id="input-1"
              v-model="form.email"
              type="email"
              required
              style="text-align: center"
            ></b-form-input>
          </b-form-group>

          <b-form-group
            id="input-group-3"
            label="סיסמא"
            label-for="input-3"
            class="form-label"
          >
            <b-form-input
              id="input-3"
              type="password"
              v-model="form.password"
              required
              style="text-align: center"
            ></b-form-input>
          </b-form-group>

          <b-form-group
            id="input-group-2"
            label="עיר"
            label-for="nested-city"
            class="form-label"
          >
            <b-form-input
              id="nested-city"
              v-model="form.address.city"
              @input="filterCities"
              required
              style="text-align: center; direction: rtl"
            ></b-form-input>
            <b-list-group v-if="filteredCities.length">
              <b-list-group-item
                v-for="(city, index) in filteredCities"
                :key="index"
                @click="selectCity(city)"
                :class="{ highlight: hoveredCity === index }"
                @mouseover="hoveredCity = index"
                @mouseleave="hoveredCity = null"
              >
                {{ city }}
              </b-list-group-item>
            </b-list-group>
          </b-form-group>

          <b-form-group
            id="input-group-2"
            label="רחוב"
            label-for="nested-street"
            class="form-label"
          >
            <b-form-input
              id="nested-street"
              v-model="form.address.street"
              @input="filterStreet"
              required
              style="text-align: center; direction: rtl"
            ></b-form-input>
            <b-list-group v-if="filteredStreet.length">
              <b-list-group-item
                v-for="(street, index) in filteredStreet"
                :key="index"
                @click="selectStreet(street)"
                :class="{ highlight: hoveredStreet === index }"
                @mouseover="hoveredStreet = index"
                @mouseleave="hoveredStreet = null"
              >
                {{ street }}
              </b-list-group-item>
            </b-list-group>
          </b-form-group>

          <b-form-group
            id="input-group-2"
            label="מספר בית"
            label-for="nested-strret_number"
            class="form-label"
          >
            <b-form-input
              id="nested-strret_number"
              v-model="form.address.street_number"
              required
              style="text-align: center"
            ></b-form-input>
          </b-form-group>

          <b-form-group
            id="input-group-2"
            label="טלפון נייד"
            label-for="nested-phone"
            class="form-label"
          >
            <b-form-input
              id="nested-phone"
              v-model="form.phoneNumber"
              pattern="^(0[5][0-9][0-9]{7})$"
              required
              style="text-align: center"
            ></b-form-input>
          </b-form-group>

          <div class="d-flex justify-content-between">
            <b-button
              type="submit"
              variant="primary"
              style="border-radius: 25px"
            >
              לחץ להרשמה
            </b-button>
            <b-button
              type="reset"
              variant="danger"
              @click="onReset"
              style="border-radius: 25px"
            >
              נקה ערכים
            </b-button>
          </div>
        </b-form>
      </b-card>
    </div>
  </div>
</template>

<script>
import Swal from "sweetalert2";
import { registerUser, getCities, getStreetsByCity } from "../api.js";

export default {
  data() {
    return {
      form: {
        username: "",
        email: "",
        password: "",
        phoneNumber: "",
        address: {
          city: "",
          street: "",
          street_number: "",
        },
      },
      cities: [],
      filteredCities: [],
      hoveredCity: null,
      hoveredStreet: null,
      streets: [],
      filteredStreet: [],
    };
  },
  created() {
    this.getIsraelCities();
  },
  methods: {
    async onSubmit() {
      try {
        const result = await registerUser(this.form);
        if (result.success) {
          Swal.fire({
            icon: "success",
            title: "יצירת המשתמש בוצעה בהצלחה",
          });
          this.$router.push({ name: "התחברות" });
        }
      } catch (error) {
        Swal.fire({
          icon: "error",
          title: "שגיאה בהתחברות",
          text: error.message,
        });
      }
    },
    onReset() {
      this.form = {
        username: "",
        email: "",
        password: "",
        address: {
          city: "",
          street: "",
          street_number: "",
        },
      };
    },
    goToLogin() {
      this.$router.push({ name: "התחברות" });
    },
    async getIsraelCities() {
      this.cities = await getCities();
    },
    filterCities() {
      if (this.form.address.city.length >= 2) {
        this.filteredCities = this.cities.filter((city) =>
          city.includes(this.form.address.city)
        );
      } else {
        this.filteredCities = [];
      }
    },
    async selectCity(city) {
      this.form.address.city = city;
      this.filteredCities = [];
      this.streets = await this.getStreetByCity();
    },
    async getStreetByCity() {
      return getStreetsByCity(this.form.address.city);
    },
    filterStreet() {
      if (this.form.address.street.length >= 2) {
        this.filteredStreet = this.streets
          .filter((street) =>
            street["שם_רחוב"].includes(this.form.address.street)
          )
          .map((street) => street["שם_רחוב"]);
      } else {
        this.filteredStreet = [];
      }
    },
    selectStreet(street) {
      this.form.address.street = street;
      this.filteredStreet = [];
    },
  },
};
</script>

<style scoped>
.fixed-button {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 1000;
  border-radius: 20px;
}
.highlight {
  cursor: pointer;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
  transition: background-color 0.3s, box-shadow 0.3s;
}

.highlight:hover {
  background-color: #f0f0f0;
}
.form-label {
  font-weight: bold;
  font-size: 1.2em;
  direction: ltr;
}
</style>
