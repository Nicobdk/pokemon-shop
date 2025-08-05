import { useEffect, useState } from 'react';

export default function ProductList() {
    const [products, setProducts] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchProducts = async () => {
            const token = localStorage.getItem('token');

            try {
                const response = await fetch('http://localhost:3002/products', {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (!response.ok) {
                    throw new Error(
                        'Erreur lors de la récupération des produits'
                    );
                }

                const data = await response.json();
                setProducts(data);
            } catch (err) {
                setError(err.message);
            }
        };

        fetchProducts();
    }, []);

    return (
        <div className="min-h-screen bg-gray-900 text-white p-6">
            <h1 className="text-3xl font-bold mb-6">Nos Produits Pokémon 🛍️</h1>

            {error && <p className="text-red-500 mb-4">{error}</p>}

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {products.map((product) => (
                    <div
                        key={product.id}
                        className="bg-gray-800 p-4 rounded shadow hover:scale-105 transition-transform"
                    >
                        <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="w-full h-40 object-cover mb-4 rounded"
                        />
                        <h2 className="text-xl font-semibold">
                            {product.name}
                        </h2>
                        <p className="text-sm text-gray-400 mb-2">
                            {product.description}
                        </p>
                        <p className="font-bold text-yellow-400">
                            {product.price} €
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
