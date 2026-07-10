/* =========================================
   PRIMETY – chat.js  (chatbot local Q&A)
   ========================================= */

(function () {
  'use strict';

  /* ================================================================
     BASE DE CONHECIMENTO – perguntas & respostas locais
     Cada entrada tem: keywords (array de termos), answer (resposta)
     A pontuação é o nº de keywords encontradas na mensagem do usuário
  ================================================================ */
  var FAQ = [

    /* ---- Saudações ---- */
    {
      keywords: ['oi', 'olá', 'ola', 'boa tarde', 'bom dia', 'boa noite', 'hey', 'hi', 'tudo bem', 'tudo bom'],
      answer: 'Olá! 😊 Fico feliz em falar com você.\n\nSou o assistente virtual da **Primety**. Posso te ajudar com informações sobre nossos serviços, tecnologias, contato e muito mais.\n\nO que você gostaria de saber?'
    },

    /* ---- Sobre a empresa ---- */
    {
      keywords: ['sobre', 'empresa', 'quem', 'primety', 'historia', 'história', 'fundada', 'anos', 'experiência', 'experiencia', 'mercado', 'colaboradores', 'colaborador', 'funcionários', 'funcionarios', 'equipe', 'time', 'tamanho'],
      answer: 'A **Primety** é uma empresa de tecnologia brasileira com mais de **20 anos de experiência** no mercado.\n\nContamos com mais de **100 colaboradores** especializados, atendendo empresas de todos os tamanhos com criatividade, agilidade e confiança.\n\nSomos especializados em desenvolvimento de soluções tecnológicas sob medida — do planejamento à entrega.\n\n📍 Sede: Av. das Nações Unidas, 12.551 – 17º andar, Brooklin Paulista – São Paulo/SP.'
    },

    /* ---- Números / estatísticas ---- */
    {
      keywords: ['clientes', 'projetos', 'números', 'numeros', 'satisfeitos', 'entregues', 'finalizados', 'estatísticas', 'estatisticas', 'resultados'],
      answer: 'Nossos números falam por si:\n\n✅ **450+** clientes satisfeitos\n✅ **680+** projetos entregues\n✅ **750+** projetos finalizados\n✅ **20+** anos de experiência\n✅ **98%** de satisfação dos clientes\n✅ **95%** dos projetos entregues dentro do prazo'
    },

    /* ---- Serviços (geral) ---- */
    {
      keywords: ['serviços', 'servicos', 'serviço', 'servico', 'fazem', 'oferecem', 'oferecer', 'solução', 'solucao', 'soluções', 'solucoes'],
      answer: 'A Primety oferece **7 serviços principais**:\n\n1. 🖥️ **Desenvolvimento Web** – sites e apps modernos\n2. 📱 **Aplicativos Mobile** – iOS e Android\n3. ☁️ **Soluções em Nuvem** – AWS, Azure e Google Cloud\n4. 🎨 **UI/UX Design** – interfaces centradas no usuário\n5. 🤖 **Inteligência Artificial** – automação e análise de dados\n6. 🔧 **Consultoria Técnica** – arquitetura e processos de TI\n7. 🖥️ **Service Desk & NOC** – suporte e monitoramento 24/7\n\nQuer saber mais sobre algum deles?'
    },

    /* ---- Desenvolvimento Web ---- */
    {
      keywords: ['web', 'site', 'website', 'portal', 'sistema', 'aplicação', 'aplicacao', 'desenvolvimento', 'cobol', 'c++', 'python', 'go', 'golang', 'ruby', 'php', 'rust', 'kotlin', 'swift', 'typescript', 'javascript', 'react', 'vue', 'angular', 'node', 'spring', 'django', 'laravel'],
      answer: '**Desenvolvimento** 🖥️\n\nCriamos soluções sob medida utilizando as tecnologias mais adequadas para cada projeto.\n\n**Linguagens:**\n• COBOL, C, C++, C#\n• Java, Kotlin, Scala\n• Python, Go (Golang), Rust\n• JavaScript, TypeScript, PHP, Ruby\n\n**Frontend:** React, Vue.js, Angular\n**Backend:** Node.js, Spring Boot, Django, Laravel, .NET, Express\n**Mobile:** Swift (iOS), Kotlin (Android), React Native, Flutter\n**Banco de dados:** PostgreSQL, MySQL, Oracle, MongoDB, Redis, SQL Server\n\nLegado ou moderno — temos expertise para qualquer stack!'
    },

    /* ---- Mobile ---- */
    {
      keywords: ['mobile', 'app', 'aplicativo', 'android', 'ios', 'iphone', 'celular', 'smartphone'],
      answer: '**Aplicativos Mobile** 📱\n\nDesenvolemos apps nativos e híbridos com experiência intuitiva.\n\n• Apps para **Android** e **iOS (Apple)**\n• React Native e Flutter (híbrido)\n• Swift e Kotlin (nativo)\n• UX otimizada para dispositivos móveis\n• Publicação na Google Play e App Store'
    },

    /* ---- Cloud / Nuvem ---- */
    {
      keywords: ['cloud', 'nuvem', 'aws', 'azure', 'google cloud', 'infraestrutura', 'servidor', 'hospedagem', 'escalável', 'escalavel'],
      answer: '**Soluções em Nuvem** ☁️\n\nInfraestrutura escalável, segura e integrada com as principais plataformas cloud.\n\n• **AWS** – Amazon Web Services\n• **Azure** – Microsoft Azure\n• **Google Cloud** – GCP\n• Migração de sistemas para a nuvem\n• DevOps, CI/CD e conteinerização (Docker/Kubernetes)\n• Monitoramento e segurança'
    },

    /* ---- UI/UX Design ---- */
    {
      keywords: ['design', 'ui', 'ux', 'interface', 'layout', 'figma', 'prototipo', 'protótipo', 'visual', 'wireframe'],
      answer: '**UI/UX Design** 🎨\n\nInterfaces elegantes centradas no usuário para maximizar conversões.\n\n• Pesquisa e mapeamento de usuários\n• Wireframes e protótipos interativos\n• Design system e guias de estilo\n• Testes de usabilidade\n• Design responsivo para web e mobile\n\nUsamos Figma como principal ferramenta de design.'
    },

    /* ---- Inteligência Artificial ---- */
    {
      keywords: ['inteligência artificial', 'inteligencia artificial', 'ia', 'ai', 'automação', 'automacao', 'machine learning', 'chatbot', 'bot', 'dados', 'análise', 'analise', 'agente', 'agentes'],
      answer: '**Inteligência Artificial** 🤖\n\nAutomação inteligente e análise de dados para decisões mais eficientes.\n\n• **Agentes de IA** para automação de processos\n• Chatbots e assistentes virtuais\n• Análise preditiva e machine learning\n• Processamento de linguagem natural (NLP)\n• Integração com dados da sua empresa\n• Disponível 24/7, sem interrupções\n\n👉 Confira nossa página de IA para mais detalhes!'
    },

    /* ---- Consultoria ---- */
    {
      keywords: ['consultoria', 'arquitetura', 'processos', 'assessoria', 'tecnologia', 'ti', 'planejamento', 'estratégia', 'estrategia'],
      answer: '**Consultoria Técnica** 🔧\n\nAssessoria especializada para empresas que querem tomar as melhores decisões técnicas.\n\n• Arquitetura de software e sistemas\n• Levantamento e mapeamento de processos de TI\n• Escolha de tecnologias e ferramentas\n• Code review e auditoria técnica\n• Treinamento de equipes'
    },

    /* ---- Tecnologias / parceiros ---- */
    {
      keywords: ['tecnologia', 'tecnologias', 'parceiros', 'linguagem', 'java', '.net', 'dotnet', 'framework', 'stack', 'cobol', 'c++', 'python', 'go', 'golang', 'rust', 'ruby', 'php', 'oracle', 'sql'],
      answer: 'Tecnologias dominadas pela Primety:\n\n💻 **Linguagens**: COBOL, C, C++, C#, Java, Kotlin, Python, Go, Rust, PHP, Ruby, JavaScript, TypeScript, Swift\n🌐 **Frontend**: React, Vue.js, Angular, Next.js\n⚙️ **Backend**: Node.js, Spring Boot, Django, Laravel, .NET, Express, FastAPI\n📱 **Mobile**: React Native, Flutter, Swift, Kotlin\n☁️ **Cloud**: AWS, Azure, Google Cloud\n🗄️ **Banco de dados**: PostgreSQL, MySQL, Oracle, SQL Server, MongoDB, Redis\n\nLegado ou moderno — temos expertise para qualquer stack!'
    },

    /* ---- Preço / orçamento ---- */
    {
      keywords: ['preço', 'preco', 'valor', 'custo', 'orçamento', 'orcamento', 'quanto', 'investimento', 'custa', 'cobram'],
      answer: 'Os valores dos nossos projetos são **personalizados** de acordo com:\n\n• Escopo e complexidade do projeto\n• Prazo de entrega\n• Tecnologias envolvidas\n• Nível de suporte necessário\n\nPara receber uma **proposta sem compromisso**, entre em contato:\n\n📲 [WhatsApp: (11) 97313-6296](https://wa.me/5511973136296?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20um%20or%C3%A7amento.)\n📧 E-mail: **contato@primety.com.br**\n\nRetornamos em até 24 horas!'
    },

    /* ---- Prazo / tempo ---- */
    {
      keywords: ['prazo', 'tempo', 'quanto tempo', 'demora', 'demorar', 'entrega', 'cronograma'],
      answer: 'O prazo varia conforme a complexidade do projeto:\n\n⚡ **Landing page / site simples**: 1 a 3 semanas\n🖥️ **Sistema web médio**: 2 a 4 meses\n📱 **App mobile**: 2 a 5 meses\n🤖 **Projeto de IA**: 1 a 3 meses\n\nTrabalhamos com metodologia ágil (Scrum/Kanban), com entregas parciais ao longo do desenvolvimento.\n\nPara um prazo preciso, solicite um orçamento personalizado!'
    },

    /* ---- Processo de trabalho ---- */
    {
      keywords: ['como funciona', 'processo', 'etapas', 'metodologia', 'como trabalham', 'como é', 'como e', 'scrum', 'ágil', 'agil'],
      answer: 'Nosso processo de trabalho em etapas:\n\n1️⃣ **Descoberta** – Entendemos seu negócio e objetivos\n2️⃣ **Planejamento** – Definimos escopo, tecnologia e prazo\n3️⃣ **Design** – Criamos protótipos e validamos com você\n4️⃣ **Desenvolvimento** – Ciclos ágeis com entregas frequentes\n5️⃣ **Testes** – QA rigoroso antes de qualquer lançamento\n6️⃣ **Deploy** – Publicação em produção com suporte\n7️⃣ **Suporte** – Acompanhamento pós-entrega'
    },

    /* ---- Localização ---- */
    {
      keywords: ['endereço', 'endereco', 'onde', 'localização', 'localizacao', 'são paulo', 'sao paulo', 'brooklin', 'escritório', 'escritorio', 'sede'],
      answer: '📍 **Endereço da Primety**:\n\nAv. das Nações Unidas, 12.551 – 17º andar\nBrooklin Paulista – São Paulo – SP\nCEP: 04578-000\n\nAtendemos clientes em todo o Brasil e também de forma remota!'
    },

    /* ---- Contato ---- */
    {
      keywords: ['contato', 'falar', 'conversar', 'whatsapp', 'email', 'e-mail', 'telefone', 'ligar', 'mensagem'],
      answer: '📞 **Entre em contato com a Primety**:\n\n💬 [WhatsApp: (11) 97313-6296](https://wa.me/5511973136296?text=Ol%C3%A1!%20Gostaria%20de%20saber%20mais%20sobre%20os%20servi%C3%A7os%20da%20Primety.)\n📧 **E-mail**: contato@primety.com.br\n🌐 **Site**: www.primety.com.br\n\nOu use o **formulário de contato** no final desta página.\n\nNosso tempo médio de resposta é de **até 24 horas**! 🚀'
    },

    /* ---- Suporte / manutenção ---- */
    {
      keywords: ['suporte', 'manutenção', 'manutencao', 'manutenção', 'bug', 'erro', 'problema', 'ajuda', 'help'],
      answer: '**Suporte e Manutenção** 🛠️\n\nOferecemos suporte continuado após a entrega dos projetos:\n\n• Correção de bugs e problemas\n• Atualizações e melhorias\n• Monitoramento de sistemas\n• Treinamento de equipes\n• Planos de manutenção mensal\n\nPara suporte imediato: [WhatsApp (11) 97313-6296](https://wa.me/5511973136296?text=Ol%C3%A1!%20Preciso%20de%20suporte.)'
    },

    /* ---- Service Desk & NOC ---- */
    {
      keywords: ['service desk', 'noc', 'suporte', 'helpdesk', 'help desk', 'chamado', 'ticket', 'incidente', 'monitoramento', 'disponibilidade', 'sla', 'itil', 'n1', 'n2', 'n3', 'plantão', 'plantao', '24/7', 'infraestrutura'],
      answer: '**Service Desk & NOC** 🖥️\n\nSuporte técnico e monitoramento de infraestrutura em tempo integral.\n\n**Service Desk:**\n• Atendimento N1, N2 e N3 com SLA garantido\n• Abertura de chamados por e-mail, telefone, chat e portal\n• Gestão de incidentes e problemas (ITIL v4)\n\n**NOC – Network Operations Center:**\n• Monitoramento 24/7/365 de servidores, redes e aplicações\n• Alertas proativos antes que a falha impacte o usuário\n• Dashboards e relatórios de disponibilidade em tempo real\n\n**Ferramentas:** Zabbix, Grafana, Datadog, Dynatrace, Prometheus, ServiceNow, Jira Service Management.\n\nIdeal para empresas que precisam de operação contínua sem interrupções!'
    },

    /* ---- Segurança ---- */
    {
      keywords: ['segurança', 'seguranca', 'lgpd', 'privacidade', 'proteção', 'protecao', 'dados', 'seguro'],
      answer: '**Segurança e Privacidade** 🔒\n\nA Primety leva a segurança a sério:\n\n• Desenvolvimento seguindo boas práticas de segurança (OWASP)\n• Conformidade com a **LGPD**\n• Criptografia de dados sensíveis\n• Autenticação segura (OAuth, JWT)\n• Backup e recuperação de dados\n• Testes de vulnerabilidade'
    },

    /* ---- Agradecimento / despedida ---- */
    {
      keywords: ['obrigado', 'obrigada', 'valeu', 'thanks', 'grato', 'grata', 'agradeço', 'agradeco', 'até logo', 'ate logo', 'tchau', 'bye', 'flw', 'ok'],
      answer: 'De nada! Foi um prazer te ajudar. 😊\n\nSe precisar de mais alguma coisa, estarei aqui!\n\nE se quiser dar início a um projeto conosco:\n📲 [WhatsApp: (11) 97313-6296](https://wa.me/5511973136296?text=Ol%C3%A1!%20Gostaria%20de%20iniciar%20um%20projeto.) | 📧 **contato@primety.com.br**'
    }
  ];

  /* ================================================================
     MOTOR DE CORRESPONDÊNCIA – pontuação por keywords
  ================================================================ */
  function normalize(str) {
    return str
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9 ]/g, ' ');
  }

  function findAnswer(input) {
    var words = normalize(input).split(/\s+/).filter(Boolean);
    var best  = { score: 0, entry: null };

    FAQ.forEach(function (entry) {
      var score = 0;
      entry.keywords.forEach(function (kw) {
        var kwNorm = normalize(kw);
        /* exact phrase match */
        if (normalize(input).includes(kwNorm)) {
          score += kwNorm.split(' ').length * 2;
        }
        /* individual word match */
        words.forEach(function (w) {
          if (kwNorm === w) score += 1;
        });
      });
      if (score > best.score) {
        best.score = score;
        best.entry = entry;
      }
    });

    if (best.score > 0) return best.entry.answer;

    return 'Não tenho uma resposta pronta para isso, mas nossa equipe pode te ajudar!\n\n📲 [WhatsApp: (11) 97313-6296](https://wa.me/5511973136296?text=Ol%C3%A1!%20Gostaria%20de%20saber%20mais%20sobre%20os%20servi%C3%A7os%20da%20Primety.)\n📧 **E-mail**: contato@primety.com.br\n\nOu use o **formulário de contato** no final da página. Respondemos em até 24h! 😊';
  }

  /* ================================================================
     SUGESTÕES RÁPIDAS (chips clicáveis)
  ================================================================ */
  var QUICK = [
    'Quais são os serviços?',
    'Preciso de um site',
    'App mobile',
    'Inteligência Artificial',
    'Solicitar orçamento',
    'Contato'
  ];

  /* ================================================================
     CONSTRUÇÃO DO DOM
  ================================================================ */
  var btn = document.createElement('button');
  btn.id = 'prmty-chat-btn';
  btn.setAttribute('aria-label', 'Abrir chat');
  btn.innerHTML =
    '<svg class="icon-chat" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>' +
    '</svg>' +
    '<svg class="icon-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">' +
      '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>' +
    '</svg>';

  var panel = document.createElement('div');
  panel.id = 'prmty-chat-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Chat Primety');
  panel.innerHTML =
    '<div class="prmty-chat-header">' +
      '<div class="prmty-chat-avatar">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
          '<circle cx="12" cy="8" r="4"/>' +
          '<path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>' +
        '</svg>' +
      '</div>' +
      '<div class="prmty-chat-info">' +
        '<div class="prmty-chat-name">Assistente Primety</div>' +
        '<div class="prmty-chat-status">Online agora</div>' +
      '</div>' +
    '</div>' +
    '<div class="prmty-chat-messages" id="prmtyMsgs"></div>' +
    '<div class="prmty-chat-input-wrap">' +
      '<textarea id="prmty-chat-input" rows="1" placeholder="Digite sua dúvida…" aria-label="Mensagem"></textarea>' +
      '<button id="prmty-chat-send" aria-label="Enviar">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
          '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>' +
        '</svg>' +
      '</button>' +
    '</div>';

  document.body.appendChild(btn);
  document.body.appendChild(panel);

  var msgsEl  = document.getElementById('prmtyMsgs');
  var inputEl = document.getElementById('prmty-chat-input');
  var sendBtn = document.getElementById('prmty-chat-send');

  /* ================================================================
     OPEN / CLOSE
  ================================================================ */
  var isOpen = false;

  function toggle() {
    isOpen = !isOpen;
    btn.classList.toggle('open', isOpen);
    panel.classList.toggle('open', isOpen);
    if (isOpen && !msgsEl.children.length) {
      addBotMsg(
        'Olá! Bem-vindo à **Primety** 👋\n\nSou o assistente virtual e posso responder suas dúvidas sobre nossos serviços de tecnologia.\n\nComo posso te ajudar hoje?',
        true
      );
    }
    if (isOpen) setTimeout(function () { inputEl.focus(); }, 80);
  }

  btn.addEventListener('click', toggle);

  panel.addEventListener('click', function (e) { e.stopPropagation(); });

  document.addEventListener('click', function (e) {
    if (isOpen && !btn.contains(e.target)) toggle();
  });

  /* ================================================================
     HELPERS
  ================================================================ */
  function scrollBottom() {
    msgsEl.scrollTop = msgsEl.scrollHeight;
  }

  function escHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function renderMarkdown(text) {
    return escHtml(text)
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g,
        '<a href="$2" target="_blank" rel="noopener noreferrer" style="color:#a78bfa;text-decoration:underline;">$1</a>');
  }

  function addUserMsg(text) {
    var div = document.createElement('div');
    div.className = 'prmty-msg user';
    div.innerHTML = '<div class="prmty-msg-bubble">' + escHtml(text) + '</div>';
    msgsEl.appendChild(div);
    scrollBottom();
  }

  function addBotMsg(text, withChips) {
    var div = document.createElement('div');
    div.className = 'prmty-msg bot';

    var html = '<div class="prmty-msg-bubble">' + renderMarkdown(text) + '</div>';

    if (withChips) {
      html += '<div class="prmty-chat-chips">';
      QUICK.forEach(function (q) {
        html += '<button class="prmty-chip" type="button">' + escHtml(q) + '</button>';
      });
      html += '</div>';
    }

    div.innerHTML = html;
    msgsEl.appendChild(div);

    div.querySelectorAll('.prmty-chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        var q = chip.textContent;
        div.querySelector('.prmty-chat-chips').remove();
        handleSend(q);
      });
    });

    scrollBottom();
  }

  function showTyping() {
    var div = document.createElement('div');
    div.className = 'prmty-msg bot prmty-typing';
    div.id = 'prmty-typing';
    div.innerHTML =
      '<div class="prmty-msg-bubble">' +
        '<span class="prmty-typing-dot"></span>' +
        '<span class="prmty-typing-dot"></span>' +
        '<span class="prmty-typing-dot"></span>' +
      '</div>';
    msgsEl.appendChild(div);
    scrollBottom();
  }

  function removeTyping() {
    var el = document.getElementById('prmty-typing');
    if (el) el.remove();
  }

  /* ================================================================
     ENVIAR MENSAGEM
  ================================================================ */
  function handleSend(text) {
    if (!text) return;
    addUserMsg(text);
    inputEl.value = '';
    inputEl.style.height = 'auto';
    sendBtn.disabled = true;
    showTyping();

    /* simula tempo de digitação */
    setTimeout(function () {
      removeTyping();
      addBotMsg(findAnswer(text));
      sendBtn.disabled = false;
      inputEl.focus();
    }, 550 + Math.random() * 350);
  }

  function send() {
    var text = inputEl.value.trim();
    if (text) handleSend(text);
  }

  sendBtn.addEventListener('click', send);

  inputEl.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  });

  inputEl.addEventListener('input', function () {
    this.style.height = 'auto';
    this.style.height = Math.min(this.scrollHeight, 100) + 'px';
  });

})();
