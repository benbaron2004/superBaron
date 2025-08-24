<template>
  <div>
    <b-button variant="primary" class="fixed-button" @click="goToHomePage"
      >חזור לדף ראשי</b-button
    >
    <h1 class="title">ההזמנות שלי</h1>
    <div v-if="orders === []"><h3 class="title2">לא בוצעו עוד הזמנות</h3></div>
    <div v-else class="accordion" role="tablist">
      <b-card
        no-body
        class="mb-1"
        v-for="(order, index) in orders"
        :key="index++"
      >
        <b-card-header header-tag="header" class="p-1" role="tab">
          <b-button
            block
            v-b-toggle="`collapse-${index}`"
            variant="info"
            class="d-flex justify-content-between align-items-center"
          >
            <span class="order-center"
              >הזמנה מספר {{ order.order_number }}</span
            >
            <span class="order-date">{{ formatDate(order.order_date) }}</span>
          </b-button>
        </b-card-header>

        <b-collapse
          :id="`collapse-${index}`"
          accordion="my-accordion"
          role="tabpanel"
        >
          <b-card-body>
            <b-card-title> הזמנה מספר {{ order.order_number }}</b-card-title>
            <b-card-sub-title class="mb-2" style="font-size: 20px"
              >תאריך הזמנה: {{ formatDate(order.order_date) }}</b-card-sub-title
            >
            <b-card-text>
              <h4>:פרטי המזמין</h4>
              <p>
                {{ order.customer_email }} :מייל<br />
                עיר: {{ order.city }} <br />
                רחוב: {{ order.street }} <br />
                מספר בית: {{ order.street_number }}
              </p>
            </b-card-text>

            <b-list-group
              flush
              v-for="product in order.items"
              :key="product.order_item_id"
            >
              <b-list-group-item>
                שם מוצר: {{ product.product_name }} | כמות:
                {{ product.quantity }} | מחיר ליחידה: {{ product.item_price }}₪
              </b-list-group-item>
            </b-list-group>
          </b-card-body>
          <b-card-footer>
            <b-button variant="danger" @click="sendOrderAgain(order.items)"
              >הזמן סל זה שוב</b-button
            >
          </b-card-footer>
        </b-collapse>
      </b-card>
    </div>
  </div>
</template>

<script>
import NavbarVue from "../components/Navbar.vue";
import { getOrdersDataByEmail, getProductStockNumber } from "../api";
import Swal from "sweetalert2";

export default {
  data() {
    return {
      orders: [],
    };
  },
  components: {
    NavbarVue,
  },
  created() {
    this.getOrders();
  },
  methods: {
    goToHomePage() {
      this.$router.push({ name: "דף הבית" });
    },
    async getOrders() {
      try {
        const result = await getOrdersDataByEmail(
          localStorage.getItem("email")
        );
        if (result.success) {
          const ordersData = result.orders.orders.rows;

          this.orders = ordersData.reduce((acc, order) => {
            let existingOrder = acc.find(
              (o) => o.order_number === order.order_number
            );

            if (!existingOrder) {
              existingOrder = {
                order_number: order.order_number,
                order_date: order.order_date,
                customer_email: order.customer_email,
                city: order.city,
                street: order.street,
                street_number: order.street_number,
                items: [],
              };
              acc.push(existingOrder);
            }

            existingOrder.items.push({
              order_item_id: order.order_item_id,
              product_id: order.product_id,
              quantity: order.quantity,
              item_price: order.item_price,
              total_item_price: order.total_item_price,
              product_name: order.name,
            });

            return acc;
          }, []);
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
    formatDate(dateString) {
      const options = { year: "numeric", month: "2-digit", day: "2-digit" };
      return new Date(dateString).toLocaleDateString("he-IL", options);
    },
    async sendOrderAgain(orderItems) {
      const itemsInStock = [];

      for (const item of orderItems) {
        const stockResponse = await getProductStockNumber(item.product_id);

        if (
          stockResponse.success &&
          stockResponse.productQuan >= item.quantity
        ) {
          itemsInStock.push(item);
        } else {
          Swal.fire({
            icon: "error",
            title: "שגיאה",
            text: `אין מספיק מלאי עבור ${item.product_name}`,
          });
          return;
        }
      }
      this.$router.push({ name: "סל הקניות", params: { cart: itemsInStock } });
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

.accordion {
  margin: auto;
  width: 50%;
}
.order-center {
  flex-grow: 1;
  text-align: center;
}

.order-date {
  white-space: nowrap;
}
</style>
