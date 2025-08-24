<template>
  <div class="login-container">
    <h1 class="title">ברוכים הבאים לסופר ברון</h1>
    <h3 class="subtitle">התחברות למשתמש קיים</h3>

    <b-form class="login-form" @submit.prevent="checkIfThereIsUser">
      <h5 class="title2">(:איזה כיף שבאת</h5>
      <b-form-input
        v-model="email"
        placeholder="כתובת מייל"
        class="my-input"
        style="border-radius: 25px"
      ></b-form-input>

      <div class="password-container">
        <b-form-input
          v-model="password"
          :type="passwordFieldType"
          placeholder="סיסמא"
          class="my-input password-input"
          style="border-radius: 25px"
        ></b-form-input>
        <b-icon
          :icon="showPassword ? 'eye-slash' : 'eye'"
          class="toggle-password"
          @click="togglePassword"
        ></b-icon>
      </div>

      <b-button pill type="submit" variant="danger" style="width: 150px"
        >כניסה</b-button
      >
      <div class="noAccount-container">
        <h5 class="noAccount">אין לך משתמש עדיין?</h5>
        <p @click="goToRegister" class="register-link">צור משתמש חדש</p>
      </div>
    </b-form>
  </div>
</template>

<script>
import { loginUser } from "../api.js";
import Swal from "sweetalert2";

export default {
  data() {
    return {
      email: "",
      password: "",
      showPassword: false,
    };
  },
  computed: {
    passwordFieldType() {
      return this.showPassword ? "text" : "password";
    },
  },
  methods: {
    togglePassword() {
      this.showPassword = !this.showPassword;
    },
    async checkIfThereIsUser() {
      if (!this.email || !this.password) {
        Swal.fire({
          icon: "warning",
          title: "שגיאה",
          text: "יש למלא את כל השדות",
        });
        return;
      }

      try {
        const result = await loginUser(this.email, this.password);

        if (result.success) {
          localStorage.setItem("email", this.email);
          Swal.fire({
            icon: "success",
            title: "התחברות מוצלחת",
            text: "!ברוך הבא לסופר ברון",
          });
          this.$router.push({ name: "דף הבית" });
        }
      } catch (error) {
        if (error && error.message === "כתובת מייל או סיסמא שגויים") {
          Swal.fire({
            icon: "error",
            title: "שגיאה בהתחברות",
            text: "כתובת המייל או הסיסמא לא נכונים",
          });
        } else {
          Swal.fire({
            icon: "error",
            title: "שגיאה בחיבור",
            text: "שגיאה בשרת, אנא נסה שוב מאוחר יותר.",
          });
        }
      }
    },
    goToRegister() {
      this.$router.push({ name: "יצירת משתמש" });
    },
  },
};
</script>

<style>
.login-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.login-form {
  margin-top: 50px;
  padding: 30px;
  border-radius: 25px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  width: 35%;
}

.my-input {
  margin-bottom: 50px;
  text-align: center;
  padding: 20px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}
.my-input:hover {
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.3);
}

.password-container {
  position: relative;
  width: 100%;
}

.password-input {
  width: 100%;
}

.toggle-password {
  position: absolute;
  top: 50%;
  right: 10px;
  transform: translateY(-50%);
  cursor: pointer;
  font-size: 20px;
}

.login-form button:hover {
  background-color: #0056b3;
}

.title {
  font-family: "M PLUS 1p", sans-serif;
  font-weight: 800;
  font-style: normal;
  font-size: 80px;
}

.subtitle {
  font-family: "M PLUS 1p", sans-serif;
  font-weight: 800;
  font-style: normal;
  font-size: 50px;
}

.title2 {
  font-family: "M PLUS 1p", sans-serif;
  font-weight: 800;
  font-style: normal;
  font-size: 30px;
  margin-bottom: 30px;
}

.checkbox {
  margin-top: 20px;
  margin-left: 80%;
}

.noAccount {
  font-family: "M PLUS 1p", sans-serif;
  font-weight: 800;
  font-style: normal;
  font-size: 20px;
  margin: 0;
}
.noAccount-container {
  display: flex;
  align-items: center;
  justify-content: center;
  direction: rtl;
  margin-top: 20px;
  gap: 30px;
}

.register-link {
  color: #007bff;
  cursor: pointer;
  text-decoration: underline;
  margin: 0;
}

.register-link:hover {
  color: #0056b3;
}
</style>
