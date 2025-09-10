import { useState } from "react";
import AddProduct from "./components/AddProduct";
import ProductDetails from "./components/ProductDetails";
import ProductLists from "./components/ProductLists";

function App() {
  const [selectedId, setSelectedId] = useState(null);

  return (
    <div className="flex gap-5 mx-3">
      <AddProduct />
      <ProductLists onSelect={setSelectedId} />
      {selectedId && <ProductDetails id={selectedId} />}
    </div>
  );
}

export default App;
