# [G2 - Contabilidade GE Alves] - Sistema web para otimização da rotina contábil e suporte a clientes.

## Informacoes gerais

* **Disciplina:** TI II
* **Ano/Semestre:** 2026/2

## Alunos integrantes da equipe

* Henrique Castro Parma
* Natanael Leandro Alves Barbosa

## Professores responsáveis

* João Paulo Carneiro Aramuni

## Resumo

O presente projeto consiste no desenvolvimento de uma aplicação web, composta por um site para contatar contadores e um sistema de gestão para contadores. O site para os contadores tem como propósito centralizar a rotina operacional do profissional, unificando tarefas, agendamentos e relatórios, enquanto o site para o público alvo oferece um portal público simplificado e acessível para os clientes.

Com foco na inclusão digital e na otimização de fluxos, a solução resolve o problema da dispersão de informações e visa mitigar as barreiras tecnológicas enfrentadas pelo público final. Dessa forma, o projeto promove ganho de eficiência para o contador e facilita o acesso a serviços contábeis essenciais por meio de uma interface intuitiva, educativa e direta.

## Problema

Foi identificado que contadores enfrentam severas dificuldades no gerenciamento de sua rotina de trabalho e na comunicação com clientes.
Atualmente, o controle de serviços, horários e dados financeiros é disperso em agendas de papel, arquivos soltos no Google Drive e múltiplas planilhas no Excel. Essa descentralização de informações causa confusão, perda de tempo, atrasos na coleta de documentos e dificuldades no acesso a dados. Adicionalmente, os clientes frequentemente possuem pouca familiaridade com tecnologia e desconhecem procedimentos básicos, como a criação e o acesso à conta GOV.br, obrigações fiscais ou documentos necessários. Essa falta de clareza e de um canal centralizado gera um excesso de dúvidas repetitivas e atrasa o fluxo de trabalho do contador.

## Solucao proposta

A solução proposta consiste em uma plataforma web para melhorar a relação entre contadores e clientes.
Primeiramente, a plataforma disponibiliza um sistema de gestão operacional e financeiro voltado para o contador, centralizando o controle de tarefas, agendamentos, relatórios e dados de clientes em um único ambiente digital automatizado, substituindo o uso de planilhas e papéis. Em segundo lugar, oferece um site institucional e portal do cliente com interface acessível, intuitiva e responsiva. Esse portal aproxima o público final do escritório por meio de informações claras, botões de contato e um espaço educativo, reduzindo dúvidas e agilizando a coleta de documentos.

## Arquitetura da solucao

A arquitetura da solução é baseada em uma aplicação web moderna dividida nos seguintes componentes:
* Frontend (Interface do Usuário): Desenvolvido com HTML5, CSS3 e JavaScript, utilizando o framework Bootstrap para garantir um design responsivo, adaptável a diferentes tamanhos de tela e com foco em acessibilidade e usabilidade.
* Banco de Dados (Backend como Serviço) : Utilização do Supabase para gerenciar o armazenamento de dados na nuvem, como cadastros, agendamentos e registros financeiros e prover autenticação de usuários de forma segura.
* Ambiente de Desenvolvimento e Prototipagem: Ferramentas de apoio como VS Code, Git e GitHub para versionamento de código, Figma e Miro para estruturação de telas e prototipagem visual, além de Json server para testes locais de dados durante o desenvolvimento inicial.
* Integrações Externas: Link de redirecionamento para o WhatsApp para facilitar o canal de atendimento e comunicação entre cliente e contador. Haverá,tambem, uma API do google maps a fim de mostrar o endereço da empresa, quando o usuário clicar no mini mapa.

## Tecnologias utilizadas

* **Linguagens:** [HTML, CSS, JavaScript, JSON]
* **Frameworks/Bibliotecas:** [Bootstrap]
* **Banco de dados:** [Supabase]
* **Ferramentas:** [Git, Github, Miro, Figma, VS Code, Json server]

## Instruções de utilização

> **IMPORTANTE: APAGUE ESSA SEÇÃO DE INSTRUÇÕES ANTES DE ENTREGAR SEU TRABALHO**

* **Capa do projeto** (Esse arquivo aqui): Informação básica sobre o projeto, alunos do grupo e professores responsáveis;
* **Arquivo CITATION.cff**: descritor do projeto, utilizado para geração do certificado ao final da disciplina.
* **Pasta código**: todos os arquivos resultantes da programação do software.
* **Pasta docs --> arquivo README.md**: Documentação completa do projeto.
