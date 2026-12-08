<<<<<<< HEAD
// Arquivo que contem as rotas pra se comunicar com o back-end

// request - Quem chama o backend

// 1. endpoint '/api/sessoes' - Caminho

// 2. Método - GET, POST, PUT e DELETE
// GET* - Listar Algo (Lista de Usuários, Lista de Filmes)

// POST - Enviar Algo (Cadastro)

// PUT - Alterar Algo
// PATCH - Alterar Algo

// DELETE - Apagar Algo

// 3. Corpo - Dados que você envia para o backend


//Token pra login 
const getAuthHeaders = () => {
    const token = localStorage.getItem("token");
    return token  ? {Authorization: `Bearer ${token}`} : {};
};

const request = async (url, option = {}) => {
    
    const headers = {
        ... (option.body instanceof FormData  ? {} : {"Content-Type" : "application/json"}),
        ...getAuthHeaders(),
        ...option.headers,
    };
    
    const response = await fetch(url, {...option, headers });
=======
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
>>>>>>> e52cb30169a0c34fd5dd62e03cc1783acfe1d4e2

    if (response.status === 401 || response.status === 403) {
        if (localStorage.getItem('token')) {
            localStorage.removeItem('token');
<<<<<<< HEAD
            localStorage.removeItem('user');
=======
            localStorage.removeItem('token');
>>>>>>> e52cb30169a0c34fd5dd62e03cc1783acfe1d4e2

            window.dispatchEvent(new Event('auth-change'));
        }
    }

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));

        throw new Error(
<<<<<<< HEAD
            errorData.mensagem || errorData.message || `Erro na requisição (Status ${response.status})` 
        );
=======
            errorData.mensagem || errorData.message || `Erro na requisição (Status: ${response.status})`
        );//erro para parar a função
>>>>>>> e52cb30169a0c34fd5dd62e03cc1783acfe1d4e2
    }

    const texto = await response.text();
    return texto ? JSON.parse(texto) : null;
};

<<<<<<< HEAD
export const api = {
    auth: {
    login: (email, senha) =>
      request('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, senha }) }),
    cadastro: (nome, email, senha) =>
      request('/api/auth/cadastro', { method: 'POST', body: JSON.stringify({ nome, email, senha }),
    }),
  },

  filmes: {

    listar: () => request('/api/filmes'),
    
    buscarPorId: (id) => request(`/api/filmes/${id}`),

    criar: (filme) => request("/api/filmes", {method: 'POST', body: JSON. stringify(filme)}),

    atualizar: (id, filme) => request(`/api/filmes/${id}`, {method: 'PUT', body: JSON.stringify(filme)}),

    deletar: (id) => request(`/api/filmes/${id}`, {method: 'DELETE'}),

    uploadImagem: (id, arquivo) => {
        const formData = new FormData();
        formData.append('imagem', arquivo)
        return request(`/api/filmes/${id}/imagem`, {method: "POST", body:formData});
    },
    removerImagem: (id) => request(`/api/filmes/${id}/imagem`, {method: "DELETE"}),
   },


   salas: {
    listar: () => request("/api/salas"),
    buscarPorId: (id) => request(`/api/salas/${id}`),
    criar: (sala) => request("/api/salas", {method: "POST", body: JSON.stringify(sala)}),
    deletar: (id) => request(`/api/salas/${id}`, {method: "DELETE"}),
   },

   sessoes: {
    // listarPorFilme e listarPorData
    listarPorFilme: (filmeId) => request(`/api/sessoes?filmeId=${filmeId}`),
    listarPorData: (data) => request(`/api/sessoes?data=${data}`),
    listarAssentos: (id) => request(`/api/sessoes/${id}/assentos`),
    buscarPorId: (id) => request(`/api/sessoes/${id}`),
    Criar: (sessoes) => request("/api/sessoes", {method: "POST", body: JSON.stringify(sessoes)}),
    Deletar: (id) => request(`/api/sessoes/${id}`, {method: "DELETE"}),
   },


   avaliacoes: {
    listar: (filmeId) => request(`/api/filmes/${filmeId}/avaliacoes`),
    criar: (filmeId, avaliacao) => request(`/api/filmes/${filmeId}/avaliacoes`, {method: "POST", body: JSON.stringify(avaliacao)}),
   },

   admin: {
    listarReserva: () => request("/api/admin/reserva"),
    gerarRelatorio: () => request("/api/admin/relatorio"),
    promoverUsuario: (id) => request(`/api/admin/usuarios/${id}/promover`, {method: "PATCH"}),
   },

   reservas: {
    listarMinhas: () => request("/api/reservas/minhas"),
    cancelar: (id) => request(`/api/reservas/${id}`, {method: "DELETE"}),
    criar: (sessaoId, asssentoIds) => request(`/api/reservas`, {method: "POST", body: JSON.stringify(sessaoId, asssentoIds)}),
   },
=======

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
>>>>>>> e52cb30169a0c34fd5dd62e03cc1783acfe1d4e2
};