05 - Mapa conceptual / Notes
# 05 - Mapa conceptual / Notes

## Tema central

# Errores frecuentes en JavaScript, depuracion sistematica y control de flujos

---

# 1. Errores frecuentes en JavaScript

## Error de sintaxis

- Definicion:
  Ocurre cuando el codigo esta mal escrito y JavaScript no puede interpretarlo correctamente.

- Ejemplo:

```js
if (edad >= 18 {
Como se corrige:
Agregando el parentesis faltante.
if (edad >= 18) {
Error de referencia
Definicion:
Ocurre cuando se intenta usar una variable o elemento que no existe.
Ejemplo:
panelResultado.textContent = "Hola";
Como se corrige:
Usando el nombre correcto de la variable.
panelMensajes.textContent = "Hola";
Error de tipo
Definicion:
Ocurre cuando se usa un dato con un tipo incorrecto.
Ejemplo:
let nota = "5";
let suma = nota + 1;

Resultado incorrecto:

51
Como se corrige:
Convirtiendo el valor a numero.
let nota = Number("5");
Error logico
Definicion:
El programa funciona pero produce resultados incorrectos.
Ejemplo:
if (estado = "No aprobado")
Como se corrige:
Usando comparacion estricta.
if (estado === "No aprobado")
Error en eventos
Definicion:
Ocurre cuando un evento esta mal configurado.
Ejemplo:
form.addEventListener("submit", validarRegistro());
Como se corrige:
Pasando la funcion sin ejecutarla.
form.addEventListener("submit", validarRegistro);
2. Depuracion sistematica
Reproducir error

Consiste en ejecutar nuevamente el sistema para identificar exactamente donde ocurre el problema.

Leer consola

La consola del navegador ayuda a detectar errores de sintaxis, variables indefinidas y problemas de ejecucion.

Usar console.log()

Permite imprimir valores y verificar el comportamiento interno del programa.

Ejemplo:

console.log(nota);
Corregir una cosa a la vez

Es importante modificar un solo error y luego probar para evitar nuevos problemas.

Probar de nuevo

Despues de cada correccion se debe ejecutar nuevamente el sistema.

Documentar

Registrar cada error ayuda a comprender el proceso de solucion y mejora el aprendizaje.

3. Control de flujos
if

Permite ejecutar codigo si una condicion es verdadera.

Ejemplo:

if (edad >= 18)
else

Ejecuta codigo cuando la condicion no se cumple.

Ejemplo:

else {
  console.log("Menor de edad");
}
else if

Permite evaluar multiples condiciones.

Ejemplo:

if (nota >= 4.0) {

} else if (nota >= 3.0) {

}
switch

Sirve para evaluar diferentes casos.

Ejemplo:

switch(linea)
for

Permite recorrer listas o arreglos.

Ejemplo:

for (let i = 0; i < registros.length; i++)
while

Ejecuta codigo mientras una condicion sea verdadera.

Ejemplo:

while (contador < 5)
4. Buenas practicas
Nombres claros

Usar nombres faciles de entender.

Ejemplo:

panelMensajes
Conversion de tipos

Convertir cadenas a numeros cuando sea necesario.

Ejemplo:

Number(nota)
Validacion de entradas

Verificar datos antes de procesarlos.

Ejemplo:

if (nombre.length < 3)
Comparaciones correctas

Usar === para comparaciones estrictas.

Pruebas con datos validos e invalidos

Probar diferentes escenarios para verificar el funcionamiento.

Bitacora de depuracion

Documentar errores encontrados y soluciones aplicadas.


