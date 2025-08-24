<template>
  <div>
    <b-list-group>
      <b-list-group-item
        @click="selectCategory('כל המוצרים')"
        :class="{ active: selectedCategory === 'כל המוצרים' }"
        style="margin-bottom: 5px"
      >
        כל המוצרים
      </b-list-group-item>
    </b-list-group>
    <b-list-group
      v-for="category in categories"
      :key="category.id"
      style="margin-bottom: 10px"
    >
      <b-list-group-item
        @click="selectCategory(category)"
        :class="{ active: selectedCategory === category.category }"
        >{{ category.category }}</b-list-group-item
      >
    </b-list-group>
  </div>
</template>

<script>
import { getCategories } from "../api";

export default {
  data() {
    return {
      categories: [],
      selectedCategory: "כל המוצרים",
    };
  },
  created() {
    this.getCategories();
  },
  methods: {
    async getCategories() {
      try {
        const result = await getCategories();
        if (result.success) {
          this.categories = result.categories.rows;
        } else {
          console.error("לא הצלחנו לקבל את המידע");
        }
      } catch (error) {
        Swal.fire({
          icon: "error",
          title: "שגיאה בחיבור",
          text: "שגיאה בשרת, אנא נסה שוב מאוחר יותר.",
        });
      }
    },
    selectCategory(category) {
      if (category === "כל המוצרים") {
        this.selectedCategory = category;
      } else {
        this.selectedCategory = category.category;
      }
      this.$emit("sentCategoryName", category);
    },
  },
};
</script>

<style scoped>
.active {
  background-color: #007bff;
  font-weight: bold;
}
</style>
