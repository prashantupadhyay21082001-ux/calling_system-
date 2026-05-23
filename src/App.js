import { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [phone, setPhone] = useState("");
  const [calls, setCalls] = useState([]);

  // 📞 Make Call
  const makeCall = async () => {

    if (!phone) {
      alert("Enter Phone Number");
      return;
    }

    try {

      await axios.get(
        `http://127.0.0.1:8000/make-call/${phone}`
      );

      alert("Call Initiated");

      loadCalls();

    } catch (error) {

      alert("Call Failed");

      console.log(error);
    }
  };

  // 📊 Load Call History
  const loadCalls = async () => {

    try {

      const res = await axios.get(
        "http://127.0.0.1:8000/calls"
      );

      setCalls(res.data.data);

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(() => {

    loadCalls();

  }, []);

  return (

    <div style={{
      padding: "30px",
      fontFamily: "Arial"
    }}>

      <h1>📞 Calling System Dashboard</h1>

      <input
        type="text"
        placeholder="Enter Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        style={{
          padding: "10px",
          width: "300px",
          marginRight: "10px"
        }}
      />

      <button
        onClick={makeCall}
        style={{
          padding: "10px 20px",
          cursor: "pointer"
        }}
      >
        Call
      </button>

      <hr />

      <h2>📊 Call History</h2>

      <table border="1" cellPadding="10">

        <thead>

          <tr>
            <th>ID</th>
            <th>Phone</th>
            <th>Status</th>
            <th>Call SID</th>
          </tr>

        </thead>

        <tbody>

          {calls.map((c) => (

            <tr key={c.id}>

              <td>{c.id}</td>

              <td>{c.phone}</td>

              <td>{c.status}</td>

              <td>{c.call_sid}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default App;