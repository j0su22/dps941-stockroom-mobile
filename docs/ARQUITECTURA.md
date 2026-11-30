# Arquitectura compartida

Web React + Next.js y móvil React Native se conectan directamente a Firebase Authentication y a un mismo Firestore. No hay servidor JSON Server, Cloud Functions ni Cloud Storage en ejecución.

## Capas

- UI: pantallas, componentes, formularios y navegación.
- Lógica: funciones puras de `src/domain`, validación y selectores por rol.
- Datos: servicios Firebase y transacciones; reglas de Firestore validan las escrituras del cliente.

## Colecciones

| Colección | Contenido |
| --- | --- |
| users | Perfil por UID, nombre, correo, rol y active |
| equipment | Referencia, tipo serializado/consumible, disponibilidad y cuarentena |
| projects | Cliente, ubicación, estado y técnicos |
| assignments | Entregado, instalado y devuelto por proyecto/técnico |
| movements | Historial inmutable, autor, responsable y createdAt del servidor |

## Operaciones

Salida: stock disminuye y se crea asignación. Instalación: aumenta instalado sin volver a descontar stock. Devolución buena: repone disponibilidad; dañada o en revisión aumenta cuarentena. Estas operaciones actualizan equipo, asignación y movimiento en una transacción.

Entrada web: incrementa stock y genera movimiento en una transacción. El alta inicial crea la referencia con stock cero. Un serial existente no puede ingresarse de nuevo. Traslado web: cambia la ubicación de toda la disponibilidad de una referencia, sin cambiar su stock; no representa un desglose de existencias por almacén.

Las entradas y traslados no tienen asignación ni proyecto. El móvil los muestra en el historial de administración/bodega. Los formularios técnicos mantienen salida, instalación y devolución.

## Permisos

| Operación | ADMIN | WAREHOUSE | TECHNICIAN |
| --- | --- | --- | --- |
| Consultar catálogo compartido | Sí | Sí | Sí |
| Salida/instalación/devolución | Cualquier asignación válida | Cualquier asignación válida | Solo sus asignaciones/proyectos |
| Crear referencias e ingresar/trasladar stock | Sí | Sí | No |
| Crear proyectos y agregar técnicos | Sí | No | No |
| Cambiar estado de proyecto | Sí | No | No |
| Cambiar rol/actividad de otra cuenta | Sí | No | No |

El registro público crea técnicos activos sin proyectos. Cada administrador conserva su propia cuenta: no puede desactivarse o cambiar su rol desde este módulo. No se editan contraseñas ajenas. El directorio y catálogo son compartidos entre miembros activos; el filtrado visual no constituye aislamiento de lectura por técnico.

## Límites

Las operaciones requieren conexión. No existe cola offline. Las evidencias son miniaturas JPEG de hasta 180000 caracteres en Firestore. El historial no se borra ni se edita desde el cliente. Ante un resultado incierto tras reiniciar, revisar historial antes de repetir. El cierre de proyecto se valida en la UI para evitar pendientes; Firestore limita estados y permisos, pero no cuenta asignaciones por proyecto al cerrarlo. No hay borrado de equipos, proyectos o usuarios ni flujo de desinstalación.

Los dos repositorios incluyen la misma copia de firestore.rules. Publicar una sola copia por actualización. El proyecto Firebase existente es la fuente de datos; no volver a ejecutar la semilla sobre el inventario operativo.
