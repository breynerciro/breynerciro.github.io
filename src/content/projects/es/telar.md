---
locale: es
key: telar
title: 'telar — Orquestador de Agentes de IA para Desarrollo'
description: 'CLI que lleva un ticket de punta a punta con varios agentes de IA: investigación, diseño, código, pruebas, revisión cruzada y pull request, con aprobación humana en cada compuerta. Proyecto propio.'
pubDate: 2026-12-15
stack: ['TypeScript', 'Node.js', 'Claude Code', 'Codex', 'MCP', 'Jira', 'GitHub']
featured: true
tags: ['IA aplicada', 'Agentes', 'CLI']
---

## Problema
Un agente de código que trabaja solo tiende a dar por bueno su propio trabajo: escribe el cambio, escribe la prueba y se aprueba a sí mismo. Además, nadie ve con claridad cuánto gasta ni en qué va.

## Solución
telar reparte un ticket entre agentes con roles distintos y deja las decisiones importantes en manos de una persona, que aprueba primero el diseño y después el pull request. Nunca fusiona ni despliega.

> Proyecto propio. El repositorio es privado.

## Arquitectura
- **CLI en TypeScript sobre Node.js, sin dependencias externas,** con interfaz de chat en la terminal y un panel de corridas en vivo.
- **Sin amarre a un proveedor:** funciona con Claude Code, Codex y otros motores, o con cualquier API compatible con OpenAI. Si uno se queda sin cuota, sigue el siguiente.
- **Aislamiento:** cada corrida trabaja en su propio worktree de Git, y varios repositorios avanzan en paralelo.

## Decisiones técnicas
- **La verificación la corre el programa, no el agente:** decide el código de salida de los comandos, no lo que el modelo diga.
- **Rojo antes de verde:** las pruebas nuevas se corren también sin el cambio; si pasan igual, no demuestran nada y vuelven al programador.
- **Revisión cruzada:** revisa un motor o modelo distinto al que escribió el código.
- **Seguridad:** el motor propio corre los comandos en un sandbox sin acceso a llaves ni credenciales.

## Resultado
Herramienta funcional con 55 pruebas automatizadas y registro del consumo de tokens por modelo, corrida y rol. Al darle a cada agente solo las herramientas que necesita, su carga base bajó de unos 45.000 a unos 12.000 tokens.
