import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";

const getProducts = async ({ queryKey }) => {
  const response = await axios.get(
    `http://localhost:3000/${queryKey[0]}?_page=${queryKey[1]}&_limit=${queryKey[2]}`
  );
  console.log(response);
  return {
    data: response.data,
    total: parseInt(response.headers["x-total-count"]),
  };
};

const ProductLists = ({ onSelect }) => {
  const [page, setPage] = useState(1);
  const limit = 6;
  const {
    data: products,
    error,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["products", page, limit],
    queryFn: getProducts,
  });

  if (isLoading) {
    return <div>data fetching...</div>;
  }
  if (isError) {
    return <div>{error.message}</div>;
  }
  const totalPages = Math.ceil((products?.total || 0) / limit);
  return (
    <div className="w-3/5 ">
      <h1 className="text-3xl font-bold text-center my-5">Product Lists</h1>
      <ul className="grid grid-cols-3 gap-3">
        {products.data &&
          products.data?.map((product) => (
            <li
              className="border rounded-md shadow-md p-4 flex flex-col items-center"
              key={product?.id}
            >
              <img
                className="w-40 h-56 object-cover rounded-md"
                src={product?.thumbnail}
                alt={product.title}
              />
              <div className="flex flex-col justify-between flex-1 mt-2 w-full">
                <h1 className="text-xl">{product?.title}</h1>
                <button
                  onClick={() => onSelect(product.id)}
                  className="border rounded-md p-2 font-bold bg-gray-600 text-white cursor-pointer hover:bg-gray-700"
                >
                  Show Details
                </button>
              </div>
            </li>
          ))}
      </ul>
      {/* Pagination Controls */}
      <div className="flex justify-center gap-3 mt-5">
        <button
          disabled={page === 1}
          onClick={() => setPage((old) => Math.max(old - 1, 1))}
          className="px-4 py-2 bg-gray-600 text-white rounded disabled:bg-gray-400"
        >
          Prev
        </button>
        <span className="px-4 py-2 font-bold">
          Page {page} of {totalPages || 1}
        </span>
        <button
          disabled={page === totalPages}
          onClick={() => setPage((old) => old + 1)}
          className="px-4 py-2 bg-gray-600 text-white rounded disabled:bg-gray-400"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default ProductLists;
