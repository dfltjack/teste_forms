const API_URL = "http://0.0.0.0:5221/api/Employees"

export async function PostEmployee(e) {
    const isoData = new Date(data.DataNascimento + "T00:00:00Z").toISOString();               
        const payload = {
            nome: data.Nome,
            cpf: data.CPF,
            email: data.Email,
            data: isoData,
            cargo: data.Cargo
        };

    const resp = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });

    const text = await resp.text(); // lê sempre a resposta crua
    if(!resp.ok) throw new Error("erro");    
    return text;
}