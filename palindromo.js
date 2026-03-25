let texto = "Ana lleva al oso la avellana."

function isPalindrome(textoATestear){

    let textoNormalizado = textoATestear.replaceAll(" ","");
    textoNormalizado = textoNormalizado.replaceAll(",","");
    textoNormalizado = textoNormalizado.replaceAll(".","");
    textoNormalizado = textoNormalizado.toLowerCase();
    let textoInvertido = textoNormalizado.split("").reverse().join("");
    console.log(textoNormalizado);
    console.log(textoInvertido);
    if(textoInvertido == textoNormalizado){
        console.log("es un palindromo");
        return true;
    }else{
        console.log("no es un palindromo");
        return false;
    }
}

isPalindrome(texto);