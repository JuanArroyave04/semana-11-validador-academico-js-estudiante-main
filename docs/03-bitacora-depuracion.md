# 03 - Bitacora de depuracion

Completa esta tabla durante el desarrollo. Debes registrar minimo 8 hallazgos.

| No. | Error encontrado | Tipo de error | Archivo y linea aproximada | Como lo detecte | Solucion aplicada | Prueba realizada | Resultado |
|---:|---|---|---|---|---|---|---|
| 1 | Falta de parentesis en condicion `if (nombre.length < 3` | Sintaxis | app.js linea 30 | La consola del navegador mostraba error de sintaxis | Se agrego el parentesis faltante `)` | Ejecutar el formulario | El JS cargo correctamente |
| 2 | ID incorrecto del boton `btnEjemplo` | DOM | app.js linea 13 | El boton de ejemplos no respondia | Se cambio a `btnEjemplos` | Click en cargar ejemplos | El boton funciono correctamente |
| 3 | Evento submit ejecutado incorrectamente | Eventos | app.js linea 16 | El formulario ejecutaba la funcion automaticamente | Se elimino `()` en `validarRegistro` | Enviar formulario manualmente | El evento funciono correctamente |
| 4 | ID incorrecto del correo `email` | DOM | app.js linea 21 | El correo no era capturado | Se cambio `email` por `correo` | Registrar usuario | El correo fue capturado correctamente |
| 5 | Condicion de edad invertida | Logica | app.js linea 39 | Usuarios validos eran rechazados | Se cambio `edad >= 12` por `edad < 12` | Probar edades menores y mayores | La validacion funciono correctamente |
| 6 | Validacion imposible de nota | Logica | app.js linea 44 | Nunca aparecia el error de nota | Se cambio `&&` por `||` | Ingresar notas invalidas | La validacion funciono correctamente |
| 7 | Comparacion incorrecta en estado | Logica | app.js linea 102 | Todos los estados terminaban como "No aprobado" | Se cambio `=` por `===` | Registrar estudiantes | Los estados quedaron correctos |
| 8 | Ciclo `for` recorria un elemento extra | Logica | app.js linea 123 | Aparecia error undefined en consola | Se cambio `<=` por `<` | Renderizar tabla | La tabla cargo correctamente |
| 9 | Variable incorrecta `panelResultado` | DOM | app.js linea 172 | Los mensajes no aparecian | Se cambio por `panelMensajes` | Mostrar mensajes | Los mensajes aparecieron correctamente |
| 10 | Error en `classlist` | Sintaxis DOM | app.js linea 173 | Error en consola indicando metodo inexistente | Se cambio `classlist` por `classList` | Mostrar mensajes visuales | Las clases CSS funcionaron correctamente |

## Preguntas de cierre

1. Cual fue el error mas dificil de encontrar y por que?

Respuesta:

El error mas dificil fue el de la comparacion incorrecta `estado = "No aprobado"` porque el sistema seguia funcionando parcialmente, pero alteraba toda la logica interna de recomendaciones. Fue dificil porque no generaba errores visibles en consola.

---

2. Que herramienta te ayudo mas: consola, `console.log()`, lectura del codigo o pruebas manuales?

Respuesta:

La herramienta que mas ayudo fue la consola del navegador porque permitio identificar errores de sintaxis, variables indefinidas y problemas de ejecucion rapidamente. Tambien fueron utiles las pruebas manuales del formulario.

---

3. Que aprendiste sobre control de flujos?

Respuesta:

Aprendi que las condiciones y operadores logicos son fundamentales para controlar correctamente el comportamiento del sistema. Un pequeno error en operadores como `&&`, `||` o `=` puede cambiar completamente el flujo de ejecucion.

---

4. Que buena practica aplicarias en tus proximos proyectos?

Respuesta:

Aplicaria buenas practicas como nombrar correctamente variables e IDs, validar datos cuidadosamente, probar cada funcionalidad paso a paso y usar la consola constantemente para detectar errores rapidamente.