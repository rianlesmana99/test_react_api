import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"

export default function Home() {
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    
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

                const jsonData = await res.json();

                setData(jsonData.data);
            } catch (e) {
                navigate("/login");
            }
            
        }
        getData();

        // if (token) {
        //     getData();

        // }

    }, [navigate, data]);

    const handleLogout = async () => {
        const url = "http://api.haritanpacerita.fun/signout/"
        const token = localStorage.getItem("token");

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


    return (
        <>
            <h1>Home</h1>
            {data.map((item)=> {
                return (
                    <div key={item.id}>
                        <p>{item.doDate}</p>
                        <p>{item.activity}</p>
                    </div>
                )
            })}

            <button onClick={handleLogout}>Logout</button>
        </>

    );
}