import { NavLink } from "react-router";
function navLinkClassName({ isActive }) {
    return isActive ? "text-accent" : "";
}
export default function Contact() {
    return (
        <>
            <nav>
                <NavLink to="/" className={navLinkClassName}>
                    Inicio
                </NavLink>
            </nav>
            <h1>Contacto</h1>
        </>
    )
};