# Prueba de integración en Firebase real

Usar cuentas y materiales de demostración. Registrar existencias iniciales antes de comenzar.

1. Entrar a la web como admin y al móvil como técnico con cuentas del mismo proyecto Firebase.
2. Crear en web una referencia consumible sin stock y registrar entrada de 10 unidades. El móvil debe mostrar 10 disponibles.
3. Crear proyecto, asignar técnico y realizar salida de 3 unidades. Deben quedar 7 disponibles y 3 pendientes en ambos clientes.
4. Instalar 1 desde el móvil con evidencia real: disponibilidad sigue en 7, pendiente baja a 2, instalada sube a 1. Ver foto e historial desde la web.
5. Devolver 1 en buen estado desde web o móvil: disponibilidad 8 y pendiente 1.
6. Devolver la última unidad dañada: disponibilidad sigue en 8 y cuarentena sube a 1.
7. Verificar el reporte y exportar CSV. Filtrar historial por material y consultar sus movimientos.
8. Probar rechazo de cantidades negativas, decimales, stock insuficiente y operaciones como otro técnico.
9. Cerrar/abrir sesión y confirmar persistencia. Probar correo, Google y recuperación de contraseña en el dominio autorizado.
10. Trasladar todas las unidades disponibles de una referencia desde web. Ver ubicación actualizada en móvil.

No repetir una operación por una demora sin verificar el historial. El APK development requiere Metro; preview genera un APK autónomo. La firma del APK debe coincidir con las huellas registradas en Firebase.
