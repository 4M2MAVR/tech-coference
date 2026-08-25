import { NavLink } from 'react-router';
import Header from '../components/Header';
import Footer from '../components/Footer';

function navLinkClassName({ isActive }) {
    return isActive ? "text-accent" : "";
}

export default function Home() {
return (
    <>
        <Header />
        <h1>Inicio</h1>
        <Footer />
    </>
    )
};