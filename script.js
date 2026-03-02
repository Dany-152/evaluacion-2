// JAVASCRIPT FINAL EVALUATION

// 1. Obtener el number input con id "numberInput".
// 1. Obtener el text input con id "textInput".
// 2. Obtener los 5 botones.
// 3. Obtener el contenedor "output".
// 4. Asignar evento click a cada botón. Nota: Puedes esperar al final a construir las funciones
// 5. Crear 5 funciones.
let number = ducumetn.getElementById("numberInput")
let button1 =document.getElementById("btn1")
let button2 =document.getElementById("btn2")
let button3 =document.getElementById("btn3")
let button4 =document.getElementById("btn4")
let button5=document.getElementById("btn5")

let container = document.getElementById("output")
button3.onclick
button4.onclick
button1.onclick



// ----------------------------------------------------
// FUNCTION 1: showOddNumbers
// ----------------------------------------------------
// - Limpiar el contenedor.
// - Obtener el valor del number input.
// - Usar un ciclo for desde 1 hasta el número.
// - Mostrar SOLO números impares usando if.
// - Crear un div por cada número.
// - Agregar al contenedor.

button1.onclick
function generateNumbers(){
    container.textContent("")
    for (let i = 1; i <=20; i++) {
        i+=1
        textContent=("container")
        
    }
}

// ----------------------------------------------------
// FUNCTION 2: checkLanguage (IF - ELSE IF)
// ----------------------------------------------------
// - Limpiar el contenedor.
// - Obtener el texto del input.

// - Usar if / else if para comparar:
//
//   si el texto es "javascript"
//        mostrar: "Great choice! JavaScript is powerful!"
//
//   de lo contrario si el texto es "python"
//        mostrar: "Nice! Python is very popular!"
//
//   de lo contrario si es "PHP"
//        mostrar: "!PHP is strong for backend"
//
//   else
//        mostrar: "Language not recognized."
//
// - Mostrar el mensaje directo en el contenedor.

button2.textContent("")
let text =document.getElementById("textInput")
if (text==="JavaScript") {
    textContent("Great choice! JavaScript is powerful!")
}if (text==="Python") {
    textContent("Nice! Python is very popular!")
}if (text==="PHP"){
    textContent("PHP is strong for backend")
}else{
    textContent("Language not recognized.")
}


// ----------------------------------------------------
// FUNCTION 3: calculateFactorial
// ----------------------------------------------------
// - Limpiar el contenedor.
// - Obtener el valor del Number input.

// - Crear i = 1.
// - Crear result = 1.
// - Usar while mientras i <= valor del input.
// - Multiplicar result *= i.
// - Incrementar i en 1.
// - Mostrar resultado final en el contenedor.
let i =3
let result=2
while (i<=number&&number<=10) {
    result *= i
    textContent(result)
}
// ----------------------------------------------------
// FUNCTION 4: reverseNumbers
// ----------------------------------------------------
// - Limpiar el contenedor.
// - Obtener el valor del number input .

// - Usar un for descendente desde el número hasta 1.
// - Crear div por cada número.
// - Agregar al contenedor.


// ----------------------------------------------------
// FUNCTION 5: showMultiples
// ----------------------------------------------------
// - Limpiar el contenedor.
// - Obtener el número del input.
// - Usar un ciclo for desde 1 hasta el número ingresado.
// - Mostrar SOLO los múltiplos de 3. Hint: usar IF y operador Modulo .
// - Crear un div por cada número.
// - Agregar el div al contenedor.