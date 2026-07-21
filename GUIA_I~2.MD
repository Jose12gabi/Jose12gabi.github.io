# Guía: Pedidos Pronavícola online CON LOGIN (gratis, ~10 min)

Versión con inicio de sesión: cada vendedor tiene su usuario y PIN, y el administrador ve el consolidado de todos. Usa los archivos **Code_Login.gs** e **Index_Login.html**.

## Paso 1 · Crear la hoja de Google
1. Entra a **sheets.new** (crea una hoja nueva con tu cuenta de Google).
2. Nómbrala **Despachos Pronavícola**.

## Paso 2 · Pegar el código
1. Menú **Extensiones → Apps Script**.
2. En el archivo `Código.gs`: borra lo que tiene y pega todo el contenido de **Code_Login.gs**.
3. Clic en **➕ → HTML**, nómbralo exactamente **Index** (sin .html). Pega todo el contenido de **Index_Login.html**.
4. Guarda (Ctrl+S).

## Paso 3 · Cargar maestros y usuarios (una sola vez)
1. Arriba, elige la función **setup** y clic en **▶ Ejecutar**. Autoriza con tu cuenta
   (si dice "app no verificada": Configuración avanzada → Ir a … — es tu propio código).
2. Tu hoja tendrá 4 pestañas: **PEDIDOS**, **CLIENTES** (1.024 clientes con plan vacunal), **VACUNAS** y **USUARIOS**.

## Paso 4 · Usuarios y PINs
En la pestaña **USUARIOS** quedan creados (⚠️ cámbiales el PIN ahí mismo antes de compartir):

| Usuario | PIN inicial | Rol | Zonas |
|---|---|---|---|
| admin | 2026 | ADMIN | todas |
| jhon.ospina | 1409 | VENDEDOR | Antioquia |
| lucia.marin | 1410 | VENDEDOR | Costa y Santanderes |
| yeison.londono | 1401 | VENDEDOR | Sabana |
| jhon.kenedy | 1403 | VENDEDOR | Tolima |
| james.diaz | 1405 | VENDEDOR | Cafetera y Valle Broiler |
| diego.contreras | 1407 | VENDEDOR | Cafetera y Valle Pollitas |

Para agregar o quitar vendedores, edita filas en esa pestaña (ZONAS = códigos separados por coma, ej: `0410,0408`). No hay que tocar código.

## Paso 5 · Publicar
1. **Implementar → Nueva implementación → Aplicación web**.
2. "Ejecutar como": **Yo** · "Quién tiene acceso": **Cualquier usuario con el vínculo**.
3. Copia la URL y compártela por WhatsApp. La misma URL sirve para todos: cada uno entra con su usuario.

## Cómo funciona
- **Vendedor**: entra con su usuario → solo ve sus zonas → busca cliente por NIT/nombre (plan vacunal automático) → agrega pedidos → **Enviar**. Abajo ve sus pedidos ya enviados y puede borrar los propios si se equivocó.
- **Administrador** (usuario `admin`): ve el consolidado de TODOS los vendedores en vivo, con totales por zona, filtros por zona/vendedor/fecha, puede borrar cualquier pedido y descarga el **Excel de 4 hojas** (DespachoConsolida, Transporte, Cartera, PedidosSiesa).
- La seguridad la controla el servidor: un vendedor no puede ver ni tocar pedidos ajenos aunque manipule la página.

## Mantenimiento
- Clientes nuevos o cambios de plan vacunal: pestaña **CLIENTES**.
- Vacunas nuevas: pestaña **VACUNAS** (formato `V00123:Nombre`).
- Cambios de código: **Implementar → Administrar implementaciones → ✏️ → Versión: Nueva → Implementar** (la URL no cambia).
