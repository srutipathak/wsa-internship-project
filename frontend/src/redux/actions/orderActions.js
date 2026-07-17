import api from "../../utils/api";

import {
  createOrderRequest,
  createOrderSuccess,
  createOrderFail,
  paymentRequest,
  paymentSuccess,
  paymentFail,
  myOrdersRequest,
  myOrdersSuccess,
  myOrdersFail,
  orderDetailsRequest,
  orderDetailsSuccess,
  orderDetailsFail,
} from "../slices/orderSlice";

//create order
export const createOrder = (items, restaurant) => async (dispatch) => {
  try {
    dispatch(createOrderRequest());

    const { data } = await api.post(
      "/v1/eats/orders/new",
      { orderItems: items, restaurant },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    dispatch(createOrderSuccess(data.order));
    console.log("ORDER ITEMS:", items);
  } catch (error) {
    dispatch(createOrderFail(error.response?.data?.message));
  }
};

//payment
export const payment = (items,restaurant) => async (dispatch) => {
  try {
    dispatch(paymentRequest());
    const { data } = await api.post("/v1/payment/process",{ items, restaurant },
      {
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
    if(data.url){
        window.location.assign(data.url)
    }
    dispatch(paymentSuccess());
  } catch (error) {
    dispatch(paymentFail(error.response?.data?.message));
  }
};

//my orders
export const myOrders = () => async (dispatch, getState) => {
  try {
    dispatch(myOrdersRequest());

    const { data } = await api.get("/v1/eats/orders/me/myOrders");

console.log("ORDER RESPONSE:", data);

dispatch(myOrdersSuccess(data?.orders || []));
  } catch (error) {
    dispatch(myOrdersFail(error.response?.data?.message));
  }
};

//order details
export const getOrderDetails = (id) => async (dispatch) => {
  try {
    dispatch(orderDetailsRequest());
    const { data } = await api.get(`/v1/eats/orders/${id}`)
    
    dispatch(orderDetailsSuccess(data.order));
  } catch (error) {
    dispatch(orderDetailsFail(error.response?.data?.message));
  }
};
