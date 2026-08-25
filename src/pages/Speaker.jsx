import { useParams } from "react-router";

export default function Speaker() {
    const { slug } = useParams()

    return (
        <>
            <h1>Palestrante</h1>
            <p>{slug}</p>
        </>
    )
}