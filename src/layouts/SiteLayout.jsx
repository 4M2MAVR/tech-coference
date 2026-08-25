import { NavLink } from 'react-router';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Outlet } from 'react-router-dom';

function navLinkClassName({ isActive }) {
    return isActive ? "text-accent" : "";
}

export default function SiteLayout() {
return (
    <>
        <Header />
        <Outlet />
        <Footer />
    </>
    )
};