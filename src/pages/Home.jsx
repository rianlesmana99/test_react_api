import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"

export default function Home() {
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    const [form, setForm] = useState({
        doDate: "",
        activity: ""
    });
    const [token, setToken] = useState(""); // buat useStae untuk nyimpen token
    
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            navigate("/login");
        }

        const url = "http://api.haritanpacerita.fun/"
        const getData = async () => {
            try {
                const res = await fetch(url, {
                    method: "GET",
                    headers: {
                        "Authorization": `bearer ${token}`
                    }
                })

                if (res.status === 401) {
                    throw new Error("Unauthorized");
                }
                setToken(token); // Set value dari token ke state token
                const jsonData = await res.json();

                setData(jsonData.data);
            } catch (e) {
                navigate("/login");
            }
            
        }
        getData();

    }, [navigate, data, token]);

    const handleLogout = async () => {
        const url = "http://api.haritanpacerita.fun/signout/"

        await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `bearer ${token}`
            }
        });

        localStorage.removeItem("token");
        navigate("/login");
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        const url = "http://api.haritanpacerita.fun/add/";

        await fetch(url, {
            method: "POST",
            headers: {
                "Authorization": `bearer ${token}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(form)
        });
    }

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }

    // console.log(data);

    const handleDelete = async (e) => {
        const url = `http://api.haritanpacerita.fun/delete/${e.target.value}/`;

        await fetch(url, {
            method: "DELETE",
            headers: {
                "Authorization": `bearer ${token}`
            }
        });
    }

    const handleUpdate = async (e) => {
        const url = `http://api.haritanpacerita.fun/update/${e.target.value}/`;

        await fetch(url, {
            method: "PUT", // PUT | PATCH
            headers: {
                "Authorization": `bearer ${token}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                "status": true
            })
        });
    }

    // console.log(data);
    return (
        <>
            <h1>Home</h1>
            {
                data.map((item)=> {
                    return (
                        <div key={item.id}>
                            <p>Do Dat: {item.doDate}</p>
                            <p>Activity: {item.activity}</p>
                            <p>Status: {item.status ? "Completed": "Pending"}</p>
                            <button onClick={handleDelete} value={item.id}>Delete</button>
                            <button onClick={handleUpdate} value={item.id}>Update</button>
                            <hr />
                        </div>
                    )
                })
            }

            <form onSubmit={handleSubmit} onChange={handleChange}>
                <div>
                    <label htmlFor="doDate">Do Date: </label>
                    <input type="date" name="doDate" id="doDate" />
                </div>
                <div>
                    <label htmlFor="activity">Activity: </label>
                    <input type="text" name="activity" id="activity" />
                </div>
                <button type="submit">Add</button>
            </form>

            <button onClick={handleLogout}>Logout</button>
        </>

    );
}