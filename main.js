function encontrarPalabraMasLarga(texto) {
    let palabras = texto.split(' ');
    let palabraMasLarga = '';

    for (let i = 0; i < palabras.length; i++) {
        if (palabras[i].length > palabraMasLarga.length) {
            palabraMasLarga = palabras[i];
        }
    }

    return palabraMasLarga;
}


const parrafo = "Este es un ejemplo de párrafo con varias palabras interesantes";
const resultado = encontrarPalabraMasLarga(parrafo);
console.log("La palabra más larga es:", resultado);