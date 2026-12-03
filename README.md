# Paw Portal — Sistema de Gestión Veterinaria y Ventas
**Proyecto Final / Unidad 3: Back End — Equipo 6 (Grupo LITIID42)**  
Licenciatura en Ingeniería en Tecnologías de la Información e Innovación Digital — Universidad Tecnológica de Cancún[cite: 1]

## Integrantes del Equipo y Aportaciones
| Integrante | Rol / Módulo | Aportaciones Principales |
| :--- | :--- | :--- |
| **Jaydy Melina Galvez Sosa** | Full-Stack / Arquitectura y Citas | Arquitectura en capas de Express (`routes → controllers → repositories`), integración FrontEnd-BackEnd, manejo centralizado de errores, reglas de negocio y script SQL. |
| **Daira Itzel Sosa Pech** | Front-End / Interfaz y Estados | Vistas en React + TypeScript (`citas.tsx`, `inventario.tsx`, `ventas.tsx`, `login.tsx`), consumo de API, manejo de estados de carga y validación de formularios. |
| **Arianna Sayuri Rivera Martínez** | Back-End / Inventario y Ventas | Endpoints de productos y ventas transaccionales (`BEGIN / COMMIT / ROLLBACK`), validación de stock y pruebas de API. |
| **Yahir Alexis Tun Mena** | Base de Datos y Documentación | Diseño relacional en MySQL (`paw_portal`), llaves foráneas, restricciones de integridad (`CHECK`), datos de prueba y documentación técnica. |

---

## 1. Planteamiento del Problema y Alcance (Equipo 6)
**Paw Portal** es una aplicación web Full-Stack desarrollada en React, TypeScript, Node.js (Express) y MySQL para optimizar la administración clínica de una veterinaria[cite: 1]. El sistema resuelve la desorganización en el agendamiento de citas, el control de inventario de productos (alimentos, medicamentos y accesorios), la ejecución de un punto de venta interactivo con tickets y la protección contra el abandono de mascotas mediante el registro y verificación de identificaciones (INE).

De acuerdo con el alcance pactado para el **Equipo 6**, el sistema implementa los módulos de **Gestor de Citas** y **Gestor de Inventario** (incluyendo el punto de venta transaccional y la gestión vinculada de usuarios y mascotas) bajo el flujo arquitectónico:
**`React (TypeScript) → API Express (Routes) → Controllers → Repositories → MySQL → Respuesta JSON → Interfaz`**[cite: 1, 5].

---

## 2. Flujo del Proceso y Reglas de Negocio

### Módulo de Citas (`src/pages/citas.tsx` & `/api/citas`):
1. **Búsqueda Global y Filtrado:** Cuenta con un buscador que filtra las citas almacenadas en MySQL y un selector rápido de fecha.
2. **Paneles Informativos:** Organizado en **Citas Confirmadas del Día** (según la fecha seleccionada) y **Solicitudes Por Confirmar**.
3. **Reglas de Negocio y Validación Back-End:**
   - Captura datos de contacto (teléfono principal y secundario), nombre del responsable y paciente, empleado asignado, estatus de pago y la verificación de credencial INE (`dejo_ine`, medida anti-abandono).
   - **Validación de horario ocupado (`409 Conflict`):** El backend impide agendar o reprogramar una cita activa si ya existe otra registrada en la misma fecha y hora.
   - **Baja lógica (`DELETE /api/citas/:id`):** Al cancelar una cita, el registro no se elimina físicamente de la base de datos; su estado cambia a `'cancelada'`.

### Módulo de Inventario (`src/pages/inventario.tsx` & `/api/productos`):
1. **Administración de Stock:** Vista independiente para consultar existencias reales desde MySQL filtradas por sección.
2. **Control de Existencias (`PUT /api/productos/:id/stock`):** Permite actualizar cantidades validando en el servidor que el stock sea un número entero mayor o igual a `0` (`400 Bad Request` si es negativo).
3. **Registro de Nuevos Productos (`POST /api/productos`):** Modal para dar de alta artículos validando nombre, categoría, `precio_venta > 0` y `stock >= 0`.

### Módulo de Ventas (`src/pages/ventas.tsx` & `/api/ventas`):
1. **Catálogo por Secciones:** Visualización de productos por categorías (*Alimentos*, *Medicamentos*, *Accesorios*) con indicador en tiempo real del stock disponible en MySQL.
2. **Carrito Interactivo:** Permite agregar productos, incrementar (`+`), decrementar (`-`) o retirar artículos de la lista.
3. **Transacción SQL y Ticket:** Al confirmar la venta, el backend ejecuta una transacción (`BEGIN / COMMIT / ROLLBACK`) que bloquea filas con `FOR UPDATE`, verifica existencias suficientes (`409 Conflict` si no alcanza el stock), registra la venta en `Ventas` y `Detalle_Ventas`, descuenta el inventario en `Productos` y muestra el ticket desglosado en pantalla.

---

## 3. Arquitectura y Modelo de Datos

```text
+-----------------------+      HTTP / JSON      +-------------------------+
|    Frontend React     | <-------------------> |     Express Routes      |
|  (Vite + TypeScript)  |    CORS habilitado    |   (/api/citas, etc.)    |
|     Puerto 5173       |                       |       Puerto 3000       |
+-----------------------+                       +------------+------------+
                                                             |
                                                             v
+-----------------------+      SQL Params       +-------------------------+
|     Base de Datos     | <-------------------> |       Controllers       |
|   MySQL (paw_portal)  |     Repositories      |  (Validación y HTTP)    |
+-----------------------+                       +-------------------------+