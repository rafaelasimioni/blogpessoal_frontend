import axios from "axios";

const api = axios.create({
    baseURL: "https://blogpessoal-nest-qey3.onrender.com/",
})

export const cadastroUsuario = async (url: string, dados: object, setDados:Function) => {
    const resposta = await api.post(url, dados)
    setDados(resposta.data)
}

export const login = async (url: string, dados: object, setDados:Function) => {
    const resposta = await api.post(url, dados)
    setDados(resposta.data)
}