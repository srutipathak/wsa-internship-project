//fetch cart
//add items
//update quantity
//remove items
//handle loading and errors

import api from "../../utils/api";
import {
  cartRequest,
  cartSuccess,
  cartFail,
  updateCartSuccess,
  removeCartSuccess,
  clearCart,
} from "../slices/cartSlice";

// Fetch cart items
export const fetchCartItems = () => async (dispatch) => {
  try {
    dispatch(cartRequest());

    const { data } = await api.get("/v1/eats/cart/get-cart");

    dispatch(
      cartSuccess({
        cartItems: data.data.items,
        restaurant: data.data.restaurant,
      }),
    );
    console.log("CART API", data.data);
  } catch (error) {
    dispatch(cartFail(error.response?.data?.message));
  }
};

// Add item to cart
export const addItemToCart =
  (foodItemId, restaurantId, quantity) => async (dispatch, getState) => {
    try {
      dispatch(cartRequest());
      const { user } = getState().user;
      const { data } = await api.post("/v1/eats/cart/add-to-cart", {
        userId: user._id,
        foodItemId,
        restaurantId,
        quantity,
      });
      dispatch(
        cartSuccess({
          cartItems: data.cart.items,
          restaurant: data.cart.restaurant,
        }),
      );
    } catch (error) {
      dispatch(cartFail(error.response?.data?.message));
    }
  };

// Update cart item quantity
export const updateCartQuantity =
  (foodItemId, quantity) => async (dispatch, getState) => {
    try {
      const { user } = getState().user;
      const { restaurant } = getState().cart;

      const { data } = await api.post("/v1/eats/cart/update-cart-item", {
        userId: user._id,
        foodItemId,
        restaurantId: restaurant?._id,
        quantity,
      });
      dispatch(
  updateCartSuccess({
    items: data.cart.items,
    restaurant: data.cart.restaurant,
  })
);
      return data;
    } catch (error) {
      dispatch(cartFail(error.response?.data?.message));
    }
  };

// Remove item from cart
export const removeItemFromCart =
  (foodItemId) => async (dispatch, getState) => {
    try {
      const { user } = getState().user;
      const { cart } = getState().cart;

      const { data } = await api.delete("/v1/eats/cart/delete-cart-item", {
        data: {
          userId: user._id,
          foodItemId,
          restaurantId: cart?.restaurant?._id,
        },
      });
      dispatch(
        removeCartSuccess({
          cartItems: data.cart.items,
          restaurant: data.cart.restaurant,
        }),
      );
      return data;
    } catch (error) {
      dispatch(cartFail(error.response?.data?.message));
    }
  };
