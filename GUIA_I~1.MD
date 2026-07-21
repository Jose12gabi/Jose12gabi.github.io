# Guía: montar Pedidos Pronavícola 100% online (gratis, ~10 min)

Necesitas una cuenta de Google (Gmail). Los vendedores **no** necesitan cuenta: solo abren un link.

## Paso 1 · Crear la hoja de Google
1. Entra a **sheets.new** en tu navegador (crea una hoja de cálculo nueva).
2. Ponle nombre: **Despachos Pronavícola**.

## Paso 2 · Pegar el código
1. En la hoja, menú **Extensiones → Apps Script**.
2. Se abre un editor con un archivo `Código.gs`. Borra lo que tiene y pega **todo** el contenido del archivo `Code.gs` que te entregué.
3. En la línea de arriba del código, cambia el PIN de administrador:
   `const ADMIN_PIN = '2026';`  ← pon el tuyo.
4. Clic en **➕ (junto a "Archivos") → HTML**. Nómbralo exactamente **Index** (sin .html).
   Borra lo que trae y pega todo el contenido del archivo `Index.html` que te entregué.
5. Guarda (💾 o Ctrl+S).

## Paso 3 · Cargar el maestro de clientes (una sola vez)
1. Arriba en el editor, donde dice `doGet`, despliega y elige la función **setup**.
2. Clic en **▶ Ejecutar**. Google te pedirá autorización: acepta con tu cuenta
   (si dice "app no verificada": **Configuración avanzada → Ir a … (no seguro)** — es tu propio código, es seguro).
3. Al terminar, tu hoja tendrá 3 pestañas: **PEDIDOS** (aquí caen los pedidos), **CLIENTES** (maestro de 1.024 clientes con su plan vacunal) y **VACUNAS** (lista de los desplegables).

## Paso 4 · Publicar la app
1. Botón azul **Implementar → Nueva implementación**.
2. Tipo: **Aplicación web**.
3. "Ejecutar como": **Yo**. · "Quién tiene acceso": **Cualquier usuario con el vínculo**.
4. Clic en **Implementar** y copia la **URL de la aplicación web**.

## Paso 5 · Compartir con los vendedores
Envía la URL por WhatsApp. Cada vendedor la abre (funciona en celular), elige su zona, busca el cliente por NIT o nombre (el plan vacunal se llena solo), agrega sus pedidos y pulsa **🚀 Enviar**. Los pedidos caen al instante en la pestaña PEDIDOS de tu hoja.

## Uso diario (tú, administrador)
- Pestaña **📊 Consolidado** de la app (con tu PIN): ves todo en vivo, filtras por zona/fecha, borras errores y descargas el **Excel de 4 hojas** (DespachoConsolida, Transporte, Cartera, PedidosSiesa) igual al formato que usas hoy.
- O simplemente abres la hoja de Google: todo está en PEDIDOS en tiempo real.

## Mantenimiento
- **Nuevo cliente o cambio de plan vacunal**: edítalo directo en la pestaña CLIENTES de la hoja. La app lo toma automáticamente (no hay que tocar código).
- **Nueva vacuna**: agrégala en la pestaña VACUNAS con el formato `V00123:Nombre`.
- **Cambiar algo del código**: edita en Apps Script y luego **Implementar → Administrar implementaciones → ✏️ → Versión: Nueva → Implementar** (la URL no cambia).

## Consejos
- Los NITs con planes vacunales distintos en tu Excel viejo se depuraron tomando el primero; revisa la pestaña CLIENTES cuando puedas.
- Haz una prueba tú mismo como "vendedor" antes de compartir el link.
