---
locale: es
key: palocloud
title: 'PaloCloud — Nube Personal de Fotos y Archivos'
description: 'Nube personal en Go para fotos, videos y archivos en un servidor propio: subidas reanudables, álbumes compartidos, reconocimiento facial local y acceso con passkeys. Proyecto propio, en uso.'
pubDate: 2026-12-01
stack: ['Go', 'SQLite', 'JavaScript', 'PWA', 'Python', 'ONNX Runtime', 'OpenCV', 'WebAuthn', 'Docker', 'Cloudflare Tunnel']
featured: true
tags: ['Go', 'Self-hosted', 'Seguridad']
---

## Problema
Guardar las fotos de la familia en una nube comercial cuesta cada mes y deja en manos de un tercero algo tan sensible como los rostros.

## Solución
PaloCloud guarda fotos, videos y archivos en un servidor propio y se instala en el celular como app. Agrupa las fotos por persona sin enviarlas a internet.

> Proyecto propio, en uso. El repositorio es privado.

## Arquitectura
- **Backend en Go con SQLite** e interfaz en JavaScript sin frameworks ni paso de compilación.
- **Rostros en un contenedor aparte,** en Python con ONNX Runtime y OpenCV, sin acceso a internet.
- **Entrada por Cloudflare Tunnel:** la app no publica ningún puerto.

## Decisiones técnicas
- **Subidas por partes y reanudables,** con detección de duplicados antes de gastar datos.
- **Verificación en dos pasos:** passkeys, app autenticadora y códigos de recuperación; el secreto se guarda cifrado.
- **Papelera de 30 días** para que un error no borre nada de forma definitiva.

## Resultado
Servicio en uso, con pruebas en Go y de punta a punta contra la imagen de Docker, revisión de estado del contenedor y respaldo diario cifrado.
