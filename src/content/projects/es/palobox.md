---
locale: es
key: palobox
title: 'PaloBox — Streaming de Música en Servidor Propio'
description: 'Streaming de música en Go para un servidor propio: escucha compartida en tiempo real, control entre dispositivos, uso sin conexión y app Android. Proyecto propio, en uso.'
pubDate: 2026-12-20
stack: ['Go', 'SQLite', 'JavaScript', 'PWA', 'Server-Sent Events (SSE)', 'Gemini', 'Android', 'Docker', 'Cloudflare Tunnel']
repoUrl: 'https://github.com/breynerciro/palobox'
featured: true
tags: ['Go', 'Self-hosted', 'Tiempo real']
---

## Problema
Quien tiene su propia música en un servidor suele perder lo que hace cómodo a un servicio comercial: seguir en otro dispositivo, escuchar con otras personas y usarlo sin conexión.

## Solución
PaloBox convierte una carpeta de música en un servicio de streaming para varias cuentas, que se instala en el celular como app. Permite escuchar lo mismo a la vez con otras personas y controlar un dispositivo desde otro.

> Proyecto propio, en uso. El código es público.

## Arquitectura
- **Un solo binario en Go con SQLite,** que lleva la interfaz adentro.
- **Interfaz en JavaScript** sin frameworks ni paso de compilación, y app Android para celular y televisor.
- **Módulo de importación opcional,** en un contenedor aparte con su propio token.

## Decisiones técnicas
- **Sin conexión de verdad:** un service worker guarda la app y la música, y las mismas pantallas funcionan solo con lo descargado.
- **IA con medida:** Gemini clasifica una sola vez a cada artista nuevo y arma playlists por descripción, con tope diario. Sin la llave, la app sigue funcionando.
- **Contenedor restringido:** disco de solo lectura, sin privilegios del sistema y sin puertos públicos.

## Resultado
Servicio en uso, con 104 pruebas en Go, pruebas de punta a punta en navegador (escritorio y celular) y un guion de carga para 55, 110 y 220 usuarios.
