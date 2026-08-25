export default function Header() {
    return (
        <header>
            <nav>
                <NavLink to="/" className={navLinkClassName}>
                    Inicio
                </NavLink>
                <NavLink to="/contact" className={navLinkClassName}>
                    Contato
                </NavLink>
            </nav>
        </header>
    )
}