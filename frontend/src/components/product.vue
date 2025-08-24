<template>
  <b-card
    :title="product.name"
    :img-src="require(`@/${product.image_url}`)"
    img-alt="Image"
    img-top
    fluid
    class="product-card"
  >
    <b-card-text> מחיר : {{ product.price }} </b-card-text>

    <div class="quantity-control">
      <b-button variant="danger" size="sm" @click="decreaseQuantity()"
        >-</b-button
      >
      <b-form-input
        id="input-small"
        size="sm"
        v-model="selectedQuantity"
        class="quantity-input"
        @input="validateInput(product)"
        @keypress="onlyPositiveNumbers"
      ></b-form-input>

      <b-button variant="success" size="sm" @click="increaseQuantity()"
        >+</b-button
      >
    </div>
    <div>
      <template v-if="product.stock_quantity > 0">
        <b-button
          variant="danger"
          @click="addProduct(product)"
          style="border-radius: 25px; margin-top: 15px"
        >
          הוספה לסל
        </b-button>
      </template>
      <template v-else>
        <h6 style="color: red; margin-top: 15px">המוצר לא זמין במלאי</h6>
      </template>
    </div>
  </b-card>
</template>

<script>
import { mapActions } from "vuex";

export default {
  name: "Product",
  props: {
    product: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      selectedQuantity: 1,
    };
  },
  methods: {
    ...mapActions(["addToCartInHomePage"]),

    addProduct(product) {
      const productToAdd = {
        ...product,
        quantity: this.selectedQuantity,
      };

      this.addToCartInHomePage(productToAdd);

      this.makeToast(
        `${product.name} נוסף לסל! (${this.selectedQuantity} יחידות)`
      );
    },

    validateInput(prod) {
      if (this.selectedQuantity > prod.stock_quantity) {
        this.$bvToast.toast(`הגעת למלאי המקסימלי`, {
          title: `${prod.name}`,
          variant: "danger",
          solid: true,
          toaster: "b-toaster-bottom-right",
        });
        this.selectedQuantity = prod.stock_quantity;
      }
      if (this.selectedQuantity === "") {
        this.selectedQuantity = 1;
      }
    },

    onlyPositiveNumbers(event) {
      const value = event.key;
      const currentValue = this.selectedQuantity.toString();

      if (
        (currentValue === "0" &&
          value !== "Backspace" &&
          value !== "Tab" &&
          value !== "Enter") ||
        (currentValue === "" && value === "0")
      ) {
        event.preventDefault();
      }
      if (
        !/[1-9]/.test(value) &&
        value !== "Backspace" &&
        value !== "Tab" &&
        value !== "Enter"
      ) {
        event.preventDefault();
      }
    },

    increaseQuantity() {
      if (this.selectedQuantity < this.product.stock_quantity) {
        this.selectedQuantity++;
      }
    },

    decreaseQuantity() {
      if (this.selectedQuantity > 1) {
        this.selectedQuantity--;
      }
    },

    makeToast(message, variant = "success") {
      this.$bvToast.toast(message, {
        title: `מוצר נוסף לסל`,
        variant: variant,
        solid: true,
        toaster: "b-toaster-bottom-right",
      });
    },
  },
};
</script>

<style scoped>
.product-card {
  width: 250px;
  height: 400px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.product-card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.quantity-control {
  display: flex;
  align-items: center;
  justify-content: center;
}

.quantity-input {
  width: 50px;
  text-align: center;
  direction: ltr;
}
</style>
