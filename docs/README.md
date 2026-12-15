# Introdução

Informações básicas do projeto.

* **Projeto:** Contabilidade-GE-ALVES
* **Repositório GitHub:** [encontre o link do repositório aqui.](https://github.com/ICEI-PUC-Minas-CC-TI/pmg-cc-2026-2-ti2-6288100-pmg-cc-2026-2-6288100-G2-Contabilidade-GE-ALVES.git)
* **Membros da equipe:**

  * [Henrique Parma ](https://github.com/hparmaa) 
  * [Natanael Barbosa ](https://github.com/NatanaelABarbosa) 

Este documento acompanha a evolução do projeto ao longo das duas fases da disciplina: primeiro a fase de **Estratégia**, guiada pelo Design Thinking, em que entendemos o problema e projetamos a solução; depois a fase de **Implementação**, guiada pelo Scrum, em que construímos a aplicação ao longo de três sprints.

✅ [Design Thinking (Miro)](https://miro.com/app/board/uXjVHvgOSfM=/?share_link_id=133157225058) — este board apresenta as etapas de Product Discovery e Product Design (Matriz CSD, Mapa de Stakeholders, Entrevistas, Personas, Ideação, Proposta de Valor etc.). Uma versão estática de exemplo também está disponível em [processo-dt.pdf](files/processo-dt.pdf).

## Sumário

1. [Contexto](#contexto)
   * [Problema](#problema) · [Objetivos](#objetivos) · [Justificativa](#justificativa) · [Público-Alvo](#público-alvo)
2. [Product Discovery](#product-discovery)
   * [Mapa de Stakeholders](#mapa-de-stakeholders) · [Matriz CSD](#matriz-csd) · [Pesquisa de Campo](#pesquisa-de-campo) · [Personas](#personas)
3. [Product Design](#product-design)
   * [Proposta de Valor](#proposta-de-valor) · [Histórias de Usuários](#histórias-de-usuários) · [Requisitos](#requisitos) · [User Story Map e Definição do MVP](#user-story-map-e-definição-do-mvp) · [Projeto de Interface](#projeto-de-interface)
4. [Metodologia](#metodologia)
   * [Ferramentas](#ferramentas) · [Gerenciamento do Projeto](#gerenciamento-do-projeto)
5. [Solução Implementada](#solução-implementada)
   * [Vídeo do Projeto](#vídeo-do-projeto) · [Funcionalidades](#funcionalidades) · [Minimundo](#minimundo) · [Estruturas de Dados](#estruturas-de-dados) · [Módulos e APIs](#módulos-e-apis)
6. [Referências](#referências)

---

# Contexto

Detalhes sobre o espaço de problema, os objetivos do projeto, sua justificativa e público-alvo.

## Problema

Foi identificado que contadores enfrentam severas dificuldades no gerenciamento de sua rotina de trabalho e na comunicação com clientes.
Atualmente, o controle de serviços, horários e dados financeiros é disperso em agendas de papel, arquivos soltos no Google Drive e múltiplas planilhas no Excel. Essa descentralização de informações causa confusão, perda de tempo, atrasos na coleta de documentos e dificuldades no acesso a dados. Adicionalmente, os clientes frequentemente possuem pouca familiaridade com tecnologia e desconhecem procedimentos básicos, como a criação e o acesso à conta GOV.br, obrigações fiscais ou documentos necessários. Essa falta de clareza e de um canal centralizado gera um excesso de dúvidas repetitivas e atrasa o fluxo de trabalho do contador.

## Objetivos

   **Objetivo Geral:**
Desenvolver uma aplicação web (site institucional e sistema de gestão) voltada para contadores, centralizando o atendimento ao cliente, a divulgação dos serviços contábeis e a gestão operacional/financeira do escritório em um único lugar.
   **Objetivos Específicos:**
Centralização e Gestão: Prover uma área administrativa/painel interno para o contador gerenciar tarefas, agendamentos, relatórios e controle de receitas/despesas de forma automatizada e integrada.
Facilitação do Atendimento ao Cliente: Oferecer uma interface pública simples, intuitiva e acessível aos clientes, disponibilizando informações claras sobre serviços, depoimentos, botão de contato direto via WhatsApp e tutoriais educativos (ex.: como criar a conta GOV).
Acessibilidade e Usabilidade: Garantir que o sistema seja responsivo e inclusivo, prevendo recursos de acessibilidade (como bom contraste de cores, suporte a leitura e ajuste de tamanho de fonte) para atender usuários com diferentes níveis de instrução técnica ou limitações visuais. 

## Justificativa

A criação desta aplicação justifica-se pela necessidade de modernizar e otimizar os processos burocráticos de contadores autônomos e pequenos escritórios, garantindo ganho de tempo, redução de erros e melhoria na tomada de decisões. A transição do uso manual de planilhas e papéis para uma plataforma centralizada reduz o desgaste operacional e evita a perda de informações cruciais.
Sob a ótica do cliente, a justificativa reside na democratização e facilitação do acesso aos serviços contábeis. Como grande parte do público de pequenas empresas e pessoas físicas apresenta dificuldades com tecnologia e processos fiscais, disponibilizar um portal simples e didático aproxima o cliente do profissional, esclarece dúvidas recorrentes e acelera o envio da documentação necessária.

## Público-Alvo

O público-alvo da aplicação divide-se em dois perfis principais:
       Contadores Autônomos e Gestores de Pequenos Escritórios:Perfil: Profissionais graduados em Ciências Contábeis que            buscam organizar sua rotina, aumentar sua carteira de clientes e modernizar a gestão do seu negócio. Possuem bom             domínio da área financeira/contábil e necessitam de ferramentas eficazes para agendar serviços, emitir relatórios e          acompanhar pagamentos sem depender de dezenas de planilhas.
Clientes (MEIs, Microempresários e Pessoas Físicas):
       Perfil: Proprietários de pequenos comércios, prestadores de serviços, autônomos ou cidadãos que buscam regularização         de CNPJ, declaração de Imposto de Renda (IRPF/PJ) ou abertura de empresas. Variam desde pessoas mais jovens e                conectadas até idosos ou microempreendedores com pouca habilidade digital e limitações de visão. Buscam atendimento          transparente, direto (via WhatsApp) e interfaces extremamente simples e legíveis.  


---

# Product Discovery

Nesta etapa, aprofundamos a compreensão do problema escolhido a partir da perspectiva de quem o vivencia. O grupo levanta evidências de campo — não suposições — e as converte em artefatos que sustentam as decisões de produto tomadas na etapa de Product Design.

## Mapa de Stakeholders

![mapa-stakeholders.png](images/mapa-stakeholders.png)

## Matriz CSD

![matriz-csd.png](images/matriz-csd.png)

## Pesquisa de Campo

# Pesquisa de Campo

## Roteiro de Entrevistas

### Perguntas Introdutórias (Contexto e Dados Demográficos)
1. Quanto tempo você trabalha na área e quais são seus principais clientes?
2. Quais serviços você mais faz no seu dia a dia?
3. Como você organiza o recebimento e o controle dos seus serviços no dia a dia?

### Perguntas sobre o Espaço do Problema
1. Quais são as dúvidas mais frequentes que seus clientes fazem antes de te contratar?
2. Quais as maiores dificuldades na hora de coletar dados para realizar um serviço?
3. Qual o canal de atendimento preferido dos clientes? (WhatsApp, E-mail, entre outros) Desses, qual você prefere?
4. Quais informações você pensa que os clientes devem saber antes de entrar em contato?
5. O que a falta de familiaridade dos clientes com tecnologia atrapalha os serviços?

### Perguntas sobre Experiências de Resolução
1. Como você costuma divulgar seu trabalho? Qual é o mais eficiente?
2. Quais informações seriam indispensáveis ter no seu site, se você tivesse um agora?
3. Você já perdeu cliente por falta de informações iniciais?
4. Como você resolve o problema do cliente chegar sem os dados ou documentos necessários para o serviço?
5. Quanto tempo isso atrasa seu trabalho?
6. Com o site pronto, o que você prefere: o cliente tira as dúvidas no site e clica direto para o WhatsApp, ou ele preenche um formulário com os dados do serviço?

---

## Entrevistados

| Nome | Perfil Resumido | Data | Local |
| :--- | :--- | :--- | :--- |
| **Eduardo Guimarães Parma** | Contador focado em atendimento a médicos, profissionais da saúde e clínicas. Busca otimização no controle financeiro e melhor clareza para seus clientes. | 30/08/2026 | Bairro Caiçara|
| **Geralda A. A. Almeida** | Contadora com foco em atendimento próximo a pequenos empresários e MEIs. Busca simplificar o atendimento e a divulgação de serviços. | 30/08/2026 | Bairro Bom Jesus, Santa Luzia |

---

## Highlights da Pesquisa

Uma síntese das descobertas mais relevantes obtidas nas entrevistas qualitativas:

* **Desorganização e dispersão de dados:** Os dados e controles dos clientes ficam espalhados em diversas planilhas (Excel), dificultando o acesso direto aos dados e a tomada de decisões estratégicas pelos contadores.
* **Exigência por Intuitividade e Usabilidade:** Os entrevistados destacaram a extrema necessidade de um site intuitivo, bonito e simples. Páginas com excesso de informação se tornam um impeditivo, especialmente para clientes com pouca familiaridade com tecnologia.
* **Redução de Dúvidas Recorrentes:** Há um volume alto de dúvidas prévias sobre tributação, valores, obrigações MEI, conta GOV e o que exatamente está incluso na prestação de serviço contábil. Ter seções visíveis como FAQ, tutoriais e tabelas explicativas ajuda a filtrar e adiantar esses atendimentos.
* **Centralização do Controle e Comunicação Directa:** Os contadores demonstraram forte interesse em centralizar agendamentos, receitas/despesas e contas a receber em uma única plataforma, mantendo o canal do WhatsApp como opção principal e ágil para o contato final do cliente.

## Personas

Com base na pesquisa de campo e no mapeamento do perfil dos utilizadores, foram identificadas cinco personas principais que representam os diferentes intervenientes do sistema:

---

### Persona 1: Camila Lopes — A Empreendedora Individual
* **Dados Demográficos:** 27 anos | Solteira | Renda: R$ 5.000 | Belo Horizonte - MG.
* **Formação e Experiência:** Graduada em Administração. Autónoma / Dono de empresa no ramo de vendas e serviços pela internet há 3 anos.
* **Biografia:** Camila abriu o seu próprio negócio de serviços e vendas online. À medida que a empresa cresce, sente dificuldade em conciliar as tarefas operacionais com a gestão financeira e a divulgação. É comunicativa, ambiciosa e ligada à tecnologia, mas enfrenta desafios ao tentar transformar o negócio num modelo organizado sem saber como gerir os seus impostos tanto de pessoa física quanto de jurídica.

#### Perfil da Persona & Proposta de Valor

* **Tarefas do Cliente :**
  * Abrir a sua própria empresa e gerir a contabilidade.
  * Fazer a declaração do Imposto de Renda Pessoa Física e obrigações da empresa.
  * Organizar a rotina financeira e conquistar novos clientes.

* **Dores:**
  * **Falta de tempo:** Dificuldade em conciliar a vida pessoal com a gestão do negócio.
  * **Pouco conhecimento:** Insegurança e falta de conhecimento técnico sobre a legislação tributária, IRPF e impostos empresariais.
  * **Muita burocracia:** Sensação de sobrecarga por ter de fazer tudo sozinha e lidar com processos burocráticos.
  * Instabilidade financeira e medo de investir dinheiro sem obter retorno.

* **Ganhos Almejados :**
  * Ter acesso a **mais informação** clara e acessível sobre a sua situação fiscal.
  * **Menos burocracia** nos processos do dia a dia.
  * **Conhecer um profissional** contábil de confiança para delegar a gestão fiscal e ter estabilidade financeira.

---

### Persona 2: Levi Izidóro — O Microempresário Tradicional
* **Dados Demográficos:** 74 anos | Casado | Renda: R$ 5.500 | Santa Luzia - MG.
* **Formação e Experiência:** Ensino Médio Incompleto. Trabalhou como caixa e motorista de autocarro; é proprietário e gestor do *Bar do Izidóro* há 40 anos.
* **Biografia:** Homem de hábitos simples e focado no atendimento presencial no seu estabelecimento comercial. Possui pouca familiaridade com tecnologias modernas e apresenta uma ligeira dificuldade visual, preferindo interfaces com textos maiores e de leitura simples. Procura regularizar a sua empresa para garantir a estabilidade da família.

#### Perfil da Persona & Proposta de Valor

* **Tarefas do Cliente :**
  * Gerir o bar: atender clientes, repor estoque e controlar o caixa.
  * Regularizar o CNPJ do estabelecimento e cumprir obrigações fiscais.

* **Dores:**
  * **Dúvidas em TI e baixa familiaridade com tecnologia:** Dificuldade em utilizar aplicações, criar/usar a conta GOV e navegar em portais complexos.
  * **Dificuldade de visão:** Interfaces com textos pequenos ou layout confuso dificultam a utilização.
  * Insegurança em relação aos impostos obrigatórios que precisa de pagar.

* **Ganhos Almejados:**
  * Interface com **textos grandes** e alta acessibilidade para leitura.
  * **Usabilidade e intuitividade** simples no sistema.
  * **Facilidade para leitores de ecrã** e apoio na regularização do CNPJ/IR.
  * Esclarecimento transparente sobre impostos obrigatórios para manter o negócio estável.

---

### Persona 3: Ricardo Oliveira — O Contador Gestor
* **Dados Demográficos:** 52 anos | Casado | Renda: R$ 15.000 | Belo Horizonte - MG.
* **Formação e Experiência:** Graduado em Ciências Contábeis. Sócio-proprietário de um escritório de contabilidade com 12 anos de atuação.
* **Biografia:** Ricardo trabalhou em bancos e grandes instituições financeiras antes de fundar o seu próprio escritório. É um profissional experiente, responsável e focado na modernização dos seus processos. Pretende fazer crescer a sua carteira de clientes mantendo um atendimento de excelência, mas sente a necessidade de automatizar tarefas burocráticas para gerir melhor o tempo.

#### Perfil da Persona & Proposta de Valor

* **Tarefas do Cliente:**
  * Cuidar da gestão do escritório e supervisionar a equipa.
  * Manter o registo e a organização das informações dos clientes.
  * Aumentar a lucratividade e modernizar os processos contábeis.

* **Dores:**
  * **Falta de tempo:** Excesso de tarefas burocráticas diárias.
  * **Tudo espalhado:** Informações e documentos de clientes dispersos em múltiplos canais.
  * Clientes que enviam documentos com atraso ou possuem pouco conhecimento tecnológico.
  * Dificuldade em delegar tarefas e acompanhar as constantes mudanças na legislação.

* **Ganhos Almejados:**
  * **Tudo centralizado:** Um sistema único para gerir a comunicação, os agendamentos e o histórico de serviços.
  * **Maior autonomia na tomada de decisões** estratégicas com base em dados organizados.
  * **Automatização de processos** para libertar tempo da equipa contábil.

---

### Persona 4: Maria Barbosa — A Contadora Autónoma
* **Dados Demográficos:** 45 anos | Solteira | Renda: R$ 4.000,00 | Santa Luzia - MG.
* **Formação e Experiência:** Graduada em Ciências Contábeis. Trabalhou como sorveteira até aos 39 anos e atua como contadora autónoma desde então.
* **Biografia:** Mulher trabalhadora que superou diversos desafios para concluir a faculdade e passar no exame do CFC. Atua de forma autónoma atendendo clientes de origens simples e rurais. Embora não tenha tanta facilidade com tecnologia, busca viver exclusivamente da contabilidade e formar o seu filho.

#### Perfil da Persona & Proposta de Valor
* **Tarefas do Cliente:**
  * Gerenciar seus serviços contábeis e atender clientes (abertura/regularização de CNPJ e Imposto de Renda).
  * Manter o estoque e informações de clientes atualizadas na contabilidade.
* **Dores:**
  * **Cansaço e falta de tempo:** Dificuldade em responder a todos os clientes e gerir o tempo para cuidar do filho.
  * **Dificuldade na divulgação:** Falta de ferramentas eficientes para divulgar o seu trabalho.
  * **Organização dos serviços:** Clientes com muitas dúvidas e dificuldades em utilizar a conta GOV.
* **Ganhos Almejados:**
  * **Praticidade dos serviços e ganho de tempo** no atendimento diário.
  * **Sistema para organização** dos serviços e **automatização de tarefas**.
  * Ferramenta facilitadora para **divulgação** do seu trabalho contábil.

---

### Persona 5: Roger Medeiros — O Gerente de Mercadinho
* **Dados Demográficos:** 40 anos | Divorciado | Renda: R$ 4.500,00 | Santa Luzia - MG.
* **Formação e Experiência:** Graduado em Administração. Atua como gerente do "Tem de Tudo Mercadinho" há 10 anos.
* **Biografia:** Roger construiu a sua carreira na rede pública e na área comercial, passando de caixa a gerente. Enfrenta o desafio recente de gerir uma microempresa (MEI) e arcar com obrigações pessoais e fiscais. Possui uma dificuldade visual leve, necessitando de telas adaptadas e textos maiores.

#### Perfil da Persona & Proposta de Valor
* **Tarefas do Cliente :**
  * Abrir o MEI e controlar o fluxo de caixa, estoque e finanças da empresa.
  * Gerenciar o mercado, atender clientes e pagar a pensão alimentícia.
* **Dores :**
  * **Lazer escasso e falta de tempo:** Gasta muito tempo resolvendo questões burocráticas.
  * **Dúvidas sobre contabilidade:** Insegurança em relação aos impostos obrigatórios e à criação do CNPJ/IR.
  * **Dificuldade visual:** Telas com letras pequenas dificultam a navegação.
* **Ganhos Almejados:**
  * **Textos grandes** e interface acessível para facilitar a leitura.
  * **Conhecer o profissional contábil contratado** e ter **menos tempo gasto com burocracia**.
  * **Mais tempo com a filha** e clareza sobre informações de impostos obrigatórios.
 
---

# Product Design

Nesse momento, vamos transformar os insights e validações obtidos em soluções tangíveis e utilizáveis. Essa fase envolve a definição de uma proposta de valor, a redação das histórias de usuário, a organização de tudo em um User Story Map e a criação de wireframes, mockups e protótipos que detalham a interface e a experiência do usuário.

## Proposta de Valor
# proposta de valor Roger Medeiros
![proposta_de_valor_roger_medeiros](images/proposta_de_valor_roger_medeiros.png)
# proposta de valor Ricardo Barbosa
![proposta_de_valor_ricardo_barbosa](images/proposta_de_valor_ricardo_barbosa.png)
# proposta de valor Maria Barbosa
![proposta_de_valor_maria_barbosa](images/proposta_de_valor_maria_barbosa.png)
# proposta de valor Levi Isidóro
![proposta_de_valor_levi_isidorio](images/proposta_de_valor_levi_isidorio.png)
# proposta de valor Camila Mendes
![proposta_de_valor_camila_mendes](images/proposta_de_valor_camila_mendes.png)

--- 
## Histórias de Usuários

Com base na análise das personas e nas suas principais dores e necessidades, foram identificadas as seguintes histórias de usuários para a aplicação:

### Contexto 1: Atendimento, Agendamento e Comunicação
| EU COMO... `PERSONA` | QUERO/PRECISO ... `FUNCIONALIDADE` | PARA ... `MOTIVO/VALOR` |
| :--- | :--- | :--- |
| **Camila Lopes** (Empreendedora) | Agendar reuniões de consultoria contábil de forma online e rápida | Esclarecer dúvidas sobre impostos (IRPF/PJ) sem perder tempo no meu dia a dia. |
| **Levi Izidóro** (Microempresário) | Solicitar atendimento com direcionamento direto para o WhatsApp | Entrar em contato de forma simples, sem precisar navegar por formulários complexos. |
| **Roger Medeiros** (Gerente) | Visualizar os dados do contador responsável antes de contratar o serviço | Ter confiança no profissional que cuidará da contabilidade do meu negócio. |

### Contexto 2: Informação, Orientação e Acessibilidade
| EU COMO... `PERSONA` | QUERO/PRECISO ... `FUNCIONALIDADE` | PARA ... `MOTIVO/VALOR` |
| :--- | :--- | :--- |
| **Camila Lopes** (Empreendedora) | Acessar uma seção de Perguntas Frequentes (FAQ) sobre tributação | Entender quanto vou pagar de imposto antes de tomar decisões financeiras. |
| **Levi Izidóro** (Microempresário) | Visualizar a interface com textos grandes, alto contraste e botões visíveis | Conseguir ler e utilizar o sistema com facilidade, mesmo com dificuldade de visão. |
| **Roger Medeiros** (Gerente) | Acessar tutoriais passo a passo sobre a conta GOV e obrigações do MEI | Saber exatamente quais documentos providenciar sem atrasar a regularização da empresa. |

### Contexto 3: Gestão Interna e Organização Contábil (Administrador)
| EU COMO... `PERSONA` | QUERO/PRECISO ... `FUNCIONALIDADE` | PARA ... `MOTIVO/VALOR` |
| :--- | :--- | :--- |
| **Ricardo Oliveira** (Contador Gestor) | Acessar um painel administrativo centralizado com login e senha | Acompanhar agendamentos e solicitações dos clientes em um só local. |
| **Ricardo Oliveira** (Contador Gestor) | Cadastrar e organizar receitas, despesas e lançamentos no módulo financeiro | Eliminar a dependência de várias planilhas espalhadas e automatizar o controle de caixa. |
| **Maria Barbosa** (Contadora Autónoma) | Gerenciar e atualizar o catálogo de serviços prestados pelo escritório | Divulgar minhas especialidades e atrair mais clientes de forma prática. |
| **Maria Barbosa** (Contadora Autónoma) | Visualizar o histórico de atendimentos e serviços solicitados pelos clientes | Ganhar tempo na rotina diária e organizar melhor os atendimentos para dar atenção à minha família. |

---

## Requisitos

As tabelas a seguir apresentam os requisitos funcionais e não funcionais que detalham o escopo do projeto, organizados conforme a matriz de priorização do produto.

### Requisitos Funcionais

| ID | Descrição do Requisito | Prioridade |
| :--- | :--- | :--- |
| **RF-01** | Permitir o cadastro, exibição e detalhamento dos serviços contábeis oferecidos pelo escritório. | ALTA (Obrigatório) |
| **RF-06** | Disponibilizar formulário de agendamento de reuniões/consultas contábeis com integração para direcionamento via WhatsApp. | ALTA (Obrigatório) |
| **RF-11** | Permitir que o administrador (contador) realize login para acessar o painel de controle interno. | ALTA (Obrigatório) |
| **RF-14** | Módulo de gestão financeira para o contador registrar receitas, despesas e fluxo de caixa básico. | ALTA (Obrigatório) |
| **RF-04** | Apresentar seção de Perguntas Frequentes (FAQ) organizadas por temas (ex: tributação, IRPF, taxas). | MÉDIA (Importante) |
| **RF-05** | Disponibilizar tutoriais e orientações passo a passo para clientes (ex: criação de conta GOV, emissão de guias MEI). | MÉDIA (Importante) |
| **RF-12** | Permitir a alteração de perfil e dados de contato do escritório de contabilidade pelo administrador. | MÉDIA (Importante) |
| **RF-13** | Exibir área institucional com história do escritório, equipe e depoimentos de clientes. | MÉDIA (Importante) |
| **RF-15** | Permitir a filtragem e busca de serviços/tutoriais por palavras-chave ou categoria. | MÉDIA (Importante) |
| **RF-02** | Permitir o envio de documentos iniciais em anexo pelo cliente no momento da solicitação do serviço. | BAIXA (Desejável) |
| **RF-07** | Exibir indicador visual de horários disponíveis em tempo real na agenda de consultas. | BAIXA (Desejável) |
| **RF-16** | Permitir a emissão de relatórios simples em PDF/Excel do fluxo de caixa cadastrado. | BAIXA (Desejável) |
| **RF-17** | Módulo de avaliação do atendimento e feedback dos clientes pós-serviço. | BAIXA (Desejável) |
| **RF-03** | Sistema de mensagens internas entre cliente e contador (chat próprio do sistema). | MUITO BAIXA (Opcional) |
| **RF-18** | Envio de notificações automáticas por e-mail/SMS com lembretes de reuniões agendadas. | MUITO BAIXA (Opcional) |
| **RF-19** | Módulo avançado de integração automática com APIs de órgãos governamentais para consulta fiscal. | MUITO BAIXA (Opcional) |

---

### Requisitos Não Funcionais

| ID | Descrição do Requisito | Prioridade |
| :--- | :--- | :--- |
| **RNF-01** | O sistema deve ser responsivo, adaptando seu layout adequadamente para dispositivos móveis, tablets e desktops. | ALTA |
| **RNF-02** | O sistema deve apresentar alta acessibilidade visual (textos grandes, bom contraste e suporte a leitores de tela) para atender a usuários com dificuldades visuais. | ALTA |
| **RNF-03** | A interface do usuário deve ser extremamente simples e intuitiva, voltada para clientes com pouca familiaridade com tecnologia. | ALTA |
| **RNF-04** | O tempo de resposta para requisições e carregamento das páginas não deve ultrapassar 3 segundos. | MÉDIA |
| **RNF-05** | O armazenamento local dos dados deve ser realizado via arquivo JSON estruturado e consumido via API RESTful (JSON Server). | ALTA |
| **RNF-06** | O sistema deve garartir a privacidade e a segurança das informações cadastradas de acordo com as diretrizes da LGPD. | MÉDIA |

## User Story Map e Definição do MVP

O User Story Map organiza as histórias de usuário ao longo da jornada de utilização do sistema e estabelece a divisão do backlog do produto por ordem de prioridade. A partir deste mapeamento, definiu-se o Produto Mínimo Viável (MVP) e o planeamento de entregas entre as Sprints do projeto.

### Estrutura do User Story Map

#### Jornada 1: Descoberta e Apresentação do Escritório
* **Atividades:** Navegar pela página inicial, conhecer os serviços contábeis e identificar o perfil de atendimento.
* **Sprint 1 (MVP - Concluído):**
  * Criar carrossel da home page para destaque institucional.
  * Criar cards de tipos de clientes na home page .
  * Criar seção de seleção e apresentação dos serviços contábeis.
* **Sprint 2:**
  * Implementar seção institucional sobre a história e a equipe do escritório.
  * Adicionar seção de depoimentos e feedback de clientes.

#### Jornada 2: Orientação e Esclarecimento de Dúvidas
* **Atividades:** Consultar informações fiscais, perguntas frequentes e tutoriais.
* **Sprint 2:**
  * Implementar seção de Perguntas Frequentes  sobre tributação e taxas.
  * Adicionar módulo de tutoriais passo a passo (.
  * Adicionar filtro e barra de busca por palavras-chave para serviços e tutoriais.

#### Jornada 3: Agendamento e Contato com o Contador
* **Atividades:** Solicitar atendimento, agendar conversas e tirar dúvidas diretas.
* **Sprint 1 (MVP - Concluído):**
  * Criar Página de Contato com formulário e integração para direcionamento ao WhatsApp.
* **Sprint 2:**
  * Implementar exibição de horários disponíveis para consultas/reuniões.
  * Permitir o envio e anexo de documentos na solicitação do serviço.
  * Implementar sistema de mensagens internas e lembretes automáticos.

#### Jornada 4: Gestão Interna Contábil (Administrador / Contador)
* **Atividades:** Realizar login, gerenciar receitas/despesas e acompanhar agendamentos.
* **Sprint 2 (MVP Interno):**
  * Desenvolver tela de login e autenticação para os contadores administradores.
  * Criar painel administrativo para listagem dos agendamentos recebidos.
  * Módulo de gestão financeira interna (registro de receitas, despesas e fluxo de caixa).
  * Emissão de relatórios simples de movimentação financeira.

---

### Mapeamento das Sprints e Status do MVP

#### 🟢 Sprint 1 — MVP Inicial (Concluída)
Foco na presença digital básica, apresentação das áreas de especialidade e canal direto de atendimento:
- [x] Criação do carrossel para a home page
- [x] Criação dos cards de tipos de clientes para a home page
- [x] Sessão de escolher serviço
- [x] Página de Contato com integração para atendimento via WhatsApp

#### 🟡 Sprint 2 — MVP Completo e Painel do Contador
Foco na expansão do conteúdo educativo, esclarecimento de dúvidas e área restrita do contador:
- [ ] Login e autenticação do administrador
- [ ] Painel de controle para acompanhamento de agendamentos
- [ ] Seção de FAQ (Perguntas Frequentes) e Tutoriais (ex: Conta GOV)
- [ ] Seção "Sobre Nós" e alteração do perfil do escritório
- [ ] Módulo de gestão financeira (registro de receitas, despesas e fluxo de caixa)
- [ ] Sistema de busca e filtragem por categorias
- [ ] Envio de relatórios em PDF/Excel do fluxo de caixa
- [ ] Anexo de documentos e formulários complementares

## Projeto de Interface

Artefatos relacionados com a interface e a interacão do usuário na proposta de solução.

### Wireframes
## Para Pc
# Index
![Index_pc ](images/index_pc_pt1.png)
![Index_pc ](images/index_pc_pt2.png)
# Serviços
![servicos_pc ](images/servicos_pc.png)
# Sobre mim
![sobre_mim_pc ](images/sobre_mim_pc.png)
# Contatos
![contatos_pc ](images/contatos_pc.png)
# FAQ
![faq_pc ](images/faq_pc.png)

## Para mobile

# Index
![Index_mobile](images/index_mobile_pt1.png)
![Index_mobile](images/index_mobile_pt2.png)
![Index_mobile](images/index_mobile_pt3.png)
![Index_mobile](images/index_mobile_pt4.png)
![Index_mobile](images/index_mobile_pt5.png)
# Serviços
![servicos_mobile](images/servicos_mobile_pt1.png)
![servicos_mobile](images/servicos_mobile_pt2.png)
# Sobre mim
![sobre_mim_mobile](images/sobre_mim_mobile_pt1.png)
![sobre_mim_mobile](images/sobre_mim_mobile_pt2.png)
# Contatos
![contatos_mobile](images/contato_mobile_pt1.png)
![contatos_mobile](images/contato_mobile_pt2.png)
# FAQ
![faq_mobile](images/faq_mobile_pt1.png)
![faq_mobile](images/faq_mobile_pt2.png)

---

# Metodologia

Detalhes sobre a organização do grupo e o ferramental empregado.

## Ferramentas

Relação de ferramentas empregadas pelo grupo durante o projeto.

| Ambiente                    | Plataforma | Link de acesso                                     |
| --------------------------- | ---------- | -------------------------------------------------- |
| Processo de Design Thinking | Miro       | [encontre o link do miro aqui.](https://miro.com/app/board/uXjVHvgOSfM=/) |
| Repositório de código     | GitHub     | [encontre o link do repositório aqui.](https://github.com/ICEI-PUC-Minas-CC-TI/pmg-cc-2026-2-ti2-6288100-pmg-cc-2026-2-6288100-G2-Contabilidade-GE-ALVES.git)|
| Hospedagem do site          | Render     | https://site.render.com/XXXXXXX ⚠️ EXEMPLO ⚠️ |


## Gerenciamento do Projeto

Divisão de papéis no grupo e apresentação da estrutura da ferramenta de controle de tarefas (Kanban), utilizada para acompanhar o backlog do produto e o andamento das três sprints.

![Exemplo de Kanban](images/exemplo-kanban.png)

<details>
<summary>⚠️ Como preencher esta seção (apague antes de entregar)</summary>

Nesta parte do documento, você deve apresentar o processo de trabalho baseado nas metodologias ágeis, a divisão de papéis e tarefas, as ferramentas empregadas e como foi realizada a gestão de configuração do projeto via GitHub.

Coloque detalhes sobre o processo de Design Thinking e a implementação do Framework Scrum seguido pelo grupo. O grupo poderá fazer uso de ferramentas on-line para acompanhar o andamento do projeto, a execução das tarefas e o status de desenvolvimento da solução.

**Orientações**:

- [Sobre Projects - GitHub Docs](https://docs.github.com/pt/issues/planning-and-tracking-with-projects/learning-about-projects/about-projects)
- [Gestão de projetos com GitHub | balta.io](https://balta.io/blog/gestao-de-projetos-com-github)
- [(460) GitHub Projects - YouTube](https://www.youtube.com/playlist?list=PLiO7XHcmTsldZR93nkTFmmWbCEVF_8F5H)
- [11 Passos Essenciais para Implantar Scrum no seu Projeto](https://mindmaster.com.br/scrum-11-passos/)
- [Scrum em 9 minutos](https://www.youtube.com/watch?v=XfvQWnRgxG0)

</details>

---

# Solução Implementada

Esta seção apresenta todos os detalhes da solução criada no projeto.

## Vídeo do Projeto

O vídeo a seguir traz uma apresentação do problema que a equipe está tratando e a proposta de solução. ⚠️ EXEMPLO ⚠️

[![Vídeo do projeto](images/video.png)](https://www.youtube.com/embed/70gGoFyGeqQ)

<details>
<summary>⚠️ Como preencher esta seção (apague antes de entregar)</summary>

O vídeo de apresentação é voltado para que o público externo possa conhecer a solução. O formato é livre, sendo importante que seja apresentado o problema e a solução numa linguagem descomplicada e direta. Inclua um link para o vídeo do projeto.

</details>

## Funcionalidades

Esta seção apresenta as funcionalidades da solução.

### Funcionalidade 1 - Cadastro de Contatos ⚠️ EXEMPLO ⚠️

Permite a inclusão, leitura, alteração e exclusão de contatos para o sistema

* **Estrutura de dados:** Contatos
* **Instruções de acesso:**
  * Abra o site e efetue o login
  * Acesse o menu principal e escolha a opção Cadastros
  * Em seguida, escolha a opção Contatos
* **Tela da funcionalidade**:

![Tela de Funcionalidade](images/exemplo-funcionalidade.png)

<details>
<summary>⚠️ Como preencher esta seção (apague antes de entregar)</summary>

Apresente cada uma das funcionalidades que a aplicação fornece tanto para os usuários quanto aos administradores da solução.

Inclua, para cada funcionalidade, itens como: (1) título e descrição da funcionalidade; (2) estrutura de dados associada; (3) instruções de acesso e uso.

</details>

## Minimundo

**✳️✳️✳️ DESCREVA AQUI O MINIMUNDO DO SEU NEGÓCIO ✳️✳️✳️**

<details>
<summary>⚠️ Como preencher esta seção (apague antes de entregar)</summary>

O minimundo é uma descrição textual do negócio por trás da sua aplicação: quais são as principais entidades envolvidas (por exemplo, usuários, produtos, pedidos), como elas se relacionam entre si e quais regras de negócio existem. É a partir dessa descrição que o grupo desenha o modelo de dados apresentado na seção seguinte.

</details>

## Estruturas de Dados

Descrição das estruturas de dados utilizadas na solução, com exemplos no formato JSON. No projeto, os dados ficam armazenados no arquivo `codigo/db/db.json` e são servidos automaticamente pelo **JSON Server**: cada chave de nível superior desse arquivo vira uma coleção com sua própria API RESTful (`GET`, `POST`, `PUT`, `DELETE`), sem que seja necessário programar um banco de dados à parte.

### Estrutura de Dados - Contatos ⚠️ EXEMPLO ⚠️

Contatos da aplicação

```json
{
  "id": 1,
  "nome": "Leanne Graham",
  "cidade": "Belo Horizonte",
  "categoria": "amigos",
  "email": "Sincere@april.biz",
  "telefone": "1-770-736-8031",
  "website": "hildegard.org"
}
```

### Estrutura de Dados - Usuários ⚠️ EXEMPLO ⚠️

Registro dos usuários do sistema, utilizado para login e para o perfil do sistema

```json
{
  "id": 1,
  "login": "admin",
  "senha": "123",
  "nome": "Administrador do Sistema",
  "email": "admin@abc.com"
}
```

<details>
<summary>⚠️ Como preencher esta seção (apague antes de entregar)</summary>

Apresente as estruturas de dados utilizadas na solução, tanto para os dados que fazem parte da essência da aplicação quanto outras estruturas criadas para algum tipo de configuração. Nomeie a estrutura, coloque uma descrição sucinta e apresente um exemplo em formato JSON correspondente a uma das coleções do `db.json`.

**Orientações:**

- [JSON Introduction](https://www.w3schools.com/js/js_json_intro.asp)
- [Trabalhando com JSON - Aprendendo desenvolvimento web | MDN](https://developer.mozilla.org/pt-BR/docs/Learn/JavaScript/Objects/JSON)

</details>

## Módulos e APIs

Esta seção apresenta os módulos e APIs utilizados na solução.

**Images**:

* Unsplash - [https://unsplash.com/](https://unsplash.com/) ⚠️ EXEMPLO ⚠️

**Fonts:**

* Icons Font Face - [https://fontawesome.com/](https://fontawesome.com/) ⚠️ EXEMPLO ⚠️

**Scripts:**

* jQuery - [http://www.jquery.com/](http://www.jquery.com/) ⚠️ EXEMPLO ⚠️
* Bootstrap 4 - [http://getbootstrap.com/](http://getbootstrap.com/) ⚠️ EXEMPLO ⚠️

<details>
<summary>⚠️ Como preencher esta seção (apague antes de entregar)</summary>

Apresente os módulos e APIs utilizados no desenvolvimento da solução. Inclua itens como: (1) frameworks, bibliotecas, módulos, etc. utilizados no desenvolvimento da solução; (2) APIs utilizadas para acesso a dados, serviços, etc.

</details>

---

# Referências

As referências utilizadas no trabalho foram:

* SOBRENOME, Nome do autor. Título da obra. 8. ed. Cidade: Editora, 2000. 287 p ⚠️ EXEMPLO ⚠️

<details>
<summary>⚠️ Como preencher esta seção (apague antes de entregar)</summary>

Inclua todas as referências (livros, artigos, sites, etc.) utilizados no desenvolvimento do trabalho.

**Orientações**:

- [Formato ABNT](https://www.normastecnicas.com/abnt/trabalhos-academicos/referencias/)
- [Referências Bibliográficas da ABNT](https://comunidade.rockcontent.com/referencia-bibliografica-abnt/)

</details>
