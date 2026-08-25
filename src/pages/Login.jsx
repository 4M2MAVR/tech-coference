import { Link } from "react-router";
export default function Login() {
    return (
        <>
            <h1>Iniciar</h1>
            <p>Ainda não possui uma conta? <Link to="/register">Cadastrar</Link></p>
        </>
    )
};