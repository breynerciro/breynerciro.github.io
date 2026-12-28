---
locale: pt
key: telar
title: 'telar — Orquestrador de Agentes de IA para Desenvolvimento'
description: 'CLI que leva um ticket de ponta a ponta com vários agentes de IA: pesquisa, design, código, testes, revisão cruzada e pull request, com aprovação humana em cada etapa. Projeto próprio.'
pubDate: 2026-12-15
stack: ['TypeScript', 'Node.js', 'Claude Code', 'Codex', 'MCP', 'Jira', 'GitHub']
featured: true
tags: ['IA aplicada', 'Agentes', 'CLI']
---

## Problema
Um agente de código que trabalha sozinho tende a aceitar o próprio trabalho: escreve a mudança, escreve o teste e se aprova. Além disso, ninguém vê com clareza quanto ele gasta nem em que etapa está.

## Solução
O telar divide um ticket entre agentes com papéis diferentes e deixa as decisões importantes com uma pessoa, que aprova primeiro o design e depois o pull request. Ele nunca faz merge nem deploy.

> Projeto próprio. O repositório é privado.

## Arquitetura
- **CLI em TypeScript sobre Node.js, sem dependências externas,** com interface de chat no terminal e um painel de execuções ao vivo.
- **Sem dependência de um fornecedor:** funciona com Claude Code, Codex e outros motores, ou com qualquer API compatível com a OpenAI. Se um fica sem cota, o próximo continua.
- **Isolamento:** cada execução trabalha em seu próprio worktree do Git, e vários repositórios avançam em paralelo.

## Decisões técnicas
- **Quem roda a verificação é o programa, não o agente:** decide o código de saída dos comandos, não o que o modelo diz.
- **Vermelho antes de verde:** os testes novos também rodam sem a mudança; se passam mesmo assim, não provam nada e voltam ao programador.
- **Revisão cruzada:** quem revisa é um motor ou modelo diferente do que escreveu o código.
- **Segurança:** o motor próprio roda os comandos em um sandbox sem acesso a chaves nem credenciais.

## Resultado
Ferramenta funcional com 55 testes automatizados e registro do consumo de tokens por modelo, execução e papel. Ao dar a cada agente só as ferramentas de que precisa, a carga base caiu de cerca de 45.000 para cerca de 12.000 tokens.
