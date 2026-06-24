let n1 = Number(prompt("distancia da viagem (km): "))
let n2 = Number(prompt("consumo do carro(km por litro): "))
let n3 = Number(prompt("preço do litro da gasolina: "))
const r = (n1 / n2) * n3
console.log(`o valor total gasto na viagem será ${r}`)