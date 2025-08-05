import { useState } from 'react';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage();

        try {
            const res = await fetch('http://localhost:3001/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (!res.ok) {
                setMessage(data.message || 'Erreur de connexion');
                return;
            }

            localStorage.setItem('token', data.access_token);
            setMessage('Connexion Réussi !');
        } catch (error) {
            setMessage('Erreur serveur');
            console.error('Serveur error : ', error);
        }
    };

    return (
        <div className="min-h-screen w-full bg-gray-900 text-white flex items-center justify-center">
            <form
                onSubmit={handleSubmit}
                className="bg-gray-800 p-8 rounded shadow-md w-full max-w-sm space-y-4"
            >
                <h2 className="text-2xl font-bold text-center">Connexion</h2>

                <input
                    type="email"
                    placeholder="Email"
                    className="w-full px-4 py-2 bg-gray-700 rounded"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Mot de passe"
                    className="w-full px-4 py-2 bg-gray-700 rounded"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-500 py-2 rounded"
                >
                    Se connecter
                </button>

                {message && (
                    <p className="text-center text-sm mt-2">{message}</p>
                )}
            </form>
        </div>
    );
}
