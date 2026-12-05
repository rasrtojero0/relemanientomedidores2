# Relevamiento de medidores: puesta en marcha

Piezas: **index.html** (app de campo, instalable en Android), **panel.html** (quien recibe: tabla + mapa + CSV)
y **Code.gs** (la "base de datos" es una planilla de Google).

## 1. Base de datos (5 min)
1. Crear una planilla en Google Sheets > Extensiones > Apps Script.
2. Pegar el contenido de `Code.gs` y cambiar las dos claves (`CLAVE_ESCRITURA` y `CLAVE_LECTURA`).
3. Implementar > Nueva implementación > Aplicación web. Ejecutar como: *Yo*. Acceso: *Cualquier usuario*.
4. Copiar la URL que termina en `/exec`.

## 2. Configurar
Editar `config.js`: pegar la URL en `API_URL` y la clave de escritura en `KEY` (la misma de Code.gs).
La clave de lectura NO va en ningún archivo: el panel la pide al abrirse.

## 3. Publicar
Subir todos los archivos a un hosting con HTTPS (por ejemplo GitHub Pages). HTTPS es obligatorio para el GPS.
- Relevador: abre `.../index.html` en Chrome > menú > *Instalar app*.
- Quien recibe: abre `.../panel.html`.

## 4. APK real (opcional)
Con la app ya publicada, entrar a pwabuilder.com, pegar la URL, elegir Android y descargar el paquete (APK/AAB).
Funciona igual que la versión instalada desde Chrome.
