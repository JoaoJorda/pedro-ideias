const initialIdeas = [
    // 1. Nichos de Mercado Específicos
    { id: 1, title: "Imobiliárias", desc: "Agente IA que qualifica leads e já envia o link do tour virtual 360°.", status: "bank" },
    { id: 2, title: "Educação Física", desc: "Automação que cria treinos personalizados baseados no objetivo do aluno via WhatsApp.", status: "bank" },
    { id: 3, title: "Nutrição", desc: "Chatbot que calcula macros e gera lista de compras em PDF.", status: "bank" },
    { id: 4, title: "Advocacia", desc: "Agente que consulta o status de processos em sites de tribunais e avisa o cliente.", status: "bank" },
    { id: 5, title: "Contabilidade", desc: "Automação para coleta mensal de notas fiscais e documentos via WhatsApp/Google Drive.", status: "bank" },
    { id: 6, title: "Pet Shops", desc: "Lembrete automático de vacinas e banhos com link de agendamento no CRM.", status: "bank" },
    { id: 7, title: "Restaurantes", desc: "Sistema de reservas que verifica mesas disponíveis no Google Calendar em tempo real.", status: "bank" },
    { id: 8, title: "E-commerce", desc: "Recuperação de carrinhos abandonados com oferta de cupom dinâmico via Evolution API.", status: "bank" },
    { id: 9, title: "Clínicas Médicas", desc: "Agente que faz a triagem inicial e já anexa a ficha no prontuário.", status: "bank" },
    { id: 10, title: "Hotéis", desc: "Check-in automatizado que coleta foto do documento e envia as regras da casa.", status: "bank" },

    // 2. IA Avançada e Produtividade
    { id: 11, title: "Multi-Model Agent", desc: "Um agente que escolhe entre GPT-4o ou Claude 3.5 dependendo da complexidade da tarefa.", status: "bank" },
    { id: 12, title: "Pesquisa de Mercado", desc: "Agente RAG que analisa PDFs de concorrentes e gera um relatório comparativo.", status: "bank" },
    { id: 13, title: "Vibe Coding Helper", desc: "Automação que monitora erros em código e sugere correções instantâneas usando IA.", status: "bank" },
    { id: 14, title: "Transcrição de Reuniões", desc: "Envie um áudio do WhatsApp para o n8n e receba o resumo e as 'Ações Próximas' no Notion.", status: "bank" },
    { id: 15, title: "Gerador de Conteúdo", desc: "IA que lê as últimas notícias de um RSS e cria 5 posts para o LinkedIn automaticamente.", status: "bank" },
    { id: 16, title: "Análise de Sentimento", desc: "Monitor de comentários no Instagram que alerta quando surge uma reclamação crítica.", status: "bank" },
    { id: 17, title: "Tradutor em Tempo Real", desc: "Agente para WhatsApp que traduz mensagens de áudio estrangeiras para texto em português.", status: "bank" },
    { id: 18, title: "Personal Organizer AI", desc: "Automação que organiza tarefas do dia no Google Calendar com base em prioridades.", status: "bank" },
    { id: 19, title: "Agente de Mentoria", desc: "IA treinada com o conteúdo de um curso (PDF) para tirar dúvidas de alunos 24h.", status: "bank" },
    { id: 20, title: "Leilão de Leads", desc: "Sistema que distribui leads para diferentes vendedores conforme a velocidade de resposta.", status: "bank" },

    // 3. Finanças e Pagamentos
    { id: 21, title: "Cobrança Recorrente", desc: "Automação que verifica inadimplência no Asaas e suspende o acesso ao curso automaticamente.", status: "bank" },
    { id: 22, title: "Cashback Automático", desc: "Após o pagamento confirmado, a IA envia um voucher de desconto para a próxima compra.", status: "bank" },
    { id: 23, title: "Relatório de Lucro", desc: "Conecte o Asaas ao Google Sheets para calcular o ROI real descontando taxas.", status: "bank" },
    { id: 24, title: "Checkout por Voz", desc: "Cliente envia áudio 'quero comprar o curso' e a IA envia o link de pagamento Pix.", status: "bank" },
    { id: 25, title: "Gestão de Comissões", desc: "Cálculo automático de quanto cada afiliado deve receber e notificação via WhatsApp.", status: "bank" },
    { id: 26, title: "Alerta de Saldo Baixo", desc: "Notificação quando o saldo para disparos na API ou servidor está acabando.", status: "bank" },
    { id: 27, title: "Emissor de Notas", desc: "Automação que emite NF-e assim que o pagamento no Asaas cai.", status: "bank" },
    { id: 28, title: "Análise de Score", desc: "IA que analisa se o cliente tem perfil para parcelamento no boleto.", status: "bank" },
    { id: 29, title: "Conciliação Bancária", desc: "Robô que lê extratos OFX e categoriza no Sheets.", status: "bank" },
    { id: 30, title: "Agente de Negociação", desc: "IA que oferece descontos progressivos para clientes que pedem cancelamento.", status: "bank" },

    // 4. Marketing e Tráfego Pago
    { id: 31, title: "Dashboard de Anúncios", desc: "Robô que envia um print do gráfico de performance do Meta Ads toda manhã.", status: "bank" },
    { id: 32, title: "Pausa Inteligente", desc: "Automação que pausa campanhas se o CPL (Custo por Lead) ultrapassar um valor X.", status: "bank" },
    { id: 33, title: "Minerador de Criativos", desc: "Monitora a biblioteca de anúncios de concorrentes e avisa quando eles lançam algo novo.", status: "bank" },
    { id: 34, title: "Lead Magnético", desc: "Envio automático de e-book via WhatsApp assim que o lead preenche o formulário do Facebook.", status: "bank" },
    { id: 35, title: "Qualificador de Lead Ads", desc: "A IA chama o lead do formulário em 30 segundos para validar o interesse.", status: "bank" },
    { id: 36, title: "Alerta de Criativo Saturado", desc: "Notificação quando a frequência do anúncio sobe muito.", status: "bank" },
    { id: 37, title: "Relatório de Atribuição", desc: "Cruzamento de dados do CRM com o Meta Ads para ver qual anúncio realmente vendeu.", status: "bank" },
    { id: 38, title: "Gerador de Copy", desc: "IA que cria variações de anúncios baseadas no público-alvo e envia direto para o Trello.", status: "bank" },
    { id: 39, title: "Lookalike Automático", desc: "Script que atualiza públicos personalizados no Meta a partir de uma lista no Sheets.", status: "bank" },
    { id: 40, title: "Bot Anti-Spam", desc: "Exclui automaticamente comentários de bots e links de golpes em seus anúncios.", status: "bank" },

    // 5. Infraestrutura e Dev
    { id: 41, title: "Backup em Nuvem", desc: "Envia automaticamente o arquivo .n8n para o Google Drive toda semana.", status: "bank" },
    { id: 42, title: "Auto-Update Portainer", desc: "Script que verifica novas versões do n8n e atualiza o container sozinho.", status: "bank" },
    { id: 43, title: "Monitor de VPS", desc: "Envia um alerta se a CPU ou RAM do servidor passar de 90%.", status: "bank" },
    { id: 44, title: "Hospedagem de Landing Pages", desc: "Use o n8n para servir arquivos HTML simples sem precisar de WordPress.", status: "bank" },
    { id: 45, title: "Multi-Instância", desc: "Como rodar 10 contas de Evolution API no mesmo servidor sem travamentos.", status: "bank" },
    { id: 46, title: "API Gateway", desc: "Crie uma URL única no n8n que distribui requisições para várias outras APIs.", status: "bank" },
    { id: 47, title: "Web Scraper AI", desc: "IA que 'lê' um site e extrai os preços de todos os produtos para uma tabela.", status: "bank" },
    { id: 48, title: "Git Push n8n", desc: "Sincronize seus fluxos do n8n com um repositório no GitHub automaticamente.", status: "bank" },
    { id: 49, title: "Log de Erros no Slack", desc: "Toda vez que um fluxo falha, a mensagem de erro vai para um canal de suporte.", status: "bank" },
    { id: 50, title: "Auto-Escalonamento", desc: "Script que aumenta os recursos da VPS na Hostinger em períodos de lançamento.", status: "bank" },

    // 6. Foco em Experiência do Usuário
    { id: 51, title: "Bot de Onboarding", desc: "Para novos membros de comunidades.", status: "bank" },
    { id: 52, title: "Sistema de gamificação", desc: "Ganhe pontos por interagir no grupo.", status: "bank" },
    { id: 53, title: "Agente de busca", desc: "Em base de conhecimento via áudio.", status: "bank" },
    { id: 54, title: "Criador de propostas", desc: "Comerciais personalizadas em segundos.", status: "bank" },
    { id: 55, title: "Validador de endereços", desc: "Via CEP com integração de mapas.", status: "bank" },
    { id: 56, title: "Gerador de contratos", desc: "Bot que gera contratos jurídicos e envia para assinatura digital.", status: "bank" },
    { id: 57, title: "Notificação de aniversários", desc: "De clientes com mensagem personalizada.", status: "bank" },
    { id: 58, title: "Filtro de mensagens", desc: "Indesejadas em grupos de networking.", status: "bank" },
    { id: 59, title: "Automação de depoimentos", desc: "Solicita vídeo/texto após 7 dias de compra.", status: "bank" },
    { id: 60, title: "Tradutor de planilhas", desc: "Agente que traduz planilhas inteiras de um idioma para outro.", status: "bank" },
    { id: 61, title: "Bot de sorteios", desc: "Automáticos para seguidores do Instagram.", status: "bank" },
    { id: 62, title: "Sistema de indicação", desc: "Gere links únicos e rastreie vendas.", status: "bank" },
    { id: 63, title: "Resumidor de YouTube", desc: "IA que resume os vídeos do YouTube mais comentados do seu nicho.", status: "bank" },
    { id: 64, title: "Quem é você?", desc: "IA identifica se quem chama é cliente ou novo lead.", status: "bank" },
    { id: 65, title: "Agente de suporte", desc: "Sugere tutoriais do seu canal baseando-se na dúvida.", status: "bank" },
    { id: 66, title: "Envio de certificados", desc: "Automação após conclusão de aulas.", status: "bank" },
    { id: 67, title: "Criador de enquetes", desc: "Automáticas para grupos de WhatsApp.", status: "bank" },
    { id: 68, title: "Alerta de preço", desc: "Para passagens aéreas ou produtos.", status: "bank" },
    { id: 69, title: "Roteiros de viagem", desc: "Agente que cria roteiros baseados no perfil do usuário.", status: "bank" },
    { id: 70, title: "Análise de currículos", desc: "IA que analisa currículos e dá notas para candidatos.", status: "bank" },
    { id: 71, title: "Postagem cruzada", desc: "Automação LinkedIn para Instagram.", status: "bank" },
    { id: 72, title: "Monitor de Twitter", desc: "Bot que monitora termos específicos no Twitter/X.", status: "bank" },
    { id: 73, title: "Clube de Vantagens", desc: "Sistema via Typebot.", status: "bank" },
    { id: 74, title: "QR Codes de pagamento", desc: "IA que gera códigos dinâmicos para eventos presenciais.", status: "bank" },
    { id: 75, title: "Transcrição de lives", desc: "Automação de transcrição e geração de posts 'fio' para o X.", status: "bank" },

    // 7. Estratégias de Venda e Escala
    { id: 76, title: "Downsell automático", desc: "Se o lead não comprou, oferece um produto mais barato em 48h.", status: "bank" },
    { id: 77, title: "Agente de pré-venda", desc: "Qualifica o lead antes de passar para o consultor humano.", status: "bank" },
    { id: 78, title: "Bot de Lista de Espera", desc: "Para próximos lançamentos.", status: "bank" },
    { id: 79, title: "Remarketing agressivo", desc: "Automação para quem viu a página de vendas.", status: "bank" },
    { id: 80, title: "Agendamento de consultoria", desc: "Com pagamento antecipado.", status: "bank" },
    { id: 81, title: "Relatórios de produtividade", desc: "IA que gera relatórios da equipe de vendas.", status: "bank" },
    { id: 82, title: "Wiki da empresa", desc: "Bot de WhatsApp que funciona como base de conhecimento interna.", status: "bank" },
    { id: 83, title: "Aviso de expiração", desc: "Automação de aviso de expiração de acesso.", status: "bank" },
    { id: 84, title: "Respostador de YouTube", desc: "IA que responde dúvidas frequentes nos comentários.", status: "bank" },
    { id: 85, title: "Pague o que quiser", desc: "Sistema usando a API do Asaas.", status: "bank" },
    { id: 86, title: "Monitor de estoque", desc: "Agente que monitora o estoque e avisa o fornecedor sozinho.", status: "bank" },
    { id: 87, title: "Bot de Primeiros Passos", desc: "Para clientes de agência.", status: "bank" },
    { id: 88, title: "Preços dinâmicos", desc: "IA que analisa a concorrência e sugere preços.", status: "bank" },
    { id: 89, title: "Envio de brindes", desc: "Automação física via integração com logística.", status: "bank" },
    { id: 90, title: "Notícias VIP", desc: "Robô que envia as principais notícias do dia para grupos VIP.", status: "bank" },
    { id: 91, title: "Criador de PPT", desc: "IA que cria apresentações em PowerPoint a partir de um texto.", status: "bank" },
    { id: 92, title: "Pesquisas NPS", desc: "Agente que faz pesquisas automáticas.", status: "bank" },
    { id: 93, title: "Dúvida Cruel", desc: "Bot que ajuda o cliente a decidir entre dois produtos.", status: "bank" },
    { id: 94, title: "Coleta IRPF", desc: "Automação de coleta de dados para declaração de imposto de renda.", status: "bank" },
    { id: 95, title: "Fluxo de Caixa MEI", desc: "Agente que gerencia o fluxo de caixa de pequenos MEIs.", status: "bank" },
    { id: 96, title: "Legendas SEO", desc: "IA que cria legendas e hashtags otimizadas.", status: "bank" },
    { id: 97, title: "Treinamento IA", desc: "Bot de treinamento para novos funcionários.", status: "bank" },
    { id: 98, title: "Suporte Multinível", desc: "Sistema com escalonamento automático.", status: "bank" },
    { id: 99, title: "Oportunidades de Upsell", desc: "IA que identifica oportunidades analisando histórico de compras.", status: "bank" },
    { id: 100, title: "Mestre das Automações", desc: "Um fluxo que monitora todos os seus outros fluxos e avisa se algo parar.", status: "bank" }
];

let ideas = JSON.parse(localStorage.getItem('ideias_status_app')) || initialIdeas;

// DOM Elements
const searchInput = document.getElementById('searchInput');
const addIdeaBtn = document.getElementById('addIdeaBtn');
const clearAllBtn = document.getElementById('clearAll');
const modalOverlay = document.getElementById('ideaModal');
const ideaForm = document.getElementById('ideaForm');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalTitle = document.getElementById('modalTitle');
const ideaIdInput = document.getElementById('ideaId');
const ideaTitleInput = document.getElementById('ideaTitleInput');
const ideaDescInput = document.getElementById('ideaDescInput');

// Drag & Drop State
let draggedIdeaId = null;

function render() {
    const lists = {
        bank: document.getElementById('bank-list'),
        good: document.getElementById('good-list'),
        evaluate: document.getElementById('evaluate-list'),
        bad: document.getElementById('bad-list')
    };

    const searchTerm = searchInput.value.toLowerCase();

    // Clear lists
    Object.values(lists).forEach(list => list.innerHTML = '');

    ideas.forEach(idea => {
        // Filter logic
        if (idea.status === 'bank' && !idea.title.toLowerCase().includes(searchTerm) && !idea.desc.toLowerCase().includes(searchTerm)) return;

        const card = createCardElement(idea);
        lists[idea.status].appendChild(card);
    });

    updateCounters();
    localStorage.setItem('ideias_status_app', JSON.stringify(ideas));
}

function createCardElement(idea) {
    const card = document.createElement('div');
    card.className = 'card';
    card.draggable = true;
    card.dataset.id = idea.id;

    card.innerHTML = `
        <h4>${idea.title}</h4>
        <p>${idea.desc || ''}</p>
        <div class="card-actions">
            <button class="icon-btn edit" onclick="openEditModal(${idea.id})" title="Editar">
                ✏️
            </button>
            <button class="icon-btn delete" onclick="deleteIdea(${idea.id})" title="Excluir">
                🗑️
            </button>
        </div>
    `;

    // Drag Events
    card.addEventListener('dragstart', handleDragStart);
    card.addEventListener('dragend', handleDragEnd);

    return card;
}

// Drag & Drop Handlers
function handleDragStart(e) {
    draggedIdeaId = parseInt(this.dataset.id);
    this.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
}

function handleDragEnd(e) {
    this.classList.remove('dragging');
    draggedIdeaId = null;

    // Remove highlight from all columns
    document.querySelectorAll('.column').forEach(col => {
        col.style.background = '';
    });
}

// Column Drop Zones
document.querySelectorAll('.column').forEach(column => {
    column.addEventListener('dragover', e => {
        e.preventDefault(); // Allow drop
        column.style.background = '#f1f5f9'; // Highlight
    });

    column.addEventListener('dragleave', e => {
        column.style.background = '';
    });

    column.addEventListener('drop', e => {
        e.preventDefault();
        column.style.background = '';
        const newStatus = column.dataset.status;

        if (draggedIdeaId && newStatus) {
            moveIdea(draggedIdeaId, newStatus);
        }
    });
});

function moveIdea(id, newStatus) {
    const idea = ideas.find(i => i.id === id);
    if (idea && idea.status !== newStatus) {
        idea.status = newStatus;
        render();
    }
}

// CRUD Operations
function openAddModal() {
    modalTitle.innerText = "Adicionar Nova Ideia";
    ideaIdInput.value = "";
    ideaTitleInput.value = "";
    ideaDescInput.value = "";
    modalOverlay.classList.add('active');
    ideaTitleInput.focus();
}

window.openEditModal = (id) => {
    const idea = ideas.find(i => i.id === id);
    if (idea) {
        modalTitle.innerText = "Editar Ideia";
        ideaIdInput.value = idea.id;
        ideaTitleInput.value = idea.title;
        ideaDescInput.value = idea.desc;
        modalOverlay.classList.add('active');
    }
}

window.deleteIdea = (id) => {
    if (confirm("Tem certeza que deseja excluir esta ideia?")) {
        ideas = ideas.filter(i => i.id !== id);
        render();
    }
}

function saveIdea(e) {
    e.preventDefault();
    const id = ideaIdInput.value ? parseInt(ideaIdInput.value) : null;
    const title = ideaTitleInput.value;
    const desc = ideaDescInput.value;

    if (id) {
        // Edit
        const idea = ideas.find(i => i.id === id);
        if (idea) {
            idea.title = title;
            idea.desc = desc;
        }
    } else {
        // Add
        const newId = ideas.length > 0 ? Math.max(...ideas.map(i => i.id)) + 1 : 1;
        ideas.push({
            id: newId,
            title: title,
            desc: desc,
            status: 'bank' // Default to bank
        });
    }

    modalOverlay.classList.remove('active');
    render();
}

function updateCounters() {
    ['bank', 'good', 'evaluate', 'bad'].forEach(status => {
        const count = ideas.filter(i => i.status === status).length;
        document.getElementById(`count-${status}`).innerText = count;
    });
}

// Event Listeners
searchInput.addEventListener('input', render);
addIdeaBtn.addEventListener('click', openAddModal);
closeModalBtn.addEventListener('click', () => modalOverlay.classList.remove('active'));
ideaForm.addEventListener('submit', saveIdea);

clearAllBtn.addEventListener('click', () => {
    if (confirm("Deseja resetar TUDO para o estado inicial? Isso apagará suas edições.")) {
        ideas = JSON.parse(JSON.stringify(initialIdeas)); // Deep copy
        localStorage.removeItem('ideias_status_app');
        render();
    }
});

// Close modal on click outside
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
    }
});

// Initial Render
render();