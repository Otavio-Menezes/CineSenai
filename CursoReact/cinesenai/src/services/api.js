const getAuthHeaders = () => {
    const token = localStorage.getItem("token");

    return token ? { Authorization: `Bearer ${token}` } : {}
};

const request = async (url, option = {}) => {

    const headers = {
        ...(option.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
        ...getAuthHeaders(),
        ...option.headers, //instanceof pergunta se o body tem dados, em formato de dados
    };

    const response = await fetch(url, { ...option, headers });//esperar o servidor responder

    if (response.status === 401 || response.status === 403) {
        if (localStorage.getItem('token')) {
            localStorage.removeItem('token');
            localStorage.removeItem('token');

            window.dispatchEvent(new Event('auth-change'));
        }
    }

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));

        throw new Error(
            errorData.mensagem || errorData.message || `Erro na requisição (Status: ${response.status})`
        );//erro para parar a função
    }

    const texto = await response.text();
    return texto ? JSON.parse(texto) : null;
};


export const api = {
    auth: {
        login: (email, senha) =>
            request('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, senha }) }),

        cadastro: (nome, email, senha) =>
            request('/api/auth/cadastro', { method: 'POST', body: JSON.stringify({ nome, email, senha }) }),

    },


    filmes: {

        listar: () => request('/api/filmes'),
        buscarPorId: (id) => request(`/api/filmes/${id}`),

        criar: (filme) => request("/api/filmes", { method: 'POST', body: JSON.stringify(filme) }),

        atualizar: (id, filme) => request(`/api/filmes/${id}`, { method: 'PUT', body: JSON.stringify(filme) }),

        deletar: (id) => request(`/api/filmes/${id}`, { method: 'DELETE' }),

        uploadImagem: (id, arquivo) => {
            const formData = new FormData();

            formData.append('imagem', arquivo)
            return request(`/api/filmes/${id}/imagem`, {method: "POST", body: formData});
        },

        removerImagem: (id) => request(`/api/filmes/${id}/imagem`, {method: "DELETE"}),
    },

    salas : {
        listar: () => request("/api/salas"),
        buscarPorId: (id) => request(`/api/salas/${id}`),
        criar: (sala) => request("/api/salas", {method: "POST", body: JSON.stringify(sala)}),
        deletar: (id) => request(`/api/salas/${id}`, {method: "DELETE"}),
    },

    sessoes: {

        
    }
};