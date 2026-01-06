# Citas (Ionic + Angular Standalone) — Archivos listos (WEB + SQLite)

Este .zip NO es un proyecto Ionic completo. Es un set de archivos para **copiar/pegar** dentro de tu proyecto Ionic (blank) usando **Angular Standalone**.

## 1) Crear proyecto (si aún no lo tienes)
```bash
ionic start citas blank --type=angular
cd citas
```

## 2) Dependencias para SQLite en Web
```bash
npm i @capacitor-community/sqlite jeep-sqlite
```

## 3) Copiar archivos
Copia el contenido de este zip dentro de tu proyecto, respetando rutas:
- `src/` ...

## 4) Build + Capacitor sync (solo si vas a usar `npx cap sync`)
```bash
ionic build
npx cap sync
```

## 5) Ejecutar en navegador
```bash
ionic serve
```

## 6) Notas
- Este zip incluye `src/index.html` con `<jeep-sqlite></jeep-sqlite>`
- Este zip incluye `src/main.ts` con `defineCustomElements(window)` para jeep-sqlite
