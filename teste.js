const player1 = {
    nome: "Razor",
    nivel: 50,
    xp: 0,
    hp: 300,
    ataque: 120,
    defesa: 60,
    magia: 30,
    atacar: function(){
        console.log(`💢 ${this.nome} usa ataque físico`);
    },
    receberDano: function(ataque){
        let dano = Math.floor((ataque - this.defesa) * Math.random());
        console.log(`🩸 ${this.nome} redebe dano de ${dano}.`);
        this.hp -= dano;
    },
    receberXp: function(xp){
        this.xp += xp;
        if(this.xp >= (100*(nivel/100))) {
            console.log(`🎉 ${this.nome} upou do nivel ${this.nivel - 1} para o nível ${this.nivel}!`);
            this.nivel++;
            xp = 0;
        }
    }
}