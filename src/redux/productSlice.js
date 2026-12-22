import { createSlice } from "@reduxjs/toolkit";

const productSlice = createSlice({
  name: "productSlice",

  initialState: {
    products: JSON.parse(localStorage.getItem("products")) || [],
        cartItems: JSON.parse(localStorage.getItem("cartItems")) || [],
        
  },

  reducers: {
    addProduct: (state, action) => {
      state.products.push(action.payload);
      localStorage.setItem("products", JSON.stringify(state.products));
    },
    editProduct: (state, action) => {
      const productIndex = state.products.findIndex(
        (pr) => pr.id === action.payload.id,
      );

      if (productIndex !== -1) {
        state.products[productIndex] = action.payload;

        localStorage.setItem("products", JSON.stringify(state.products));
      }
    },
    deleteProduct: (state, action) => {
      const productIndex = state.products.findIndex(
        (pr) => pr.id === action.payload,
      );

      if (productIndex !== -1) {
        state.products.splice(productIndex, 1);

        localStorage.setItem("products", JSON.stringify(state.products));
      }
    },
    addToCart: (state, action) => {

    const cartItemIndex = state.cartItems.findIndex(
        (item) => item.id === action.payload.id
    );

    if (cartItemIndex !== -1) {

        state.cartItems[cartItemIndex].quantity++;

    } else {

        state.cartItems.push({
            ...action.payload,
            quantity: 1
        });

    }

    localStorage.setItem(
        "cartItems",
        JSON.stringify(state.cartItems)
    );

},
incrementItemQuantity: (state, action) => {

    const cartItemIndex = state.cartItems.findIndex(
        (item) => item.id === action.payload
    );

    if (cartItemIndex !== -1) {

        state.cartItems[cartItemIndex].quantity++;

    }

    localStorage.setItem(
        "cartItems",
        JSON.stringify(state.cartItems)
    );

},
decrementItemQuantity: (state, action) => {

    const cartItemIndex = state.cartItems.findIndex(
        (item) => item.id === action.payload
    );

    if (cartItemIndex !== -1) {

        state.cartItems[cartItemIndex].quantity--;

    }

    localStorage.setItem(
        "cartItems",
        JSON.stringify(state.cartItems)
    );

},
deleteCartItem: (state, action) => {

    const cartItemIndex = state.cartItems.findIndex(
        (item) => item.id === action.payload
    );

    if (cartItemIndex !== -1) {

        state.cartItems.splice(cartItemIndex, 1);

    }

    localStorage.setItem(
        "cartItems",
        JSON.stringify(state.cartItems)
    );

},
// placeOrder: (state, action) => {

//     state.orders.push(action.payload);

//     action.payload.items.forEach((item) => {

//         const productIndex = state.products.findIndex(
//             (p) => p.id === item.id
//         );

//         if (productIndex !== -1) {

//             state.products[productIndex].stock =
//                 Number(state.products[productIndex].stock) - item.quantity;

//         }

//     });

//     state.cartItems = [];

//     localStorage.setItem("orders", JSON.stringify(state.orders));

//     localStorage.setItem("products", JSON.stringify(state.products));

//     localStorage.setItem("cartItems", JSON.stringify(state.cartItems));

// },
clearCart: (state, action) => {

    state.cartItems = [];

    localStorage.removeItem("cartItems");

},

  },
});

export const {
    addProduct,
    editProduct,
    deleteProduct,
    addToCart,
    incrementItemQuantity,
    decrementItemQuantity,
    deleteCartItem,
    placeOrder,
    clearCart
} = productSlice.actions;

export default productSlice.reducer;