# App de Citas (Ionic + Angular Standalone + SQLite Web)

## ¿Qué hace la app?
La aplicación permite visualizar y gestionar citas famosas (frase + autor) en 3 pantallas:

### 1) Inicio
- Muestra una **cita aleatoria** (frase + autor).
- Botón **“Otra cita”** para cambiar la cita.
- Si está habilitado en Configuración, aparece **“Borrar”** para eliminar la cita desde el inicio.

### 2) Gestión de citas
- Formulario para **agregar** una cita (frase y autor).
- Lista de citas guardadas.
- Permite **eliminar** una cita desde la lista (🗑️).

**Validaciones**
- Frase: obligatoria, mínimo **5** caracteres.
- Autor: obligatorio, mínimo **2** caracteres.

### 3) Configuraciones
- Toggle: **“Permitir eliminar citas en el inicio”**
- Si está activo, en Inicio aparece el botón “Borrar”.

## Persistencia
- Las citas se guardan con **SQLite** (en web funciona con `jeep-sqlite`, usando almacenamiento del navegador).
- Al recargar la página, las citas se mantienen.

---

## Capturas (pegar aquí)
> Sube tus imágenes a `docs/capturas/` y reemplaza los nombres:

## Capturas

![Inicio](docs/capturas/inicio.png)
![Gestión](docs/capturas/gestion.png)
![Configuraciones](docs/capturas/config.png)


---

## Cómo ejecutar
```bash
npm install
npm i @capacitor-community/sqlite jeep-sqlite
ionic serve
