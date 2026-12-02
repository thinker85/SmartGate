import {
  Armchair,
  Utensils,
  Wrench,
  Home as HomeIcon,
  Smartphone,
  Car,
  Baby,
  Package,
} from "lucide-react";

import axios from "axios";
import { useEffect, useState } from "react";

function Marketplace() {
  const [showForm, setShowForm] = useState(false);
  const [products, setProducts] = useState([]);

  // Category filtering ke liye
  const [selectedCategory, setSelectedCategory] =
    useState("all");

  // Product form states
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");

  // Component ke first render par products fetch honge
  useEffect(() => {
    async function getProducts() {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/product/get-products"
        );

        setProducts(response.data.products);

        console.log(response.data.products);
      } catch (error) {
        console.log(
          "Products fetch nahi hue:",
          error.response?.data || error.message
        );
      }
    }

    getProducts();
  }, []);

  // Form submit hone par product create hoga
  async function handleSubmit(event) {
    event.preventDefault();

    const productData = {
      title: name,
      price: Number(price),
      description: description,
      category: category,
    };

    try {
      // Product backend ko bhejna
      const response = await axios.post(
        "http://localhost:5000/api/product/create-product",
        productData
      );

      console.log(response.data.product);

      // Updated products dobara fetch karna
      const productsResponse = await axios.get(
        "http://localhost:5000/api/product/get-products"
      );

      setProducts(productsResponse.data.products);

      // Form clear karna
      setName("");
      setPrice("");
      setDescription("");
      setCategory("");

      // Form close karna
      setShowForm(false);
    } catch (error) {
      console.log(
        "Product create nahi hua:",
        error.response?.data || error.message
      );

      alert("Something went wrong");
    }
  }

  return (
    <div>
      <h2>Buy & Sell</h2>

      <input
        type="text"
        placeholder="Search products..."
      />

      {/* Category filtering buttons */}

      <button
        onClick={() => setSelectedCategory("all")}
      >
        All Products
      </button>

      <button
        onClick={() =>
          setSelectedCategory("furniture")
        }
      >
        <Armchair />
        <span>Furniture</span>
      </button>

      <button
        onClick={() => setSelectedCategory("food")}
      >
        <Utensils />
        <span>Food</span>
      </button>

      <button
        onClick={() =>
          setSelectedCategory("services")
        }
      >
        <Wrench />
        <span>Services</span>
      </button>

      <button
        onClick={() =>
          setSelectedCategory("home-decoration")
        }
      >
        <HomeIcon />
        <span>Home Decor</span>
      </button>

      <button
        onClick={() =>
          setSelectedCategory("electronics")
        }
      >
        <Smartphone />
        <span>Electronics</span>
      </button>

      <button
        onClick={() =>
          setSelectedCategory("vehicles")
        }
      >
        <Car />
        <span>Vehicles</span>
      </button>

      <button
        onClick={() =>
          setSelectedCategory("kids-items")
        }
      >
        <Baby />
        <span>Kids Items</span>
      </button>

      <button
        onClick={() =>
          setSelectedCategory("others")
        }
      >
        <Package />
        <span>Others</span>
      </button>

      {/* New listing button */}

      <button onClick={() => setShowForm(true)}>
        + New Listing
      </button>

      {/* Product form */}

      {showForm && (
        <form onSubmit={handleSubmit}>
          <h3>Create New Listing</h3>

          <input
            type="text"
            placeholder="Product name"
            value={name}
            onChange={(event) =>
              setName(event.target.value)
            }
            required
          />

          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(event) =>
              setPrice(event.target.value)
            }
            required
          />

          <textarea
            placeholder="Product description"
            value={description}
            onChange={(event) =>
              setDescription(event.target.value)
            }
            required
          />

          <select
            value={category}
            onChange={(event) =>
              setCategory(event.target.value)
            }
            required
          >
            <option value="">
              Select Category
            </option>

            <option value="home">
              Home
            </option>

            <option value="furniture">
              Furniture
            </option>

            <option value="food">
              Food
            </option>

            <option value="services">
              Services
            </option>

            <option value="home-decoration">
              Home Decoration
            </option>

            <option value="electronics">
              Electronics
            </option>

            <option value="appliances">
              Appliances
            </option>

            <option value="vehicles">
              Vehicles
            </option>

            <option value="kids-items">
              Kids Items
            </option>

            <option value="others">
              Others
            </option>
          </select>

          <button type="submit">
            Create Listing
          </button>

          <button
            type="button"
            onClick={() => setShowForm(false)}
          >
            Cancel
          </button>
        </form>
      )}

      {/* Products heading */}

      <h3>
        {selectedCategory === "all"
          ? "All Products"
          : selectedCategory}
      </h3>

      {/* Filtered products */}

      {products.map((product) => (
        (selectedCategory === "all" ||
          product.category === selectedCategory) && (
          <div key={product._id}>
            <h3>{product.title}</h3>

            <p>Price: ₹{product.price}</p>

            <p>
              Description: {product.description}
            </p>

            <p>
              Category: {product.category}
            </p>
          </div>
        )
      ))}
    </div>
  );
}

export default Marketplace;