import React, { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { createOrderSuccess } from "../../redux/slices/orderSlice";

import { clearErrors } from "../../redux/slices/orderSlice";
import { clearCart } from "../../redux/slices/cartSlice";
import api from "../../utils/api";
import { toast } from "react-toastify";

const OrderSuccess = () => {
  const location = useLocation();
  const dispatch = useDispatch();

  const hasCalled = useRef(false); //prevent double call

  const { error, order } = useSelector((state) => state.order);
  const { cartItems, restaurant } = useSelector((state) => state.cart);
  const searchParams = new URLSearchParams(location.search);
  const session_id = searchParams.get("session_id");

  useEffect(() => {
    if (hasCalled.current) return;

    const placeOrder = async () => {
      hasCalled.current = true;

      try {
        if (!session_id) {
          toast.error("No session ID found.", { position: "bottom-right" });
          return;
        }

        const { data } = await api.post("/v1/eats/orders/create-from-session", {
          session_id,
        });

        dispatch(createOrderSuccess(data.order));
        dispatch(clearCart());
        toast.success("Order placed successfully 🎉", {
          position: "bottom-right",
        });
      } catch (error) {
        toast.error("Failed to place order.", { position: "bottom-right" });
        console.error(error);
      }
    };

    placeOrder();
  }, [dispatch, session_id]);

  return (
    <div className="row justify-content-center">
      <div className="col-6 mt-5 text-center">
        <svg
          className="checkmark"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 52 52"
        >
          <circle
            className="checkmark__circle"
            cx="26"
            cy="26"
            r="25"
            fill="none"
          />
          <path
            className="checkmark__check"
            fill="none"
            d="M14.1 27.2l7.1 7.2 16.7-16.8"
          />
        </svg>

        <h2>Your Order has been placed successfully.</h2>

        <Link to="/orders">Go to Orders</Link>
      </div>
    </div>
  );
};

export default OrderSuccess;
