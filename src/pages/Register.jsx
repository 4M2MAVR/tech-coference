import { Link, useNavigate } from "react-router";
export default function Register() {
    const navigate = useNavigate();

    function handleSubmit(event) {
        event.preventDefault();
        navigate("/login");
    }
    return (
        <>
            <h1>Registro</h1>

            <form onSubmit={handleSubmit}>
                <div>
                <label htmlFor="username">Nome de usuário:</label>
                    <input type="text" id="username" name="username" required />
                </div>

                <div>
                    <label htmlFor="email">Email:</label>
                    <input type="email" id="email" name="email" required />
                </div>

                <div>
                    <label htmlFor="password">Senha:</label>
                    <input type="password" id="password" name="password" required />
                </div>

                <div>
                    <label htmlFor="confirmPassword">Repita a senha:</label>
                    <input type="password" id="confirmPassword" name="confirmPassword" required />
                </div>

                <button type="submit">Cadastrar</button>
            </form>

            <p>
                Já possui uma conta? 
                <Link to="/login">Iniciar</Link>
            </p>
        </>
    )
};