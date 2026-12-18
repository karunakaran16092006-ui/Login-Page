 
import { useState } from 'react';
import './App.css';

function App() {
    const [isLogin, setIsLogin] = useState(true);

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [user, setUser] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const endpoint = isLogin ? 'login' : 'register';

        const userData = isLogin
            ? { email, password }
            : { name, email, password };

        try {
            const response = await fetch(
              `https://login-page-1-75my.onrender.com/api/auth/${endpoint}`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(userData)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(data.message);
                return;
            }

            if (isLogin) {
                sessionStorage.setItem('token', data.token);
                setUser(data.user);
                alert('Login Successful!');
            } else {
                alert('Registration Successful! Please Login.');

                setIsLogin(true);
                setName('');
                setEmail('');
                setPassword('');
            }

        } catch (error) {
            console.error(error);
            alert('Backend server is not connected!');
        }
    };

    const handleLogout = () => {
        sessionStorage.removeItem('token');
        setUser(null);
        setEmail('');
        setPassword('');
        alert('Logged out successfully');
    };

    if (user) {
        return (
            <div className="background">
                <div className="side-bar">
                    <div className="logo-inside">
                        <h2>Welcome, {user.name}</h2>
                        <p>Email: {user.email}</p>

                        <button
                            className="submit-btn"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="background">
            <div className="side-bar">
                <div className="logo-inside">

                    <h2 className="web-name">
                        {isLogin ? 'Login' : 'Register'}
                    </h2>

                    <form onSubmit={handleSubmit}>

                        {!isLogin && (
                            <>
                                <label>Name:</label>
                                <input
                                    type="text"
                                    placeholder="Enter Name"
                                    value={name}
                                    onChange={(e) =>
                                        setName(e.target.value)
                                    }
                                    required
                                />
                            </>
                        )}

                        <label>Email:</label>
                        <input
                            type="email"
                            placeholder="Enter Email"
                            value={email}
                            onChange={(e) =>
                                setEmail(e.target.value)
                            }
                            required
                        />

                        <label>Password:</label>
                        <input
                            type="password"
                            placeholder="Enter Password"
                            value={password}
                            onChange={(e) =>
                                setPassword(e.target.value)
                            }
                            minLength={8}
                            required
                        />

                        <button
                            className="submit-btn"
                            type="submit"
                        >
                            {isLogin ? 'Login' : 'Register'}
                        </button>

                    </form>

                    <p>
                        {isLogin
                            ? "Don't have an account?"
                            : 'Already have an account?'}
                    </p>

                    <button
                        type="button"
                        onClick={() => setIsLogin(!isLogin)}
                    >
                        {isLogin ? 'Create Account' : 'Login'}
                    </button>

                </div>
            </div>
        </div>
    );
}

export default App;
