import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import "./styles.css";

function Welcome() {
  const n = useNavigate();

  return (
    <div className="box">
      <h1>Welcome to PopX</h1>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

      <button onClick={() => n("/register")}>
        Create Account
      </button>

      <button onClick={() => n("/login")}>
        Already Registered? Login
      </button>
    </div>
  );
}

function Register() {
  const n = useNavigate();

  const [f, setF] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "Yes",
  });

  const save = () => {
    localStorage.setItem("user", JSON.stringify(f));
    alert("Account Created Successfully!");
    n("/account");
  };

  return (
    <div className="box">
      <h2>Create Your PopX Account</h2>

      <input
        placeholder="Full Name"
        value={f.name}
        onChange={(e) => setF({ ...f, name: e.target.value })}
      />

      <input
        placeholder="Phone Number"
        value={f.phone}
        onChange={(e) => setF({ ...f, phone: e.target.value })}
      />

      <input
        placeholder="Email Address"
        value={f.email}
        onChange={(e) => setF({ ...f, email: e.target.value })}
      />

      <input
        type="password"
        placeholder="Password"
        value={f.password}
        onChange={(e) => setF({ ...f, password: e.target.value })}
      />

      <input
        placeholder="Company Name"
        value={f.company}
        onChange={(e) => setF({ ...f, company: e.target.value })}
      />

      <div style={{ marginTop: "15px" }}>
        <p>
          <b>Are you an Agency?</b>
        </p>

        <label>
          <input
            type="radio"
            name="agency"
            value="Yes"
            checked={f.agency === "Yes"}
            onChange={(e) =>
              setF({ ...f, agency: e.target.value })
            }
          />
          Yes
        </label>

        <label style={{ marginLeft: "20px" }}>
          <input
            type="radio"
            name="agency"
            value="No"
            checked={f.agency === "No"}
            onChange={(e) =>
              setF({ ...f, agency: e.target.value })
            }
          />
          No
        </label>
      </div>

      <button onClick={save}>
        Create Account
      </button>
    </div>
  );
}

function Login() {
  const n = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = () => {
    const u = JSON.parse(
      localStorage.getItem("user") || "{}"
    );

    if (
      u.email === email &&
      u.password === password
    ) {
      alert("Login Successful!");
      n("/account");
    } else {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div className="box">
      <h2>Login</h2>

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) =>
          setPassword(e.target.value)
        }
      />

      <button onClick={login}>Login</button>
    </div>
  );
}

function Account() {
  const u = JSON.parse(
    localStorage.getItem("user") || "{}"
  );

  return (
    <div className="box">
      <h2>Account Settings</h2>

      <div className="avatar"></div>

      <p>
        <b>Name:</b> {u.name}
      </p>

      <p>
        <b>Email:</b> {u.email}
      </p>

      <p>
        <b>Phone:</b> {u.phone}
      </p>

      <p>
        <b>Company:</b> {u.company}
      </p>

      <p>
        <b>Agency:</b> {u.agency}
      </p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/account" element={<Account />} />
      </Routes>
    </BrowserRouter>
  );
}

ReactDOM.createRoot(
  document.getElementById("root")
).render(<App />);