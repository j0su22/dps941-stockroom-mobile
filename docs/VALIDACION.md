# Validación de la integración final

## Ejecutado en el entorno de desarrollo

| Comprobación | Resultado |
| --- | --- |
| TypeScript web | Sin errores |
| Pruebas de negocio web | 18 aprobadas |
| ESLint web | Sin errores ni advertencias |
| next build | Compilación de producción aprobada |
| TypeScript móvil | Sin errores |
| Pruebas de negocio móvil | 14 aprobadas |
| expo install --check | Dependencias compatibles |
| Expo export Android/iOS | Bundles generados |
| Reglas Firestore en emulador | Casos autorizados y rechazos esperados aprobados |
| UI con React/DOM emulado y Firebase emulado | Flujo admin/técnico aprobado |

Las pruebas de reglas comprueban lectura sin sesión, cuentas activas, protección de roles y stock, incorporación de técnicos, concurrencia sin sobreventa, reintento idempotente, instalación, cuarentena, historial inmutable y autor falsificado. También comprueban entradas y traslados completos, rechazo de traslados parciales, altas con stock inicial cero, permisos de proyectos, rechazo de autoedición de rol e inactividad.

La prueba UI emulada utiliza los componentes React reales con contextos de navegación, Authentication y Firestore locales: acceso por correo admin/técnico, navegación, inventario, reportes, entrada desde formulario, transacciones reales de salida/instalación/devolución, cierre de sesión y opciones por rol. No utiliza respuestas mock para las escrituras. Su semilla y contraseña son exclusivamente sintéticas y locales.

## Verificaciones que requieren el entorno del equipo

- Apariencia, responsive y accesibilidad en navegadores reales. El navegador automatizado no pudo ejecutarse por restricciones del entorno; el DOM emulado no valida presentación visual.
- Google y recuperación de correo desde el dominio final Vercel.
- Foto real de cámara/galería y sincronización web/teléfono.
- APK actualizado instalado, firma y conexión a Metro o APK preview autónomo. No se realizó una nueva compilación Gradle/EAS.
- Dispositivo iOS. El bundle iOS generado no equivale a compilar ni instalar una app iOS.
- Despliegue Vercel y publicación de las reglas en stockroom-dps.
- Colaboradores y commits de cada integrante en los repositorios remotos.

El Google Android de la versión previa fue confirmado por el equipo. No se afirma una nueva prueba contra el proyecto real durante esta integración. No se modificaron datos ni configuración remota.
