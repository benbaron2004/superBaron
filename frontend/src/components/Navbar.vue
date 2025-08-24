<template>
  <div>
    <b-navbar type="dark" variant="dark" class="navbar-rtl">
      <b-navbar-brand>
        <img src="@/assets/logo.png" alt="Logo" class="logo" />
        SUPER BARON
      </b-navbar-brand>

      <b-navbar-toggle target="nav-collapse"></b-navbar-toggle>

      <b-collapse id="nav-collapse" is-nav>
        <b-navbar-nav>
          <b-nav-item to="/home">
            <b-icon icon="house-door-fill"></b-icon>
            דף הבית
          </b-nav-item>

          <b-nav-item to="/shoppingCard">
            <b-icon icon="cart-dash-fill"></b-icon>
            עגלת הקניות שלי
          </b-nav-item>
        </b-navbar-nav>

        <b-navbar-nav class="mr-auto">
          <b-nav-item-dropdown>
            <template #button-content>
              <em style="margin-left: 10px">הפרטים האישיים שלי</em>
            </template>
            <b-dropdown-item href="/userProfile">הפרופיל שלי</b-dropdown-item>
            <b-dropdown-item href="/orders">דף ההזמנות שלי</b-dropdown-item>
            <b-dropdown-item @click="logout">יציאה</b-dropdown-item>
          </b-nav-item-dropdown>
        </b-navbar-nav>
      </b-collapse>
    </b-navbar>
  </div>
</template>

<script>
import { mapActions } from "vuex";
export default {
  name: "MyNavbar",
  methods: {
    ...mapActions(["emptyCart"]),
    logout() {
      localStorage.removeItem("email");
      this.emptyCart();

      this.$router.replace({ name: "התחברות" });
      window.history.pushState(null, "", "/login");
    },
  },
};
</script>

<style scoped>
.navbar-rtl {
  position: fixed;
  top: 0;
  width: 100%;
  height: 8%;
  z-index: 1000;
  direction: rtl;
  justify-content: space-between;
}
.logo {
  height: 80px;
  margin-right: 10px;
  border-radius: 50px;
}

.b-navbar-brand {
  display: flex;
  align-items: center;
}

.b-nav-item b-icon {
  margin-right: 5px;
  vertical-align: middle;
}
</style>
