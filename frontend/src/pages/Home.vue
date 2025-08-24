<template>
  <div>
    <navbar></navbar>
    <div class="under">
      <!-- שדה חיפוש עם אייקונים -->
      <b-input-group class="mb-2 search">
        <b-input-group-prepend is-text>
          <b-icon icon="search"></b-icon>
        </b-input-group-prepend>

        <b-form-input
          v-model="textSearch"
          placeholder="הכנס מוצר לחיפוש..."
          class="search"
        ></b-form-input>

        <b-input-group-append is-text>
          <b-icon
            icon="x-lg"
            @click="clearSearch"
            style="cursor: pointer; display: flex; align-items: center"
          ></b-icon>
        </b-input-group-append>
      </b-input-group>

      <!-- הקונטיינר הראשי של המוצרים והקטגוריות -->
      <div class="container">
        <div class="row">
          <!-- עמודת המוצרים -->
          <div class="col-md-10">
            <div class="row mt-3">
              <div
                class="col-md-3 mb-4"
                v-for="product in filterProducts"
                :key="product.serial_number"
              >
                <!-- הצגת מוצר עם תמונה בעזרת Lazy Loading -->
                <product :product="product" class="mr-8"></product>
              </div>
            </div>
          </div>

          <!-- עמודת הקטגוריות -->
          <div class="col-md-2">
            <div class="list-group mt-3">
              <categories @sentCategoryName="filterByCategoryName"></categories>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Navbar from "../components/Navbar.vue";
import product from "../components/product.vue";
import categories from "../components/categories.vue";
import { getProducts } from "../api.js";
import Swal from "sweetalert2";

export default {
  components: { Navbar, product, categories },
  data() {
    return {
      products: [],
      textSearch: "",
      selectedCategory: "כל המוצרים",
    };
  },
  created() {
    this.getAllProducts(); // טעינה מראש של כל המוצרים
  },
  methods: {
    async getAllProducts() {
      try {
        const result = await getProducts(); // קריאה לשרת להבאת כל המוצרים
        if (result.success) {
          this.products = result.products.rows; // שמירת המוצרים במערך
        } else {
          Swal.fire({
            icon: "error",
            title: "שגיאה",
            text: "לא הצלחנו לקבל את המידע.",
          });
        }
      } catch (error) {
        Swal.fire({
          icon: "error",
          title: "שגיאה בחיבור",
          text: "שגיאה בשרת, אנא נסה שוב מאוחר יותר.",
        });
      }
    },
    filterByCategoryName(category) {
      this.selectedCategory = category;
    },
    clearSearch() {
      this.textSearch = ""; // איפוס שדה החיפוש
    },
  },
  computed: {
    filterProducts() {
      let filtered = this.products;

      if (this.selectedCategory !== "כל המוצרים") {
        filtered = filtered.filter((product) =>
          product.category.includes(this.selectedCategory.category)
        );
      }

      if (this.textSearch) {
        filtered = filtered.filter((product) =>
          product.name.includes(this.textSearch)
        );
      }

      return filtered; // החזרת רשימת המוצרים המסוננים
    },
  },
};
</script>

<style scoped>
.list-group {
  position: sticky;
  top: 100px;
  width: 200px;
  padding: 10px;
  border: 5px solid #ccc;
  background-color: #f8f9fa;
  border-radius: 5px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  height: 700px;
  overflow-y: auto;
}

.search {
  margin: auto;
  width: 50%;
  text-align: center;
  direction: rtl;
  border-radius: 2px;
  box-sizing: border-box;
}

.under {
  padding-top: 80px;
}

.container {
  max-width: 1500px;
}

.row .col-md-3 {
  display: flex;
  justify-content: center;
}
</style>
