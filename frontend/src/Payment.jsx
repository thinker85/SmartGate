import { useState } from "react";
import axios from "axios";

function Payment() {
  const [amount, setAmount] = useState("");

  const handlePayment = async () => {
    try {
      const response = await axios.post(
        "http://localhost:5000/api/payment/create-order",
        {
          amount,
        }
      );

      const order = response.data;

      const options = {
        key: "YOUR_RAZORPAY_KEY_ID",

        amount: order.amount,

        currency: order.currency,

        order_id: order.id,

        handler: function (response) {
          console.log(response);
        },
      };

      const rzp = new window.Razorpay(options);

      rzp.open();

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h2>Payment</h2>

      <input
        type="number"
        placeholder="Enter Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button onClick={handlePayment}>
        Pay Now
      </button>
    </div>
  );
}

export default Payment;