import { useNavigate } from 'react-router';

export default function Home() {
    const navigate = useNavigate();
    return (
        <div>
            <p>Bienvenue sur votre site d'achat de produits Pokémon !</p>
            <p>Veuillez vous connecter !</p>
            <button onClick={() => navigate('/login')}>
                {' '}
                Page de connexion
            </button>
        </div>
    );
}
