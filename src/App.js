// App.js
import HelloWorld from './HelloWorld';
import Greeting from './Greeting';
import Profil from './Profil';

function App() {
    const utilisateur = { nom: 'Emma', photo: '/user.png' };

    return (
        <div>
            <HelloWorld />
            <Greeting prenom="Alice" />
            <Profil utilisateur={utilisateur} taille={150} />
        </div>
    );
}

export default App;