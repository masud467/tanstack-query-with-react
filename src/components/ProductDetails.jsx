import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const getProduct = async ({ queryKey }) => {
  const response = await axios.get(
    `http://localhost:3000/${queryKey[0]}/${queryKey[1]}`
  );
  return response.data;
};

const ProductDetails = ({ id }) => {
  const {
    data: product,
    error,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["products", id],
    queryFn: getProduct,
  });

  if (isLoading) {
    return <div>data fetching...</div>;
  }
  if (isError) {
    return <div>{error.message}</div>;
  }
  return (
    <div className="w-1/5">
      <h1 className="text-3xl font-bold text-center my-5">Product Details</h1>
      <div className="border rounded-md shadow-md p-4">
        <img
          className="w-full h-56 object-cover rounded-md"
          src={product?.thumbnail}
          alt={product.title}
        />
        <h1 className="text-xl font-bold my-2">{product?.title}</h1>
        <p className="text-justify">{product.description}</p>
        <div className="flex justify-between my-2">
          <p>
            {" "}
            <span className="font-bold">Price:</span> ${product.price}
          </p>
          <p>
            {" "}
            <span className="font-bold">Rating:</span> {product.rating}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
