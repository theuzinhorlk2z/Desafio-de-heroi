// Lista de heróis (array) para demonstrar uso de laço de repetição
let herois = [
    { nome: "Arthas", xp: 950 },
    { nome: "Lina", xp: 1500 },
    { nome: "Garen", xp: 3500 },
    { nome: "Zed", xp: 6500 },
    { nome: "Lux", xp: 7200 },
    { nome: "Darius", xp: 8500 },
    { nome: "Sylas", xp: 9500 },
    { nome: "Aatrox", xp: 12000 }
];

// Laço de repetição para percorrer a lista
for (let i = 0; i < herois.length; i++) {
    let nome = herois[i].nome;
    let xp = herois[i].xp;
    let nivel = "";

    // Estrutura de decisão
    if (xp < 1000) {
        nivel = "Ferro";
    } 
    else if (xp >= 1001 && xp <= 2000) {
        nivel = "Bronze";
    } 
    else if (xp >= 2001 && xp <= 5000) {
        nivel = "Prata";
    }
    else if (xp >= 5001 && xp <= 6000) {
        nivel = "Platina";
    }
    else if (xp >= 6001 && xp <= 7000) {
        nivel = "Ouro";
    }
    else if (xp >= 8001 && xp <= 9000) {
        nivel = "Ascendente";
    }
    else if (xp >= 9001 && xp <= 10000) {
        nivel = "Imortal";
    }
    else if (xp >= 10001) {
        nivel = "Radiante";
    }

    // Mensagem final
    console.log(`O héroi de nome ${nome} está no nível ${nivel}`);
}
