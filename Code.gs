// Google Apps Script: pegar en una planilla de Google (Extensiones > Apps Script)
const CLAVE_ESCRITURA = 'cambiar-escritura'; // la usa la app de campo
const CLAVE_LECTURA   = 'cambiar-lectura';   // la usa el panel
const COLS = ['id','fecha','relevador','zona','medidor','direccion','observacion','lat','lng','precision'];

function hoja_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let h = ss.getSheetByName('Relevamientos');
  if (!h) {
    h = ss.insertSheet('Relevamientos');
    h.appendRow(COLS);
    h.getRange('A:E').setNumberFormat('@'); // medidor como texto (conserva ceros)
    h.setFrozenRows(1);
  }
  return h;
}
function salida_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (x) { return salida_({ok:false, error:'formato'}); }
  if (d.key !== CLAVE_ESCRITURA) return salida_({ok:false, error:'clave'});
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const h = hoja_(), n = h.getLastRow();
    const conocidos = new Set(n > 1 ? h.getRange(2,1,n-1,1).getValues().flat() : []);
    const nuevas = [], ids = [];
    (d.items || []).forEach(i => {
      ids.push(i.id);                       // evita duplicados si la app reintenta
      if (!conocidos.has(i.id)) { conocidos.add(i.id); nuevas.push(COLS.map(c => i[c] ?? '')); }
    });
    if (nuevas.length) h.getRange(n+1, 1, nuevas.length, COLS.length).setValues(nuevas);
    return salida_({ok:true, ids});
  } finally { lock.releaseLock(); }
}
function doGet(e) {
  if (e.parameter.key !== CLAVE_LECTURA) return salida_({ok:false, error:'clave'});
  const v = hoja_().getDataRange().getValues(), cab = v.shift();
  return salida_({ok:true, rows: v.map(r => Object.fromEntries(cab.map((c,i) => [c, r[i]])))});
}
