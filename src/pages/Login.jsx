import style from "./App.module.css";
import Button from "../component/Button/Button";
import BoxMessage from "../component/Card/BoxMessage";
import Input from "../component/Input/Input";
import { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom"

const listUser = [
  {
    "email": "rianlesmana@gmail.com",
    "password": "123456"
  }
]

export default function Login() {
  const [user, setUser] = useState({
    "email": "",
    "password": ""
  });

  // Use navigate
  const navigate = useNavigate();

  const formRef = useRef(null);

  const handleChange = (e) => {
      setUser({
        ...user,
        [e.target.name]: e.target.value
      });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    // displayed = true;
    try {
      const url = "http://api.haritanpacerita.fun/signin/"

      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(user)
      });
      
      if (!res.ok) {
        throw new Error("Something went wrong!");
      }

      const x = await res.json();
      console.log(x);
      localStorage.setItem("token", x.token.token);

      navigate("/");
      
    } catch (err) {
      navigate("/login");
    }

    setUser({
      "email": "",
      "password": ""
    });

    formRef.current.reset();
    
  }
  return (
    <main className={style.__main_frame}>
      <form className={style.__main_card} onChange={handleChange} onSubmit={handleSubmit} ref={formRef} >
        <Link to="/">Home</Link>
        <h1 className={style.__main_title}>My Login Form!</h1>
        <Input type="email" name="email" label="Email" placeholder="Enter your email" />

        <Input type="password" name="password" label="Password" placeholder="Enter your password" />
        <Button content="Login" type="submit" />
      </form>
    </main>
  )
}
