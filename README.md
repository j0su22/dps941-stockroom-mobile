# Stockroom móvil · Grupo Dtech

Aplicación React Native / Expo SDK 55 con Firebase Authentication y Firestore compartido con [Stockroom web](https://github.com/j0su22/dps941-stockroom-web).

## Integrantes

| Carnet | Estudiante |
| --- | --- |
| CA242249 | Josué David Cortez Aguilar |
| DE232708 | Rogers Daniel Deleón Escobar |

## Funciones

Acceso por correo y Google, registro técnico, recuperación/cambio de contraseña, catálogo, lectura QR/código de barras, proyectos, alertas, salidas, instalaciones, devoluciones e historial. Las evidencias son miniaturas JPEG en Firestore; no se usa Cloud Storage. Las entradas y traslados registrados desde la web aparecen en el historial de administración y bodega.

## Instalación

Node 22.13.1 o superior.

```powershell
npm ci
Copy-Item .env.example .env
npm run check
```

Completar EXPO_PUBLIC_FIREBASE_* con la app web de stockroom-dps. Mantener EXPO_PUBLIC_EMULATOR_HOST vacío para Firebase real. Conservar los valores Google y los archivos Firebase locales de la instalación existente. No colocar claves administrativas ni contraseñas en .env.

Correo y Firestore en Expo Go compatible:

```powershell
npx expo start --go --clear
```

Google en el APK de desarrollo instalado:

```powershell
npx expo start --dev-client --clear
```

Para generar otro APK development:

```powershell
npx eas-cli build --platform android --profile development
```

APK autónomo, sin Metro:

```powershell
npx eas-cli build --platform android --profile preview
```

Mantener el paquete com.dtech.stockroom y la firma EAS existente. Sus SHA-1/SHA-256 deben estar registrados en Firebase Android. Descargar google-services.json de ese registro y mantener GOOGLE_SERVICES_JSON=./google-services.json. EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID debe ser el OAuth client ID de tipo Web. No es un client secret.

.easignore permite enviar .env y google-services.json a EAS mientras .gitignore los excluye de Git. No incluir claves privadas de cuentas de servicio en la carpeta del proyecto. EAS está sujeto a las cuotas de la cuenta; la aplicación utiliza Firebase Spark sin Functions ni Storage.

## Reglas y datos

Publicar firestore.rules actualizado una sola vez para ambas plataformas. No volver a sembrar el inventario existente. tools es una utilidad local con Admin SDK; no se despliega ni se ejecuta en el teléfono. La clave administrativa se guarda fuera del repositorio.

## Pruebas

```powershell
npm run check
npm --prefix tools ci
npm run test:firebase
npx expo install --check
```

Las pruebas Firestore requieren Java 21 y utilizan exclusivamente demo-stockroom-tests. Los rechazos PERMISSION_DENIED son esperados en los casos negativos.

## Documentación y mockups

- [Arquitectura](docs/ARQUITECTURA.md)
- [Prueba de integración](docs/PRUEBA_INTEGRACION.md)
- [Validación](docs/VALIDACION.md)
- [Prototipo web](docs/mockups/stockroom-web.html)
- Códigos de demostración: docs/qr

![Login](docs/mockups/01-login.png)
![Inicio](docs/mockups/02-inicio.png)
![Detalle](docs/mockups/04-detalle-equipo.png)

## Colaboración y licencia

Cada integrante mantiene rama y commits propios; la integración se realiza mediante pull request. [CC BY-NC-SA 4.0](LICENSE).
