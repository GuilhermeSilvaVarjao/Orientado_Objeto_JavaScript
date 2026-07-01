class Jogo{
    constructor(titulo,plataforma){
        this.tituloJogo = titulo
        this.plataformaJogo = plataforma
    }
   
    jogar(){
       return 'Iniciando ' + this.tituloJogo +   ''
    }
}

class JogoRPG extends Jogo{
    constructor(jogo,titulo,plataforma,horas){
        super(jogo,titulo,plataforma)
        this.horasJogo = horas
    }
    horasSave(){
       return 'Você tem 4 horas de save do ' + this.tituloJogo
    }
}

const titulo = new JogoRPG("Battlefield 4, na Steam")


console.log(titulo.jogar())
console.log(titulo.horasSave())

