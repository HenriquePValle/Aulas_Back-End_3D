const personagem1 = {
    nome: "Furina",
    nivel: 30,
    classe: "Espadachim",
    arma: "Excalibur",
    hp: 150,
    ataque: 10,
    defesa: 7,
    nivelMagico: 3,
    velocidade: 10,
    habilidades: ["Furtividade", "Furia", "Agilidade"],
    fraquezas: ["Fogo", "Sertanejo"],
    magias: ["Vento", "Bolha de sabão"],
    atacar: function(){
        console.log(`💥${this.nome} usa a habilidade ${this.habilidades[1]}!`);
        this.ataque++;
        console.log(`💥${this.nome} ataca usando ${this.arma}💥`);
        return ataque;
    },
    lancarMagia: function(magia = 0){
        console.log(`🪄 ${this.nome} ataca com ${this.magias[magia]} 💥`);
        let dano = ataque * nivelMagico;
        if(magia == 1) return dano*(1+0.8);
        if(magia == 2) return dano*(1+0.75);
        return 0;
    },
    contraAtacar: function(){
        console.log(`💥${this.nome} contra-ataca usando ${this.habilidades[0]}!`);
    },
    tomarDanoFisico: function(ataque){
        let dano = ataque * (this.defesa / 10);
        console.log(`💢 ${this.nome} recebeu dano de ${dano}`);
    },
    tomarDanoMagico: function(dano){
        let dano = dano * (this.defesa * this.nivel_magico / 100);
        console.log(`💫 ${this.nome} tomou um dano de ${dano}!`);
        this.hp -= dano;
        console.log(`❤️ Vida de ${this.nome} caiu para ${this.hp}`);
    }
}

const character = {
    nome: "Morgoth",
    nivel: 30,
    classe: "Mago",
    arma: "Livro Necronomicon",
    hp: 100,
    ataque: 3,
    defesa: 8,
    nivelMagico: 10,
    velocidade: 8,
    habilidades: ["Necromancia", "Imunidade Física", "Invisibilidade"],
    fraquezas: ["Luz Solar", "Sair de casa"],
    magias: ["Convocar criaturas", "Magia das trevas", "Fogo negro"],
    atacar: function(){
        console.log(`⚔️ ${this.nome} ataca usando ${this.arma} 📖))`);
        return this.ataque;
    },
    lancarMagia: function(magia = 0){
        console.log(`🪄 ${this.nome} lança feitiço ${this.magias[magia]} 💥`);
        let dano = ataque * nivelMagico;
        if(magia == 1) return dano*(1+0.9);
        if(magia == 2) return dano*(1+0.85);
        else this.ataque++;
        return 0;
    },
    tomarDanoFisico: function(ataque){
        console.log(`💢 ${this.nome} é imune a ataque físicos!`);
    },
    tomarDanoMagico: function(dano){
        let dano = dano * (this.defesa * this.nivel_magico / 100);
        console.log(`💫 ${this.nome} tomou um dano de ${dano}!`);
        this.hp -= dano;
        console.log(`❤️ Vida de ${this.nome} caiu para ${this.hp}`);
    }
}

character.atacar();
character.lancarMagia(1);

// 🪄 📖 ⚔️ ⚡🔥💥