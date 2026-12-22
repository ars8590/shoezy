import { createSlice } from "@reduxjs/toolkit";

const orderSlice = createSlice({

    name: "orderSlice",

    initialState: {
        orders: JSON.parse(localStorage.getItem("orders")) || [],
    },

    reducers: {

        createOrder: (state, action) => {

            state.orders.push(action.payload);

            localStorage.setItem(
                "orders",
                JSON.stringify(state.orders)
            );

        },

    },

});

export const { createOrder } = orderSlice.actions;

export default orderSlice.reducer;