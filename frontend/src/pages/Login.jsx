import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from "../services/api";

function Login() {
    const navigate = useNavigate();
    const [data, setData] = useState({
        email: "",
        password: "",
    });
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        try {
            const res = await API.post("/users/login", data);
            if (res.data.success) {
                localStorage.setItem("token", res.data.token);
                alert("Login Successfully");
                navigate("/");
            } else {
                setError(res.data.message || "Login failed");
            }
        } catch (err) {
            setError(err.response?.data?.message || "Something went wrong");
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-lg">
                <h2 className="text-3xl font-bold text-center text-gray-800">Welcome Back</h2>
                {error && <div className="p-3 text-sm text-red-600 bg-red-100 rounded-lg">{error}</div>}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email</label>
                        <input 
                            type="email" 
                            className="w-full px-4 py-2 mt-1 border rounded-lg focus:ring-orange-500 focus:border-orange-500 outline-none" 
                            placeholder="Enter your email" 
                            value={data.email} 
                            onChange={(e) => setData({...data, email: e.target.value})} 
                            required 
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Password</label>
                        <input 
                            type="password" 
                            className="w-full px-4 py-2 mt-1 border rounded-lg focus:ring-orange-500 focus:border-orange-500 outline-none" 
                            placeholder="Enter your password" 
                            value={data.password} 
                            onChange={(e) => setData({...data, password: e.target.value})} 
                            required 
                        />
                    </div>
                    <button type="submit" className="w-full px-4 py-2 text-white bg-orange-500 rounded-lg hover:bg-orange-600 transition-colors font-medium">
                        Login
                    </button>
                </form>
                <div className="text-center text-sm text-gray-600">
                    Don't have an account? <Link to="/signup" className="text-orange-500 hover:underline">Sign up</Link>
                </div>
            </div>
        </div>
    );
}

export default Login;