/*******************************************************
 * PRONAVÍCOLA · PEDIDOS ONLINE — Backend (Apps Script)
 * Pega este archivo en el editor de Apps Script como "Code.gs"
 * Con login: administrador + un usuario por vendedor.
 *******************************************************/

const SH_PEDIDOS = 'PEDIDOS';
const SH_CLIENTES = 'CLIENTES';
const SH_VACUNAS = 'VACUNAS';
const SH_USUARIOS = 'USUARIOS';

const HEADERS = ['ID','FECHA REGISTRO','USUARIO','ZONA COD','ZONA VENTA','RTV','LINEA','NIT','CLIENTE',
  'FECHA ENTREGA','CANTIDAD','TIPO EMPAQUE','QTY POR CAJA','TIPO LINEA','TIR',
  'PLAN VACUNAL DEFAULT','PLAN VACUNAL FINAL','VACUNA1','VACUNA2','VACUNA3','VACUNA4',
  'VACUNA5','VACUNA6','VACUNA7','OBSERVACIONES','DIRECCION','ESTADO'];

// Usuarios iniciales: [usuario, pin, rol, zonas (códigos separados por coma), nombre]
// ⚠️ Después de ejecutar setup(), cambia los PIN en la hoja USUARIOS.
const USUARIOS_INICIALES = [
  ['admin',           '2026', 'ADMIN',    '',          'ADMINISTRADOR'],
  ['jhon.ospina',     '1409', 'VENDEDOR', '0409',      'JHON OSPINA'],
  ['lucia.marin',     '1410', 'VENDEDOR', '0410,0408', 'LUCIA MARIN'],
  ['yeison.londono',  '1401', 'VENDEDOR', '0401',      'YEISON LONDOÑO'],
  ['jhon.kenedy',     '1403', 'VENDEDOR', '0403',      'JHON KENEDY'],
  ['james.diaz',      '1405', 'VENDEDOR', '0405,0404', 'JAMES DIAZ'],
  ['diego.contreras', '1407', 'VENDEDOR', '0407,0406', 'DIEGO CONTRERAS']
];

/*__DATA__*/

/** ▶️ EJECUTA ESTA FUNCIÓN UNA SOLA VEZ para crear las hojas y cargar los maestros. */
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  let sh = ss.getSheetByName(SH_PEDIDOS) || ss.insertSheet(SH_PEDIDOS);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#115227').setFontColor('#ffffff');
    sh.setFrozenRows(1);
  }

  let shc = ss.getSheetByName(SH_CLIENTES) || ss.insertSheet(SH_CLIENTES);
  if (shc.getLastRow() === 0) {
    shc.appendRow(['NIT','CLIENTE','ZONA COD','PLAN VACUNAL','LINEA','DIRECCION']);
    shc.getRange(1,1,1,6).setFontWeight('bold').setBackground('#115227').setFontColor('#ffffff');
    shc.setFrozenRows(1);
    const rows = MAESTROS.clientes;
    shc.getRange(2, 1, rows.length, 6).setNumberFormat('@');
    shc.getRange(2, 1, rows.length, 6).setValues(rows);
  }

  let shv = ss.getSheetByName(SH_VACUNAS) || ss.insertSheet(SH_VACUNAS);
  if (shv.getLastRow() === 0) {
    shv.appendRow(['VACUNA']);
    shv.getRange(1,1).setFontWeight('bold').setBackground('#115227').setFontColor('#ffffff');
    shv.setFrozenRows(1);
    shv.getRange(2, 1, MAESTROS.vacunas.length, 1).setValues(MAESTROS.vacunas.map(v => [v]));
  }

  let shu = ss.getSheetByName(SH_USUARIOS) || ss.insertSheet(SH_USUARIOS);
  if (shu.getLastRow() === 0) {
    shu.appendRow(['USUARIO','PIN','ROL','ZONAS','NOMBRE']);
    shu.getRange(1,1,1,5).setFontWeight('bold').setBackground('#115227').setFontColor('#ffffff');
    shu.setFrozenRows(1);
    shu.getRange(2, 1, USUARIOS_INICIALES.length, 5).setNumberFormat('@');
    shu.getRange(2, 1, USUARIOS_INICIALES.length, 5).setValues(USUARIOS_INICIALES);
  }

  SpreadsheetApp.flush();
  return 'Listo. Clientes: ' + MAESTROS.clientes.length + ', Vacunas: ' + MAESTROS.vacunas.length + ', Usuarios: ' + USUARIOS_INICIALES.length;
}

/** Sirve la aplicación web. */
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Pronavícola · Pedidos')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/** Valida credenciales contra la hoja USUARIOS. Devuelve el perfil o null. */
function validar_(usuario, pin) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SH_USUARIOS);
  if (!sh || sh.getLastRow() < 2) return null;
  const rows = sh.getRange(2, 1, sh.getLastRow() - 1, 5).getDisplayValues();
  const u = String(usuario || '').trim().toLowerCase();
  const p = String(pin || '').trim();
  for (let i = 0; i < rows.length; i++) {
    if (rows[i][0].trim().toLowerCase() === u && rows[i][1].trim() === p) {
      return { usuario: rows[i][0].trim(), rol: rows[i][2].trim().toUpperCase(),
               zonas: rows[i][3].split(',').map(z => z.trim()).filter(String),
               nombre: rows[i][4].trim() };
    }
  }
  return null;
}

/** Login: devuelve el perfil del usuario (sin el PIN). */
function login(usuario, pin) {
  const u = validar_(usuario, pin);
  if (!u) throw new Error('Usuario o PIN incorrecto');
  return u;
}

/** Maestros para la app. Requiere sesión válida. */
function getMaestros(auth) {
  if (!validar_(auth.usuario, auth.pin)) throw new Error('Sesión no válida');
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const shc = ss.getSheetByName(SH_CLIENTES);
  const shv = ss.getSheetByName(SH_VACUNAS);
  const clientes = shc.getLastRow() > 1
    ? shc.getRange(2, 1, shc.getLastRow() - 1, 6).getDisplayValues().filter(r => r[0])
    : [];
  const vacunas = shv.getLastRow() > 1
    ? shv.getRange(2, 1, shv.getLastRow() - 1, 1).getDisplayValues().map(r => r[0]).filter(String)
    : [];
  return { clientes: clientes, vacunas: vacunas };
}

/** Guarda pedidos. El vendedor solo puede registrar en sus zonas. */
function addPedidos(auth, pedidos) {
  const u = validar_(auth.usuario, auth.pin);
  if (!u) throw new Error('Sesión no válida');
  if (!pedidos || !pedidos.length) return { ok: 0 };
  if (u.rol !== 'ADMIN') {
    pedidos.forEach(function (p) {
      if (u.zonas.indexOf(String(p.zonaCod)) === -1) throw new Error('No tienes permiso para la zona ' + p.zonaCod);
    });
  }
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SH_PEDIDOS);
    const ahora = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm:ss');
    const rows = pedidos.map(function (p) {
      return [Utilities.getUuid().slice(0, 8), ahora, u.usuario, p.zonaCod, p.zona, p.rtv, p.linea,
        "'" + p.nit, p.cliente, p.fecha, Number(p.cantidad) || 0, p.empaque, p.qtyBox, p.tipoLinea, p.tir || '',
        p.planDefault || '', p.planFinal || '',
        p.vacunas[0]||'', p.vacunas[1]||'', p.vacunas[2]||'', p.vacunas[3]||'',
        p.vacunas[4]||'', p.vacunas[5]||'', p.vacunas[6]||'',
        p.obs || '', p.dir || '', 'PENDIENTE'];
    });
    sh.getRange(sh.getLastRow() + 1, 1, rows.length, HEADERS.length).setValues(rows);
    return { ok: rows.length };
  } finally {
    lock.releaseLock();
  }
}

/** Pedidos: ADMIN ve todos; VENDEDOR solo los suyos. */
function getPedidos(auth) {
  const u = validar_(auth.usuario, auth.pin);
  if (!u) throw new Error('Sesión no válida');
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SH_PEDIDOS);
  if (sh.getLastRow() < 2) return [];
  let rows = sh.getRange(2, 1, sh.getLastRow() - 1, HEADERS.length).getDisplayValues();
  if (u.rol !== 'ADMIN') {
    rows = rows.filter(function (r) { return r[2].toLowerCase() === u.usuario.toLowerCase(); });
  }
  return rows;
}

/** Elimina un pedido: ADMIN cualquiera; VENDEDOR solo los propios. */
function deletePedido(auth, id) {
  const u = validar_(auth.usuario, auth.pin);
  if (!u) throw new Error('Sesión no válida');
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SH_PEDIDOS);
    if (sh.getLastRow() < 2) return false;
    const data = sh.getRange(2, 1, sh.getLastRow() - 1, 3).getDisplayValues(); // ID, FECHA, USUARIO
    for (let i = 0; i < data.length; i++) {
      if (data[i][0] === id) {
        if (u.rol !== 'ADMIN' && data[i][2].toLowerCase() !== u.usuario.toLowerCase())
          throw new Error('Solo puedes borrar tus propios pedidos');
        sh.deleteRow(i + 2);
        return true;
      }
    }
    return false;
  } finally {
    lock.releaseLock();
  }
}
