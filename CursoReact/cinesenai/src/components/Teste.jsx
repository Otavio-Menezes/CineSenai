import { useEffect, useState } from "react";

export const Teste = () => {
<<<<<<< HEAD
    const [contagem, setContagem] = useState(0)
    
=======
    const [contagem, setContagem] = useState(0);

>>>>>>> e52cb30169a0c34fd5dd62e03cc1783acfe1d4e2
    useEffect(() => {
        console.log('Efeito rodou! contagem=', contagem);
    }, []);

    return <button onClick={() => setContagem(contagem + 1)}>Cliques: {contagem}</button>;
}