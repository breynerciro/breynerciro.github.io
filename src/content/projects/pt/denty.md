---
locale: pt
key: denty
title: 'Denty — Gestão de Consultórios Odontológicos'
description: 'PWA para consultórios odontológicos com uma ou mais unidades: prontuário com odontograma, agenda por unidade, termos de consentimento assinados e leitura do WhatsApp do consultório com IA, que sugere mudanças de agenda para uma pessoa aprovar. Produto próprio, em produção.'
pubDate: 2026-12-26
stack: ['Vue 3', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Deno Edge Functions', 'Cloudflare Workers', 'Gemini', 'Evolution API (WhatsApp)', 'pdf-lib']
featured: true
demoUrl: 'https://denty.bciro.workers.dev/'
tags: ['SaaS', 'Saúde', 'IA aplicada']
---

## Problema
Um consultório odontológico pequeno mantém o prontuário em papel, a agenda em um caderno e confirma consultas pelo WhatsApp, uma a uma. A informação se perde, e o prontuário tem regras legais que o papel não ajuda a cumprir.

## Solução
O Denty reúne pacientes, prontuário com odontograma, imagens, agenda, orçamentos com pagamentos e termos de consentimento assinados na tela. A IA lê o WhatsApp do consultório, resume cada conversa e sugere criar, confirmar, mover ou cancelar consultas; uma pessoa aplica ou descarta cada sugestão.

> Produto próprio, em produção. O repositório é privado.

## Arquitetura
- **Frontend:** PWA em Vue 3, TypeScript e Tailwind CSS, publicada como Cloudflare Worker.
- **Sem servidor próprio:** Supabase com PostgreSQL, Auth, Storage e Edge Functions em Deno.
- **Leitura do WhatsApp:** Edge Functions recebem as mensagens pela Evolution API e o Gemini as transforma em resumos e sugestões de agenda. O Denty não envia mensagens.

## Decisões técnicas
- **O banco de dados impõe as regras clínicas:** uma evolução assinada não pode ser editada nem apagada, os pacientes são arquivados e cada alteração fica em um log de auditoria.
- **Multitenant com Row-Level Security:** cada consultório vê apenas a sua conta, e uma conta suspensa deixa de ver dados imediatamente.
- **Acesso somente por convite,** validado no banco e não apenas na interface.
- **Termos de consentimento em PDF com hash SHA-256,** gerados no navegador com `pdf-lib`.
- **Dados pessoais fora do modelo:** nomes, documentos, telefones e e-mails são mascarados antes de chamar o Gemini.
- **A IA propõe e uma pessoa decide:** no início o assistente respondia sozinho; agora apenas lê e sugere, e nada muda na agenda sem aprovação.

## Resultado
Plataforma em produção com 62 migrações versionadas e testes em três níveis: lógica da aplicação (Vitest), funções do assistente (Deno) e regras do banco de dados (SQL no Supabase local).
