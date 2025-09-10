import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";

const AddProduct = () => {
  const queryClient = useQueryClient();
  const [state, setState] = useState({
    title: "",
    description: "",
    price: 0,
    rating: 0,
    thumbnail: "",
  });

  const { mutate } = useMutation({
    mutationFn: (newProduct) =>
      axios.post(" http://localhost:3000/products", newProduct),
    onSuccess: () => {
      queryClient.invalidateQueries(["products"]);
      toast.success("Product added successfully!");
      // reset form
      setState({
        title: "",
        description: "",
        price: 0,
        rating: 0,
        thumbnail: "",
      });
    },
    onError: (error) => {
      toast.error(`Failed to add product:${error.message}`);
    },
  });

  const submitData = (e) => {
    e.preventDefault();
    try {
      const newData = { ...state, id: crypto.randomUUID().toString() };
      mutate(newData);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    const name = e.target.name;
    const value =
      e.target.type === "number" ? e.target.valueAsNumber : e.target.value;
    setState({
      ...state,
      [name]: value,
    });
  };

  return (
    <div className="w-1/5 bg-gray-100 p-4 h-1/2 rounded-2xl mt-10">
      <h1 className="text-3xl font-bold text-center mb-5">Add Product</h1>
      <form className="flex flex-col" onSubmit={submitData}>
        <label>Product Name:</label>
        <input
          type="text"
          name="title"
          placeholder="Enter a product title"
          value={state.title}
          onChange={handleChange}
          className="my-2 border p-2 rounded"
          required
        />
        <label>Description:</label>
        <textarea
          type="text"
          name="description"
          placeholder="Enter a product description"
          value={state.description}
          onChange={handleChange}
          className="my-2 border p-2 rounded"
          required
        />
        <label>Price:</label>
        <input
          type="number"
          name="price"
          placeholder="Enter a product price"
          value={state.price}
          onChange={handleChange}
          className="my-2 border p-2 rounded"
          required
        />
        <label>Product Image:</label>
        <input
          type="text"
          name="thumbnail"
          placeholder="Enter a product thumbnail url"
          value={state.thumbnail}
          onChange={handleChange}
          className="my-2 border p-2 rounded"
          required
        />

        <button
          type="submit"
          className="border rounded-md p-2 my-2 font-bold bg-gray-600 text-white cursor-pointer hover:bg-gray-700"
        >
          Add
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
