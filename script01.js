class Animal{
    constructor(nome,idade){
        this.nomeDoAnimal = nome
        this.idade = idade
    }
    apresentar(){
        return 'Meu nome é ' + this.nomeDoAnimal + 'e tenho ' + this.idade + ' anos'
    }

    dormir(){
        return  this.nomeDoAnimal + ' está dormindo '
    }
}

class Cachorro extends Animal{
    constructor(nome,idade,cor){
        super(nome,idade)
        this.corDoPelo = cor
    }
    latir(){
        return  this.nomeDoAnimal + ' está latindo: Au au! '
    }
}

const dog = new Cachorro("Chop","10","Preto")

console.log(dog.apresentar())
console.log(dog.latir())
console.log(dog.dormir())