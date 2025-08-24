<template>
  <div>
    <b-button variant="primary" class="fixed-button" @click="goToHomePage">
      חזור לדף ראשי
    </b-button>
    <h1 class="title">הפרופיל שלי</h1>
    <h2>{{ user.username }} ברוך הבא</h2>
    <h3>:הפרטים האישיים שלי</h3>
    <b-table striped hover :items="items" :fields="fields" class="table_style">
      <template #cell(ערכים)="data">
        <span v-if="data.item.ערכים">
          {{ data.item.ערכים }}
        </span>
        <b-button v-else variant="danger" @click="editValue(data.item)">
          הוסף ערך
        </b-button>
      </template>
    </b-table>
  </div>
</template>

<script>
import { getUserByEmail, insertEmptyValue } from "../api";
import Swal from "sweetalert2";

export default {
  data() {
    return {
      email: localStorage.getItem("email"),
      user: {},
      items: [],
      fields: ["ערכים", "פרטים"],
    };
  },
  created() {
    this.getUserByEmail();
  },
  methods: {
    async getUserByEmail() {
      try {
        const result = await getUserByEmail(this.email);
        this.user = result.user.user;
        this.items = [
          { פרטים: "username", ערכים: this.user.username },
          { פרטים: "email", ערכים: this.user.email },
          { פרטים: "password", ערכים: this.user.password },
          { פרטים: "city", ערכים: this.user.city },
          { פרטים: "street", ערכים: this.user.street },
          { פרטים: "street_number", ערכים: this.user.street_number },
          { פרטים: "phone_number", ערכים: this.user.phone_number },
        ];
      } catch (error) {
        Swal.fire({
          icon: "error",
          title: "שגיאה בחיבור",
          text: "שגיאה בשרת, אנא נסה שוב מאוחר יותר.",
        });
      }
    },
    goToHomePage() {
      this.$router.push({ name: "דף הבית" });
    },
    editValue(item) {
      Swal.fire({
        title: `הוסף ערך עבור ${item.פרטים}`,
        input: "text",
        inputPlaceholder: `הכנס ערך עבור ${item.פרטים}`,
        showCancelButton: true,
        confirmButtonText: "שמור",
        cancelButtonText: "ביטול",
        showLoaderOnConfirm: true,
        inputValidator: (value) => {
          if (!value) {
            return "עליך להכניס ערך";
          } else if (!/^(0[5][0-9]{8})$/.test(value)) {
            return "המספר אינו תקין, אנא הכנס מספר טלפון תקני";
          }
        },
        preConfirm: async (value) => {
          try {
            const result = await insertEmptyValue(
              this.email,
              item.פרטים,
              value
            );
            if (result.success) {
              await this.getUserByEmail(this.email);
              Swal.fire({
                icon: "success",
                title: "הערך נשמר במערכת",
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
      });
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
}
.table_style {
  direction: ltr;
  text-align: center;
  width: 50%;
  margin: auto;
  margin-top: 100px;
}
</style>
