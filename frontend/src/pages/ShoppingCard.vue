<template>
  <div>
    <navbar></navbar>
    <h1 class="title">עגלת הקניות שלי</h1>

    <b-button variant="primary" class="fixed-button" @click="emptyTheCart"
      >רוקן סל</b-button
    >

    <b-table striped hover :items="cartItems" :fields="fields" class="tablee">
      <template #cell(quantity)="data">
        <div class="quantity-control">
          <b-button
            variant="danger"
            size="sm"
            @click="decreaseQuantity(data.item)"
            >-</b-button
          >
          <span style="font-weight: bold">{{ data.item.quantity }}</span>
          <b-button
            variant="success"
            size="sm"
            @click="increaseQuantity(data.item)"
            >+</b-button
          >
        </div>
      </template>

      <template #cell(totalproduct)="data">
        <div>
          {{ data.item.price * data.item.quantity }}
        </div>
      </template>

      <template #cell(remove)="data">
        <b-button variant="danger" @click="removeProduct(data.item)">
          הסר
        </b-button>
      </template>
    </b-table>

    <div class="order-summary">
      <h2>סיכום הזמנה</h2>
      <p>סה"כ פריטים: {{ cartItems.length }}</p>
      <p>סכום כולל לתשלום: {{ getTotalPrice }}₪</p>
    </div>

    <b-button
      variant="success"
      class="btn-lg mt-3"
      @click="makeOrder"
      v-show="isProducts"
    >
      הזמן
    </b-button>
  </div>
</template>

<script>
import Navbar from "../components/Navbar.vue";
import { mapGetters, mapActions } from "vuex";
import { getUserByEmail, newOrder, getProductStockNumber } from "../api";
import Swal from "sweetalert2";

export default {
  components: {
    Navbar,
  },
  data() {
    return {
      email: localStorage.getItem("email"),
      customer: {},
      user: {},
      fields: [
        { key: "remove", label: "" },
        { key: "totalproduct", label: "סכום כולל מוצר" },
        { key: "price", label: "מחיר" },
        { key: "quantity", label: "כמות" },
        { key: "name", label: "שם מוצר" },
      ],
    };
  },
  computed: {
    ...mapGetters(["cartItems", "totalPrice"]),
    isProducts() {
      return this.cartItems.length > 0;
    },
    getTotalPrice() {
      if (this.totalPrice > 100) {
        return `שילמת מעל 100 שקל? קיבלת 10 % הנחה על הסל והמחיר הינו ${
          this.totalPrice - this.totalPrice * 0.1
        }`;
      } else {
        return this.totalPrice;
      }
    },
  },
  async mounted() {
    const cartFomOrders = this.$route.params.cart;

    if (cartFomOrders && Object.keys(cartFomOrders).length > 0) {
      for (const item of Object.values(cartFomOrders)) {
        try {
          const itemStock = await getProductStockNumber(item.product_id);
          const stock = itemStock.productQuan;

          const newItem = {
            serial_number: item.product_id,
            name: item.product_name,
            price: item.item_price,
            quantity: item.quantity,
            stock_quantity: stock,
          };

          this.addToCartInOrders(newItem);
        } catch (error) {
          console.log("Error fetching product stock:", error);
        }
      }
    }
  },
  methods: {
    ...mapActions([
      "addToCartInShoppingCard",
      "decreaseItemQuantity",
      "removeFromCart",
      "emptyCart",
      "addToCartInOrders",
    ]),

    increaseQuantity(item) {
      if (item.quantity < item.stock_quantity) {
        this.addToCartInShoppingCard(item);
      }
    },

    decreaseQuantity(item) {
      if (item.quantity > 1) {
        this.decreaseItemQuantity(item);
      }
    },
    removeProduct(item) {
      this.removeFromCart(item);
    },
    emptyTheCart() {
      this.emptyCart();
    },
    goToCheckout() {
      this.$router.push({ name: "תשלום" });
    },
    async getUserDataByEmail() {
      try {
        const result = await getUserByEmail(this.email);
        this.user = result.user.user;
        this.items = [
          {
            "שם משתמש": this.user.username,
            מייל: this.user.email,
            סיסמא: this.user.password,
            עיר: this.user.city,
            רחוב: this.user.street,
            "מספר בית": this.user.street_number,
          },
        ];
        return this.user;
      } catch (error) {
        Swal.fire({
          icon: "error",
          title: "שגיאה בחיבור",
          text: "שגיאה בשרת, אנא נסה שוב מאוחר יותר.",
        });
      }
    },
    async makeOrder() {
      this.customer = await this.getUserDataByEmail();
      const orderData = {
        order_date: new Date().toISOString(),
        customer_email: this.customer.email,
        city: this.customer.city,
        street: this.customer.street,
        street_number: this.customer.street_number,
      };

      const itemsInOrder = this.cartItems.map((item) => ({
        product_id: item.serial_number,
        quantity: item.quantity,
        item_price: parseInt(item.price),
        total_item_price: item.price * item.quantity,
      }));

      try {
        const sendOrder = await newOrder({ orderData, itemsInOrder });
        if (sendOrder.success) {
          Swal.fire({
            icon: "success",
            title: "ההזמנה בוצעה בהצלחה",
          });

          this.emptyTheCart();
          this.$router.push({ name: "דף הבית" });
        }
      } catch (error) {
        console.error("שגיאה בשליחת ההזמנה:", error);
        alert("שגיאה בשליחת ההזמנה.");
      }
    },
  },
};
</script>

<style scoped>
.fixed-button {
  position: fixed;
  top: 283px;
  left: 260px;
}
.quantity-control button {
  margin: 0 5px;
  transition: background-color 0.3s ease;
}

.quantity-control button:hover {
  background-color: #28a745;
  color: white;
}

.order-summary {
  margin-top: 20px;
  padding: 10px;
  border: 1px solid #ccc;
  background-color: #f9f9f9;
}

.order-summary h2 {
  margin-bottom: 20px;
}

.order-summary p {
  margin: 5px 0;
}

.title {
  margin-top: 150px;
}

.tablee {
  width: 80%;
  margin: auto;
  margin-top: 30px;
}
</style>
