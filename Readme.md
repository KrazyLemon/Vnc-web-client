# HMI_REMOTE

Descripción
-----------
Este repositorio contiene artefactos relacionados con una HMI remota (interfaz hombre-máquina) y servicios auxiliares. El objetivo es proporcionar una base para servir la interfaz (front-end), proxy/servidor WebSocket y la configuración de nginx para producción/desarrollo.

Contenido principal
------------------
- `react-vnc-viewer/` — aplicación frontend basada en Vite (cliente HMI / visualizador VNC).
- `websockify/` — servidor WebSocket/puente para VNC (u otros servicios) si procede.
- `nginx/` — configuración y certificados para nginx (reverse proxy, TLS). Incluye `conf.d/` y `certs/`.
- `compose.yaml` — composición de servicios para desarrollo/despliegue con Docker Compose.

Requisitos
----------
- Docker y Docker Compose (o la integración "docker compose" que usa el binario de Docker) instalados.
- Node.js (si vas a desarrollar el frontend localmente).
- npm o pnpm para instalar dependencias del frontend.

Inicio rápido (usar Docker Compose)
---------------------------------
Usando el archivo `compose.yaml` en la raíz, puedes levantar los servicios con Docker Compose.

En PowerShell:

```powershell
docker compose -f compose.yaml up -d
```

Esto intentará construir/levantar los servicios definidos (nginx, websockify, frontend si está empaquetado en un contenedor). Para ver logs:

```powershell
docker compose -f compose.yaml logs -f
```

Detener y eliminar contenedores:

```powershell
docker compose -f compose.yaml down
```

Desarrollo del frontend (local)
-------------------------------
Si deseas trabajar en la app dentro de `react-vnc-viewer` localmente con Vite:

```powershell
cd react-vnc-viewer
npm install
npm run dev
```

La aplicación normalmente estará disponible en http://localhost:5173 (o el puerto que muestre Vite).

Notas sobre TLS/Certificados
---------------------------
La carpeta `nginx/certs/` contiene `fullchain.pem` y `privkey.pem`. Asegúrate de proteger las claves privadas y no subir certificados privados a repositorios públicos. Para entornos de producción, usa certificados de Let's Encrypt u otro CA confiable.

Estructura propuesta y próximos pasos
-----------------------------------
- Añadir `README.md` (hecho).
- Añadir `LICENSE` (elige una licencia, p.ej. MIT o Apache-2.0).
- Añadir `.gitignore` y `.env.example` para variables de entorno.
- Añadir un ejemplo mínimo ejecutable o container para el frontend si quieres desplegarlo como servicio separado.

Extensiones recomendadas para VS Code
------------------------------------
- Markdown All in One — utilidades para editar Markdown.
- Markdown Preview Enhanced — vista previa avanzada de Markdown.
- markdownlint — reglas y sugerencias para Markdown.

Contribuir
---------
Si quieres contribuir, crea un issue describiendo la mejora o corrección. Para cambios grandes, abre un pull request con una breve descripción y pasos para reproducir.

Contacto
-------
Incluye tu nombre, email o canal preferido (por ejemplo, una cuenta de GitHub) aquí para que otros colaboradores sepan a quién contactar.

Licencia
--------
Incluye un archivo `LICENSE` en la raíz con la licencia elegida.

Si quieres, puedo:
- Formatear y ampliar este README con instrucciones concretas para cada servicio en el `compose.yaml` (necesitaré ver su contenido).
- Generar `LICENSE`, `.gitignore`, y una plantilla mínima para `src/` según el runtime que prefieras (Node/Python/etc.).

