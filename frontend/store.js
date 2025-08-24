import Vue from "vue";
import Vuex from "vuex";

Vue.use(Vuex);

export default new Vuex.Store({
  state: {
    cart: JSON.parse(localStorage.getItem("cart")) || [],
  },
  mutations: {
    ADD_TO_CART_HOME_PAGE(state, product) {
      const itemInCart = state.cart.find(
        (item) => item.serial_number === product.serial_number
      );
      if (itemInCart) {
        itemInCart.quantity += product.quantity;
      } else {
        state.cart.push({ ...product, quantity: product.quantity });
      }
      localStorage.setItem("cart", JSON.stringify(state.cart));
    },
    ADD_TO_CART_SHOPPING_CARD(state, product) {
      const itemInCart = state.cart.find(
        (item) => item.serial_number === product.serial_number
      );
      if (itemInCart) {
        itemInCart.quantity++;
      } else {
        state.cart.push({ ...product, quantity: product.quantity });
      }
      localStorage.setItem("cart", JSON.stringify(state.cart));
    },
    REMOVE_FROM_CART(state, product) {
      state.cart = state.cart.filter(
        (item) => item.serial_number !== product.serial_number
      );
      localStorage.setItem("cart", JSON.stringify(state.cart));
    },
    DECREASE_ITEM_QUANTITY(state, product) {
      const itemInCart = state.cart.find(
        (item) => item.serial_number === product.serial_number
      );
      itemInCart.quantity -= 1;
      localStorage.setItem("cart", JSON.stringify(state.cart));
    },
    EMPTY_CART(state) {
      state.cart = [];
      localStorage.setItem("cart", JSON.stringify(state.cart));
    },
    ADD_TO_CART_ORDERS_PAGE(state, product) {
      const itemInCart = state.cart.find(
        (item) => item.serial_number === product.product_id
      );
      if (itemInCart) {
        itemInCart.quantity++;
      } else {
        state.cart.push({ ...product, quantity: product.quantity });
      }
      localStorage.setItem("cart", JSON.stringify(state.cart));
    },
  },
  actions: {
    addToCartInShoppingCard({ commit }, product) {
      commit("ADD_TO_CART_SHOPPING_CARD", product);
    },
    addToCartInHomePage({ commit }, product) {
      commit("ADD_TO_CART_HOME_PAGE", product);
    },
    removeFromCart({ commit }, product) {
      commit("REMOVE_FROM_CART", product);
    },
    decreaseItemQuantity({ commit }, product) {
      commit("DECREASE_ITEM_QUANTITY", product);
    },
    emptyCart({ commit }) {
      commit("EMPTY_CART");
    },
    addToCartInOrders({ commit }, product) {
      commit("ADD_TO_CART_ORDERS_PAGE", product);
    },
  },
  getters: {
    cartItems: (state) => state.cart,
    totalPrice: (state) =>
      state.cart.reduce((total, item) => total + item.price * item.quantity, 0),
  },
});
