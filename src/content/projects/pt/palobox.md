---
locale: pt
key: palobox
title: 'PaloBox — Streaming de Música em Servidor Próprio'
description: 'Streaming de música em Go para um servidor próprio: escuta compartilhada em tempo real, controle entre dispositivos, uso offline e app Android. Projeto próprio, em uso.'
pubDate: 2026-12-20
stack: ['Go', 'SQLite', 'JavaScript', 'PWA', 'Server-Sent Events (SSE)', 'Gemini', 'Android', 'Docker', 'Cloudflare Tunnel']
repoUrl: 'https://github.com/breynerciro/palobox'
featured: true
tags: ['Go', 'Self-hosted', 'Tempo real']
---

## Problema
Quem guarda a própria música em um servidor costuma perder o que torna um serviço comercial cômodo: continuar em outro dispositivo, ouvir com outras pessoas e usar sem conexão.

## Solução
O PaloBox transforma uma pasta de música em um serviço de streaming para várias contas, que se instala no celular como app. Permite ouvir a mesma coisa ao mesmo tempo com outras pessoas e controlar um dispositivo a partir de outro.

> Projeto próprio, em uso. O código é público.

## Arquitetura
- **Um único binário em Go com SQLite,** com a interface embutida.
- **Interface em JavaScript** sem frameworks nem etapa de compilação, e app Android para celular e TV.
- **Módulo de importação opcional,** em um contêiner separado com seu próprio token.

## Decisões técnicas
- **Offline de verdade:** um service worker guarda o app e a música, e as mesmas telas funcionam só com o que foi baixado.
- **IA com medida:** o Gemini classifica cada artista novo uma única vez e monta playlists por descrição, com limite diário. Sem a chave, o app continua funcionando.
- **Contêiner restrito:** disco somente leitura, sem privilégios do sistema e sem portas públicas.

## Resultado
Serviço em uso, com 104 testes em Go, testes de ponta a ponta no navegador (desktop e celular) e um roteiro de carga para 55, 110 e 220 usuários.
