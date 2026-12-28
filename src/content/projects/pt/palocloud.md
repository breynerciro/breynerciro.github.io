---
locale: pt
key: palocloud
title: 'PaloCloud — Nuvem Pessoal de Fotos e Arquivos'
description: 'Nuvem pessoal em Go para fotos, vídeos e arquivos em um servidor próprio: uploads retomáveis, álbuns compartilhados, reconhecimento facial local e acesso com passkeys. Projeto próprio, em uso.'
pubDate: 2026-12-01
stack: ['Go', 'SQLite', 'JavaScript', 'PWA', 'Python', 'ONNX Runtime', 'OpenCV', 'WebAuthn', 'Docker', 'Cloudflare Tunnel']
featured: true
tags: ['Go', 'Self-hosted', 'Segurança']
---

## Problema
Guardar as fotos da família em uma nuvem comercial custa todo mês e deixa nas mãos de terceiros algo tão sensível quanto os rostos.

## Solução
O PaloCloud guarda fotos, vídeos e arquivos em um servidor próprio e se instala no celular como app. Agrupa as fotos por pessoa sem enviá-las à internet.

> Projeto próprio, em uso. O repositório é privado.

## Arquitetura
- **Backend em Go com SQLite** e interface em JavaScript sem frameworks nem etapa de compilação.
- **Rostos em um contêiner separado,** em Python com ONNX Runtime e OpenCV, sem acesso à internet.
- **Entrada por Cloudflare Tunnel:** o app não publica nenhuma porta.

## Decisões técnicas
- **Uploads em partes e retomáveis,** com detecção de duplicados antes de gastar dados.
- **Verificação em duas etapas:** passkeys, app autenticador e códigos de recuperação; o segredo fica criptografado.
- **Lixeira de 30 dias** para que um erro não apague nada definitivamente.

## Resultado
Serviço em uso, com testes em Go e de ponta a ponta contra a imagem Docker, verificação de saúde do contêiner e backup diário criptografado.
