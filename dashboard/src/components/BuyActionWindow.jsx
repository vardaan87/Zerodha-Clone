import { useContext, useState } from "react";
import axios from "axios";
import GeneralContext from "./GeneralContext";

const BuyActionWindow = ({ uid }) => {
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(0.0);
  const { closeBuyWindow } = useContext(GeneralContext);

  const handleBuyClick = () => {
    axios.post(`${import.meta.env.VITE_API_URL}/newOrder`, {
      name: uid,
      qty: stockQuantity,
      price: stockPrice,
      mode: "BUY",
    });

    closeBuyWindow();
  };

  const handleCancelClick = () => {
    closeBuyWindow();
  };

  return (
    <div
      className="position-fixed bottom-0 start-50 translate-middle-x ms-md-3 mb-3 col-11 col-sm-8 col-md-6 col-lg-5 bg-white border rounded-top shadow z-3"
      id="buy-window"
      role="dialog"
      aria-labelledby="buy-window-title"
    >
      <div className="p-3 p-md-4">
        <h2 className="h6 mb-3" id="buy-window-title">
          Buy {uid}
        </h2>
        <div className="row g-3">
          <div className="col-6">
            <label className="form-label" htmlFor="qty">
              Qty.
            </label>
            <input
              className="form-control"
              type="number"
              name="qty"
              id="qty"
              min="1"
              onChange={(e) => setStockQuantity(e.target.value)}
              value={stockQuantity}
            />
          </div>
          <div className="col-6">
            <label className="form-label" htmlFor="price">
              Price
            </label>
            <input
              className="form-control"
              type="number"
              name="price"
              id="price"
              step="0.05"
              min="0"
              onChange={(e) => setStockPrice(e.target.value)}
              value={stockPrice}
            />
          </div>
        </div>
      </div>

      <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 p-3 bg-light border-top">
        <span className="small text-secondary">Margin required ₹140.65</span>
        <div className="d-flex gap-2">
          <button className="btn btn-primary" type="button" onClick={handleBuyClick}>
            Buy
          </button>
          <button
            className="btn btn-outline-secondary"
            type="button"
            onClick={handleCancelClick}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default BuyActionWindow;
