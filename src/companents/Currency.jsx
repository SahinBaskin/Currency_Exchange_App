import React, { useState } from "react";
import "../CSS/Currency.css";
import { FaRegArrowAltCircleRight } from "react-icons/fa";
import axios from "axios";

let BASE_URL = "https://api.freecurrencyapi.com/v1/latest";
let API_KEY = "fca_live_tAo7fDHaNkiQEDZgCE7LGhkr4zUvsDRPK3OTBvNs";

function Currency() {
  const [amount, setAmount] = useState("");
  const [froumCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("TRY");
  const [result, setResult] = useState("0");

  const exchange = async () => {
    // console.log(amount);
    // console.log(froumCurrency);
    // console.log(toCurrency);
    const response = await axios.get(
      `${BASE_URL}?apikey=${API_KEY}&base_currency=${froumCurrency}`
    );

    const result = (response.data.data[toCurrency] * amount).toFixed(2);
    setResult(result);
  };

  return (
    <div className="currency-div">
      <div className="title">
        <h3>Exchange Rate Application</h3>
      </div>
      <div className="bottom">
        <input
          value={amount}
          // value: değeri yaz
          onChange={(e) => setAmount(e.target.value)}
          // onChange: setAmount ile event (e) çalışacak ve e.target.value (eventin seçilen değerini) seçmiş olduğumuz useState' e (setAmount'a) set'lemiş olacak
          type="number"
          className="amount"
        />

        <select
          onChange={(e) => setFromCurrency(e.target.value)}
          className="from-currency-option"
        >
          <option>USD</option>
          <option>EUR</option>
          <option>TRY</option>
        </select>

        <FaRegArrowAltCircleRight className="arrow" />

        <select
          onChange={(e) => {
            setToCurrency(e.target.value);
          }}
          className="to-currency-option"
        >
          <option>TRY</option>
          <option>USD</option>
          <option>EUR</option>
        </select>

        <input
          value={result}
          onChange={(e) => setResult(e.target.value)}
          type="number"
          className="result"
        />
      </div>
      <div>
        <button onClick={exchange} className="button">
          Convert
        </button>
      </div>
    </div>
  );
}

export default Currency;
