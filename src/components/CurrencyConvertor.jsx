import { useEffect, useState } from "react";

function CurrencyConverter({ total }) {
  const [currency, setCurrency] = useState("USD");
  const [converted, setConverted] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRates = async () => {
      setLoading(true);
      setError("");

      try {
        // INR is now the BASE currency
        const response = await fetch(
          "https://open.er-api.com/v6/latest/INR"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch exchange rates");
        }

        const data = await response.json();

        const rate = data.rates[currency];

        if (!rate) {
          throw new Error("Currency not found");
        }

        const convertedValue = (total * rate).toFixed(2);

        setConverted(convertedValue);
      } catch (err) {
        console.error(err);
        setError("Currency conversion unavailable");
      } finally {
        setLoading(false);
      }
    };

    fetchRates();
  }, [currency, total]);

  return (
    <div className="converter">
      <h3>Currency Conversion</h3>

      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value)}
      >
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="GBP">GBP</option>
        <option value="JPY">JPY</option>
      </select>

      {loading && <p>Loading exchange rates...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && (
        <p>
          Converted Total: {currency} {converted}
        </p>
      )}
    </div>
  );
}

export default CurrencyConverter;