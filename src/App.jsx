import { useState } from "react";
import Home from "./components/Home";
import OrderForm from "./components/OrderForm";
import Success from "./components/Success";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");
  const [orderResponse, setOrderResponse] = useState(null);

  const handleOrderSuccess = (data) => {
    setOrderResponse(data);
    setPage("success");
  };

  return (
    <>
      {page === "home" && <Home onStartOrder={() => setPage("order")} />}
      {page === "order" && (
        <OrderForm
          onBackHome={() => setPage("home")}
          onOrderSuccess={handleOrderSuccess}
        />
      )}
      {page === "success" && (
        <Success
          order={orderResponse}
          onNewOrder={() => setPage("home")}
        />
      )}
    </>
  );
}

export default App;