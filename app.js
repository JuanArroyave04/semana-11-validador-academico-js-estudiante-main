const form = document.getElementById("formRegistro");
const btnLimpiar = document.getElementById("btnLimpiar");
const btnEjemplos = document.getElementById("btnEjemplos");

const panelMensajes =
  document.getElementById("panelMensaje");

const tablaRegistros =
  document.getElementById("tablaRegistros");

const resumen =
  document.getElementById("resumen");

const registros = [];

/*
========================================
EVENTOS
========================================
*/

form.addEventListener("submit", validarRegistro);

btnLimpiar.addEventListener(
  "click",
  limpiarFormulario
);

btnEjemplos.addEventListener(
  "click",
  cargarCasosPrueba
);

/*
========================================
VALIDAR REGISTRO
========================================
*/

function validarRegistro(evento) {

  evento.preventDefault();

  const nombre =
    document.getElementById("nombre")
    .value
    .trim();

  const correo =
    document.getElementById("email")
    .value
    .trim();

  const edad = Number(
    document.getElementById("edad").value
  );

  const nota = Number(
    document.getElementById("nota").value
  );

  const asistencia = Number(
    document.getElementById("asistencia").value
  );

  const proyecto =
    document.getElementById("proyecto")
    .value
    .trim();

  const linea =
    document.getElementById("linea").value;

  /*
  ========================================
  VALIDACIONES
  ========================================
  */

  if (nombre.length < 3) {

    mostrarMensaje(
      "El nombre debe tener mínimo 3 caracteres.",
      "error"
    );

    return;
  }

  if (
    !correo.includes("@") ||
    !correo.includes(".")
  ) {

    mostrarMensaje(
      "Correo electrónico inválido.",
      "error"
    );

    return;
  }

  if (edad < 12) {

    mostrarMensaje(
      "La edad mínima es 12 años.",
      "error"
    );

    return;
  }

  if (nota < 0 || nota > 5) {

    mostrarMensaje(
      "La nota debe estar entre 0 y 5.",
      "error"
    );

    return;
  }

  if (
    asistencia < 0 ||
    asistencia > 100
  ) {

    mostrarMensaje(
      "La asistencia debe estar entre 0 y 100.",
      "error"
    );

    return;
  }

  if (proyecto === "") {

    mostrarMensaje(
      "Debes ingresar un proyecto.",
      "error"
    );

    return;
  }

  if (linea === "") {

    mostrarMensaje(
      "Selecciona una línea.",
      "error"
    );

    return;
  }

  /*
  ========================================
  CALCULAR ESTADO
  ========================================
  */

  const estado =
    calcularEstado(
      nota,
      asistencia
    );

  const recomendacion =
    obtenerRecomendacion(
      estado,
      edad,
      linea
    );

  /*
  ========================================
  CREAR OBJETO
  ========================================
  */

  const nuevoRegistro = {

    nombre,
    correo,
    edad,
    nota,
    asistencia,
    proyecto,
    linea,
    estado,
    recomendacion
  };

  /*
  ========================================
  GUARDAR
  ========================================
  */

  registros.push(nuevoRegistro);

  /*
  ========================================
  ACTUALIZAR UI
  ========================================
  */

  renderizarTabla();

  actualizarResumen();

  mostrarMensaje(
    "Registro guardado correctamente.",
    "success"
  );

  limpiarFormulario();
}

/*
========================================
CALCULAR ESTADO
========================================
*/

function calcularEstado(
  nota,
  asistencia
) {

  if (
    nota >= 3.5 &&
    asistencia >= 70
  ) {

    return "Aprobado";
  }

  if (
    nota >= 3.0 ||
    asistencia >= 60
  ) {

    return "Plan de mejora";
  }

  return "No aprobado";
}

/*
========================================
RECOMENDACION
========================================
*/

function obtenerRecomendacion(
  estado,
  edad,
  linea
) {

  let recomendacion = "";

  switch (linea) {

    case "web":

      recomendacion =
        "Fortalecer HTML, CSS y JavaScript.";

      break;

    case "datos":

      recomendacion =
        "Mejorar manejo de datos.";

      break;

    case "automatizacion":

      recomendacion =
        "Optimizar automatización.";

      break;

    case "formulario":

      recomendacion =
        "Mejorar validaciones.";

      break;

    default:

      recomendacion =
        "Completar información.";
  }

  if (estado === "No aprobado") {

    recomendacion =
      "Requiere acompañamiento docente.";
  }

  if (edad < 14) {

    recomendacion +=
      " Trabajar con tutor.";
  }

  return recomendacion;
}

/*
========================================
TABLA
========================================
*/

function renderizarTabla() {

  tablaRegistros.innerHTML = "";

  if (registros.length === 0) {

    tablaRegistros.innerHTML = `
      <tr>
        <td colspan="7">
          No hay registros.
        </td>
      </tr>
    `;

    return;
  }

  registros.forEach((registro) => {

    const fila =
      document.createElement("tr");

    fila.innerHTML = `
      <td>
        ${registro.nombre}
        <br>
        <small>
          ${registro.correo}
        </small>
      </td>

      <td>${registro.edad}</td>

      <td>${registro.nota}</td>

      <td>${registro.asistencia}%</td>

      <td>
        ${formatearLinea(
          registro.linea
        )}
      </td>

      <td>${registro.estado}</td>

      <td>
        ${registro.recomendacion}
      </td>
    `;

    tablaRegistros.appendChild(fila);
  });
}

/*
========================================
RESUMEN
========================================
*/

function actualizarResumen() {

  const aprobados =
    registros.filter(
      r => r.estado === "Aprobado"
    ).length;

  const mejora =
    registros.filter(
      r => r.estado === "Plan de mejora"
    ).length;

  const noAprobados =
    registros.filter(
      r => r.estado === "No aprobado"
    ).length;

  resumen.innerHTML = `
    <strong>Resumen:</strong>
    Total: ${registros.length}
    |
    Aprobados: ${aprobados}
    |
    Plan de mejora: ${mejora}
    |
    No aprobados: ${noAprobados}
  `;
}

/*
========================================
FORMATEAR LINEA
========================================
*/

function formatearLinea(linea) {

  const etiquetas = {

    web:
      "Página web comunitaria",

    datos:
      "Registro y manejo de datos",

    automatizacion:
      "Automatización",

    formulario:
      "Formularios"
  };

  return etiquetas[linea];
}

/*
========================================
MENSAJES
========================================
*/

function mostrarMensaje(
  texto,
  tipo
) {

  panelMensajes.textContent = texto;

  panelMensajes.className =
    tipo;

  panelMensajes.style.display =
    "block";
}

/*
========================================
LIMPIAR
========================================
*/

function limpiarFormulario() {

  form.reset();
}

/*
========================================
CASOS DE PRUEBA
========================================
*/

function cargarCasosPrueba() {

  const casos = [

    {
      nombre: "Ana Torres",
      correo: "ana@gmail.com",
      edad: 15,
      nota: 4.5,
      asistencia: 90,
      proyecto: "Feria digital",
      linea: "web"
    },

    {
      nombre: "Luis Mejia",
      correo: "luis@gmail.com",
      edad: 13,
      nota: 3.2,
      asistencia: 68,
      proyecto: "Datos rurales",
      linea: "datos"
    }
  ];

  casos.forEach((caso) => {

    const estado =
      calcularEstado(
        caso.nota,
        caso.asistencia
      );

    const recomendacion =
      obtenerRecomendacion(
        estado,
        caso.edad,
        caso.linea
      );

    registros.push({
      ...caso,
      estado,
      recomendacion
    });
  });

  renderizarTabla();

  actualizarResumen();

  mostrarMensaje(
    "Casos cargados correctamente.",
    "success"
  );
}