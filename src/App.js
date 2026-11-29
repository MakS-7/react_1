import './App.css';
import Header from './components/Header'
import Nav from './components/Nav'
import Main from './components/Main'
// import Factorial from "./components/Factorial";
// import Power from "./components/Power";
// import Fibonacci from "./components/Fibonacci";
import Footer from './components/Footer'

import data from './db.json'

const menu =
{
    "Главная": "/index",
    "Магазин": "/shop",
    "Новости": "/news",
    "О компании": "/about",
    "Контакты": "/contacts"
}

const db = data.people;

function App()
{
    
    return (
        <div className="App">
            <Header />
            <Nav menu={ menu } />
            <Main db={ db } />
            {/* <div className="app">
                <h1 className="app-title">Математические калькуляторы</h1>
                <div className="grid">
                    <Factorial />
                    <Power />
                    <Fibonacci />
                </div>
            </div> */}
            <Footer />
        </div>
    );
}

export default App;
