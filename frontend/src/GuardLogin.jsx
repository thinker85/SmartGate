
import { useState } from "react";
import axios from "axios";

function Donation() {
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  const handleDonation = async () => {
    console.log("NEW DONATION CODE RUNNING");
    if (
      !amount ||
      Number(amount) < 1 ||
      !Number.isSafeInteger(Number(amount))
    ) {
      alert("Please enter a valid donation amount");
      return;
    }

    try {
      setLoading(true);

      console.log("STEP 1: Donation started");

      const token = localStorage.getItem("token");

      console.log("STEP 2: Token exists:", Boolean(token));

      if (!token) {
        alert("Please login first");
        return;
      }

      const response = await axios.post(
        "http://localhost:5000/api/donation/create",
        {
          amount: Number(amount),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("STEP 3: Response received");
      console.log("Donation Response:", response.data);

      const orderData = response.data;

      console.log("STEP 4: Order data assigned");
      console.log("Razorpay SDK:", typeof window.Razorpay);

      if (typeof window.Razorpay !== "function") {
        throw new Error("Razorpay SDK is not loaded");
      }

      const options = {
        key: orderData.key,
        amount: orderData.amount,
        currency: orderData.currency,
        order_id: orderData.orderId,

        name: "MyGate",
        description: "Society Donation",

        handler: function (paymentResponse) {
          console.log("Payment Response:", paymentResponse);
          alert("Payment completed. Verification is still pending.");
        },

        modal: {
          ondismiss: function () {
            console.log("Checkout closed by user");
          },
        },
      };

      console.log("STEP 5: Options created", options);

      const paymentObject = new window.Razorpay(options);

      console.log("STEP 6: Razorpay object created");

      paymentObject.open();

      console.log("STEP 7: Checkout open called");

    } catch (error) {
      console.log("ERROR OCCURRED:", error);
      console.log(
        "Error details:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
        error.message ||
        "Something went wrong"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
<h2>NEW DONATION COMPONENT</h2>
      <input
        type="number"
        min="1"
        step="1"
        placeholder="Enter donation amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button onClick={handleDonation} disabled={loading}>
        {loading ? "Processing..." : "Donate"}
      </button>
    </div>
  );
}

export default Donation;
