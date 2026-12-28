
import { createSlice } from "@reduxjs/toolkit";

const getSavedCarts = () => {
    return JSON.parse(localStorage.getItem("cartItemsByUser")) || {
        guest: [],
    };
};

const saveCarts = (cartItemsByUser) => {
    localStorage.setItem(
        "cartItemsByUser",
        JSON.stringify(cartItemsByUser)
    );
};

const productSlice = createSlice({
    name: "productSlice",

    initialState: {
        products: JSON.parse(localStorage.getItem("products")) || [],
        cartItemsByUser: getSavedCarts(),
    },

    reducers: {
        // PRODUCTS
        addProduct: (state, action) => {
            state.products.push(action.payload);

            localStorage.setItem(
                "products",
                JSON.stringify(state.products)
            );
        },

        editProduct: (state, action) => {
            const productIndex = state.products.findIndex(
                (product) => product.id === action.payload.id
            );

            if (productIndex !== -1) {
                state.products[productIndex] = action.payload;

                localStorage.setItem(
                    "products",
                    JSON.stringify(state.products)
                );
            }
        },

        deleteProduct: (state, action) => {
            const productIndex = state.products.findIndex(
                (product) => product.id === action.payload
            );

            if (productIndex !== -1) {
                state.products.splice(productIndex, 1);

                localStorage.setItem(
                    "products",
                    JSON.stringify(state.products)
                );
            }
        },

        // ADD TO CART
        // payload: { userId, product }
        addToCart: (state, action) => {
            const { userId, product } = action.payload;
            const cartKey = userId || "guest";

            if (!state.cartItemsByUser[cartKey]) {
                state.cartItemsByUser[cartKey] = [];
            }

            const cartItems = state.cartItemsByUser[cartKey];

            const existingItem = cartItems.find(
                (item) => item.id === product.id
            );

            if (existingItem) {
                existingItem.quantity++;
            } else {
                cartItems.push({
                    ...product,
                    quantity: 1,
                });
            }

            saveCarts(state.cartItemsByUser);
        },

        // INCREMENT QUANTITY
        // payload: { userId, productId }
        incrementItemQuantity: (state, action) => {
            const { userId, productId } = action.payload;
            const cartKey = userId || "guest";

            const cartItem = state.cartItemsByUser[cartKey]?.find(
                (item) => item.id === productId
            );

            if (cartItem) {
                cartItem.quantity++;
            }

            saveCarts(state.cartItemsByUser);
        },

        // DECREMENT QUANTITY
        decrementItemQuantity: (state, action) => {
            const { userId, productId } = action.payload;
            const cartKey = userId || "guest";

            const cartItem = state.cartItemsByUser[cartKey]?.find(
                (item) => item.id === productId
            );

            if (cartItem && cartItem.quantity > 1) {
                cartItem.quantity--;
            }

            saveCarts(state.cartItemsByUser);
        },

        // DELETE CART ITEM
        deleteCartItem: (state, action) => {
            const { userId, productId } = action.payload;
            const cartKey = userId || "guest";

            if (state.cartItemsByUser[cartKey]) {
                state.cartItemsByUser[cartKey] =
                    state.cartItemsByUser[cartKey].filter(
                        (item) => item.id !== productId
                    );
            }

            saveCarts(state.cartItemsByUser);
        },

        // CLEAR ONLY THE SELECTED USER'S CART
        clearCart: (state, action) => {
            const cartKey = action.payload || "guest";

            state.cartItemsByUser[cartKey] = [];

            saveCarts(state.cartItemsByUser);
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
    clearCart,
} = productSlice.actions;

export default productSlice.reducer;
