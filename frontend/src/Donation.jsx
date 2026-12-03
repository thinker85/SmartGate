
import { useState } from "react";
import axios from "axios";

function Donation() {
  const [amount, setAmount] = useState("");

  const handleDonation = async () => {
    const token = localStorage.getItem("token");

    // 1. Create order from backend
    const response = await axios.post(
      "http://localhost:5000/api/payment/create",
      {
        amount: Number(amount),
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const orderData = response.data;

    // 2. Razorpay Checkout options
    const options = {
      key: orderData.key,
      amount: orderData.amount,
      currency: orderData.currency,
      name: "MyGate",
      description: "Donation Payment",
      order_id: orderData.orderId,

      // 3. Payment success handler
      handler: async function (paymentResponse) {
  const token = localStorage.getItem("token");

  const verifyResponse = await axios.post(
    "http://localhost:5000/api/payment/verify",
    paymentResponse,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  console.log("Verification Response:", verifyResponse.data);
},

      theme: {
        color: "#3399cc",
      },
    };

    // 4. Open Checkout
    const razorpay = new window.Razorpay(options);
    razorpay.open();
  };

  return (
    <div>
      <h2>Make a Donation</h2>

      <input
        type="number"
        placeholder="Enter amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button onClick={handleDonation}>
        Donate
      </button>
    </div>
  );
}

export default Donation;
