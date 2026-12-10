//Guarda a rota base da API do backend num endereço relativo
const API_BASE_URL = '/api'//antigo:const API_BASE_URL = 'http://localhost:3000/api';

//função assincrona para consultar as terapias(permite tempo de espera)
export async function getTerapias() {
    //Pedido(GET) á rota base + /terapias e permite espera
    const response = await fetch(`${API_BASE_URL}/terapias`);
    //verificação do estado HTTP
    if (!response.ok) {
        throw new Error(`Pedido falhou: ${response.status}`);
    }
    //Devolve o corpo json em dados .js
    return response.json();
}