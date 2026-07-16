# Culture Flows

**Un globo terráqueo interactivo en 3D que visualiza la migración, el comercio y el intercambio cultural entre ciudades de todo el mundo.**

Desarrollado como proyecto de portafolio técnico bajo [Mendez AI Labs](https://github.com/sergiomendez2026/Mendez-AI-Labs), demuestra capacidades de visualización de datos en tiempo real, diseño de interacción 3D y una arquitectura frontend de nivel de producción.

![status](https://img.shields.io/badge/status-portfolio--demo-9D7CE8) ![stack](https://img.shields.io/badge/stack-Next.js%20%2B%20Three.js-4CC9E8)

## Funcionalidad

Un globo terráqueo 3D giratorio renderiza arcos animados entre ciudades, codificados por colores según el tipo de flujo: migración, comercio o intercambio cultural. Los filtros permiten aislar un tipo de flujo, establecer un umbral mínimo de intensidad o centrarse en las conexiones de una sola ciudad. Al pasar el cursor sobre una ciudad o un arco, se despliega información detallada en una interfaz estilo HUD.

## Stack tecnológico

- **Next.js 14** (App Router, TypeScript)
- **Three.js** mediante **react-three-fiber** + **drei**: para el globo, los arcos y los controles de cámara
- **Zustand**: para gestionar el estado de filtros y selecciones
- **Tailwind CSS**: para los tokens de diseño de la interfaz HUD oscura

## Modelo de datos

El conjunto de datos está estructurado deliberadamente como la salida de un proceso ETL, de modo que sustituirlo por datos reales más adelante no requiera modificar los componentes:

```ts
City  { city_id: "c001", name, country, lat, lon, population }
Flow  { flow_id: "f001", origin_city_id, dest_city_id, flow_type, weight, label }
```

El archivo `lib/data.ts` incluye actualmente un conjunto de datos de muestra realista (18 ciudades, 24 flujos). Para utilizar datos reales, reemplaza los arrays de ese archivo o configura `lib/queryFlows.ts` para realizar una llamada a una API o a Supabase con la misma estructura. ## Ejecución local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Despliegue

Esta es una aplicación Next.js optimizada para sitios estáticos; se despliega fácilmente en [Vercel](https://vercel.com) sin necesidad de configuración adicional:

```bash
npx vercel
```

## Hoja de ruta

- [ ] Sustituir los datos de ejemplo por un conjunto de datos real (Excel → ETL en Python → JSON/Supabase)
- [ ] Búsqueda de ciudades con autocompletado
- [ ] Enlaces directos (deep links) compartibles según el estado de los filtros
- [ ] Ajuste de los controles táctiles para dispositivos móviles

---

Parte del ecosistema de [Mendez AI Labs](https://github.com/sergiomendez2026/Mendez-AI-Labs).
