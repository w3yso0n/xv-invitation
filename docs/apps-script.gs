/**
 * Registro de confirmaciones en Google Sheets.
 *
 * Recibe un POST con JSON desde /api/rsvp (del lado del servidor) y guarda una fila por familia.
 * Si la familia ya había confirmado, actualiza su fila en lugar de agregar otra.
 *
 * Instrucciones de despliegue: ver la sección "Google Apps Script" del README.
 */

var NOMBRE_HOJA = "Confirmaciones";

// Orden de las columnas en la hoja
var COLUMNAS = [
  "fecha",
  "familia",
  "lugares",
  "asiste",
  "total",
  "adultos",
  "adolescentes",
  "niños",
  "invitados",
  "cumpleañero",
  "restricciones",
  "mensaje",
];

// Nombre de cada columna en el JSON que envía la página
var CLAVES = [
  "fecha",
  "familia",
  "lugares",
  "asiste",
  "total",
  "adultos",
  "adolescentes",
  "ninos",
  "invitados",
  "cumpleanero",
  "restricciones",
  "mensaje",
];

function doPost(e) {
  // Evita que dos envíos al mismo tiempo escriban la misma fila
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
  } catch (err) {
    return responder({ ok: false, error: "El registro está ocupado, intenta de nuevo" });
  }

  try {
    if (!e || !e.postData || !e.postData.contents) {
      return responder({ ok: false, error: "Sin datos" });
    }

    var datos = JSON.parse(e.postData.contents);
    if (!datos.familia) {
      return responder({ ok: false, error: "Falta la familia" });
    }

    var hoja = obtenerHoja();
    var fila = CLAVES.map(function (clave) {
      var valor = datos[clave];
      if (valor === undefined || valor === null) return "";
      if (clave === "fecha") return new Date(valor);
      // Evita que Sheets interprete como fórmula un texto que empieza con =, +, - o @
      if (typeof valor === "string" && /^[=+\-@]/.test(valor)) return "'" + valor;
      return valor;
    });

    var existente = buscarFamilia(hoja, String(datos.familia));
    if (existente > 0) {
      hoja.getRange(existente, 1, 1, COLUMNAS.length).setValues([fila]);
    } else {
      hoja.appendRow(fila);
    }

    return responder({ ok: true, actualizado: existente > 0 });
  } catch (err) {
    return responder({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** Respuesta simple para comprobar que el despliegue funciona desde el navegador */
function doGet() {
  return responder({ ok: true, mensaje: "Registro de confirmaciones activo" });
}

/** Devuelve la hoja; si no existe la crea con los encabezados */
function obtenerHoja() {
  var libro = SpreadsheetApp.getActiveSpreadsheet();
  var hoja = libro.getSheetByName(NOMBRE_HOJA);
  if (!hoja) {
    hoja = libro.insertSheet(NOMBRE_HOJA);
  }
  if (hoja.getLastRow() === 0) {
    hoja.appendRow(COLUMNAS);
    hoja.setFrozenRows(1);
    hoja.getRange(1, 1, 1, COLUMNAS.length).setFontWeight("bold");
  }
  return hoja;
}

/** Número de fila de la familia (sin distinguir mayúsculas), o 0 si no existe */
function buscarFamilia(hoja, familia) {
  var ultima = hoja.getLastRow();
  if (ultima < 2) return 0;
  var buscada = normalizar(familia);
  var valores = hoja.getRange(2, 2, ultima - 1, 1).getValues(); // columna B = familia
  for (var i = 0; i < valores.length; i++) {
    if (normalizar(String(valores[i][0])) === buscada) return i + 2;
  }
  return 0;
}

function normalizar(texto) {
  return texto.replace(/^'/, "").trim().toLowerCase().replace(/\s+/g, " ");
}

function responder(objeto) {
  return ContentService.createTextOutput(JSON.stringify(objeto)).setMimeType(ContentService.MimeType.JSON);
}
