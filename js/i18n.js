// Dictionary [English, Portuguese]. The HTML is written in Portuguese (primary language).
const PAIRS = [
["Projects","Projetos"],
["Services","Serviços"],
["About","Sobre"],
["Get in touch","Fale conosco"],
["We create with purpose.","Criamos com propósito."],
["intentional.","intencional."],
["We specialize in creating digital experiences that bring together UX/UI, product strategy, and development, delivering solutions that are clear, refined, and high-performing.","Somos especialistas em criar experiências digitais que unem UX/UI, estratégia de produto e desenvolvimento, entregando soluções claras, refinadas e de alta performance."],
["We've worked with some great clients","Já trabalhamos com ótimos clientes"],
["Who we are","Quem somos"],
["We create with intention and solve with clarity.","Criamos com intenção e resolvemos com clareza."],
["Vulpi Studio is an independent digital studio focused on turning complex challenges into clear, useful, and memorable experiences. We combine strategy, product thinking, design, and technology to create solutions that are not only visually refined, but meaningful, functional, and built with purpose.","O Vulpi Studio é um estúdio digital independente focado em transformar desafios complexos em experiências claras, úteis e memoráveis. Combinamos estratégia, pensamento de produto, design e tecnologia para criar soluções que não são apenas visualmente refinadas, mas significativas, funcionais e feitas com propósito."],
["Craft in every detail","Cuidado em cada detalhe"],
["We care about every detail behind the experience — from structure and typography to interaction, motion, and performance.","Cuidamos de cada detalhe por trás da experiência — da estrutura e tipografia à interação, movimento e performance."],
["Problems worth solving","Problemas que valem a pena resolver"],
["We explore the context, question assumptions, and transform real business and user needs into practical digital solutions.","Exploramos o contexto, questionamos premissas e transformamos necessidades reais de negócio e de usuários em soluções digitais práticas."],
["Vulpi's work positively surprised us from the very beginning. Our website no longer reflected our company's moment, strategy, or positioning. Vulpi not only understood that need, but also grasped our DNA, our process, and the essence of our business, translating it all very effectively into a digital presence that is far more aligned, professional, and strategic. To us, that is real value. I recommend them with great confidence and appreciation. Congratulations to Vulpi on the excellent work.","O trabalho realizado pela Vulpi nos surpreendeu positivamente desde o início. Nosso site já não refletia mais o momento, a estratégia e o posicionamento da nossa empresa. A Vulpi não apenas compreendeu essa necessidade, como também conseguiu entender nosso DNA, nosso processo e a essência do nosso negócio, traduzindo tudo isso de forma extremamente eficaz em uma presença digital muito mais alinhada, profissional e estratégica. Isso, para nós, é valor real. Recomendo com muita segurança e reconhecimento. Parabéns à Vulpi pelo excelente trabalho."],
["Ceo - MS Solutions","CEO - MS Solutions"],
["Built with intention","Feito com intenção"],
["We're only small studio. Big thinking. Digital experiences made to move brands forward. getting started on our journey","Somos só um pequeno estúdio. Pensamento grande. Experiências digitais feitas para impulsionar marcas. Estamos no começo da nossa jornada"],
["We bring strategy, design, and technology together to create distinctive digital experiences. No shortcuts, no generic formulas, just thoughtful solutions shaped around real business goals.","Unimos estratégia, design e tecnologia para criar experiências digitais marcantes. Sem atalhos, sem fórmulas genéricas, apenas soluções pensadas sob medida para objetivos reais de negócio."],
["Digital perspective","Perspectiva digital"],
["We look beyond the interface, connecting brand, experience, content, and technology.","Olhamos além da interface, conectando marca, experiência, conteúdo e tecnologia."],
["Tailored solutions","Soluções sob medida"],
["Every project is thoughtfully designed around the business, its audience, and its objectives.","Cada projeto é pensado em torno do negócio, do seu público e dos seus objetivos."],
["Core capabilities","Capacidades essenciais"],
["Strategy, branding, product design, and development working as one connected process.","Estratégia, branding, design de produto e desenvolvimento trabalhando como um único processo conectado."],
["Direct collaboration","Colaboração direta"],
["You work closely with the people creating your project, from the first ideas to launch.","Você trabalha de perto com quem cria o seu projeto, das primeiras ideias ao lançamento."],
["What we do","O que fazemos"],
["From early ideas to digital experiences built to perform.","Das primeiras ideias a experiências digitais feitas para performar."],
["We combine strategy, design, and technology to solve complex problems and create products that feel clear, distinctive, and easy to use. Every project is shaped around the business, its users, and what needs to happen next.","Combinamos estratégia, design e tecnologia para resolver problemas complexos e criar produtos claros, distintos e fáceis de usar. Cada projeto é moldado em torno do negócio, dos seus usuários e do que precisa acontecer em seguida."],
["Product strategy & Discovery","Estratégia de produto & Discovery"],
["We turn assumptions into clear product directions through research, analysis, workshops, and strategic prioritization.","Transformamos suposições em direções claras de produto por meio de pesquisa, análise, workshops e priorização estratégica."],
["Research · User journeys · Product direction","Pesquisa · Jornadas do usuário · Direção de produto"],
["We design intuitive flows and thoughtful interfaces that balance usability, visual consistency, and business goals.","Desenhamos fluxos intuitivos e interfaces bem pensadas que equilibram usabilidade, consistência visual e objetivos de negócio."],
["User flows · Wireframes · Prototypes · Interface design","Fluxos de usuário · Wireframes · Protótipos · Design de interface"],
["Websites & Digital experiences","Websites & Experiências digitais"],
["We create distinctive websites that communicate your value, strengthen your positioning, and guide users toward action.","Criamos websites marcantes que comunicam seu valor, fortalecem seu posicionamento e guiam os usuários para a ação."],
["Corporate websites · Landing pages · Interactive experiences","Sites institucionais · Landing pages · Experiências interativas"],
["Digital products & MVPs","Produtos digitais & MVPs"],
["We transform ideas and business requirements into digital products ready to be tested, launched, and evolved.","Transformamos ideias e requisitos de negócio em produtos digitais prontos para serem testados, lançados e evoluídos."],
["Web apps · Mobile apps · SaaS platforms · MVPs","Web apps · Apps mobile · Plataformas SaaS · MVPs"],
["We build reusable foundations that help products remain consistent, accessible, and easier to scale.","Construímos bases reutilizáveis que ajudam os produtos a se manterem consistentes, acessíveis e mais fáceis de escalar."],
["Components · Design tokens · Documentation · Governance","Componentes · Design tokens · Documentação · Governança"],
["Development & Launch","Desenvolvimento & Lançamento"],
["We bring approved experiences to life with responsive development, reliable implementation, and attention to every detail.","Damos vida às experiências aprovadas com desenvolvimento responsivo, implementação confiável e atenção a cada detalhe."],
["Front-end development · WordPress · Responsive implementation","Desenvolvimento front-end · WordPress · Implementação responsiva"],
["Latest","Novidades"],
["From the blog","Do blog"],
["The latest industry news, interviews, technologies, and resources.","As últimas notícias do setor, entrevistas, tecnologias e recursos."],
["View all posts","Ver todos os posts"],
["UX review presentations","Apresentações de revisão de UX"],
["How do you create compelling presentations that wow your colleagues and impress your managers?","Como criar apresentações envolventes que impressionam seus colegas e seus gestores?"],
["Migrating to Linear 101","Migrando para o Linear 101"],
["Linear helps streamline software projects, sprints, tasks, and bug tracking. Here's how to get started.","O Linear ajuda a organizar projetos de software, sprints, tarefas e rastreamento de bugs. Veja como começar."],
["20 Jan 2027","20 jan 2027"],
["Address","Endereço"],
["Office anywhere.","Escritório em qualquer lugar."],
["Back to top","Voltar ao topo"],
["Contact","Contato"],
["Fill out the form and share the project context, timeline, and what needs to be solved. I’ll get back with the next step.","Preencha o formulário e me conte o contexto do projeto, o prazo e o que você precisa resolver. Eu retorno com a próxima etapa."],
["First and last name","Nome e sobrenome"],
["Your full name","Seu nome completo"],
["Phone","Telefone"],
["you@example.com","voce@exemplo.com"],
["Which service","Qual serviço"],
["Select a service","Selecione um serviço"],
["Web Development","Desenvolvimento Web"],
["App Development","Desenvolvimento de Apps"],
["Product Design","Design de Produto"],
["Other","Outro"],
["Message","Mensagem"],
["Tell me about your project, goals, and timeline.","Conte sobre seu projeto, objetivos e prazo."],
["Send","Enviar"],
["Recent cases","Cases recentes"],
["Projects built with purpose and clarity.","Projetos feitos com propósito e clareza."],
["A selection of digital products, systems, and websites built in close partnership with each client.","Uma seleção de produtos digitais, sistemas e websites desenvolvidos em parceria próxima com cada cliente."],
["Corporate website","Site institucional"],
["ERP for footwear stores","ERP para lojas de calçados"],
["Macle Website Builder","Construtor de sites Macle"],
["Website builder","Construtor de sites"],
["Talk to Vulpi","Fale com a Vulpi"],
["Navigation","Navegação"],
["© 2027 VulpiStudio. All rights reserved.","© 2027 VulpiStudio. Todos os direitos reservados."],
["Vulpi Studio is an independent digital studio focused on turning complex challenges into clear, useful, and memorable experiences.","O Vulpi Studio é um estúdio digital independente focado em transformar desafios complexos em experiências claras, úteis e memoráveis."]
]
;

// Language switcher: Portuguese (pt-BR) is the default; English is applied on demand.
(() => {
    PAIRS.push(['every pixel is', 'cada pixel é']);
    const toEN = new Map(PAIRS.map(([en, pt]) => [pt, en]));
    const toPT = new Map(PAIRS);
    const META = {
        pt: {
            title: 'Vulpi Studio | Criamos com propósito. Cada pixel é intencional.',
            desc: 'O Vulpi Studio é um estúdio digital independente especializado em UX/UI, estratégia de produto e desenvolvimento.',
            toggleLabel: 'Idioma'
        },
        en: {
            title: 'Vulpi Studio | We create with purpose. Every pixel is intentional.',
            desc: 'Vulpi Studio is an independent digital studio specialized in UX/UI, product strategy and development.',
            toggleLabel: 'Language'
        }
    };

    // Collect translatable text nodes and data-text attributes (original content is Portuguese)
    const items = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode: (n) => {
            const p = n.parentElement;
            if (!p || /^(SCRIPT|STYLE|CANVAS)$/i.test(p.tagName) || p.closest('svg')) return NodeFilter.FILTER_REJECT;
            return toEN.has(n.nodeValue.trim()) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
        }
    });
    while (walker.nextNode()) {
        const n = walker.currentNode, t = n.nodeValue.trim();
        items.push({ set: (s) => { n.nodeValue = n.nodeValue.replace(n.nodeValue.trim(), s); }, pt: t, en: toEN.get(t) });
    }
    document.querySelectorAll('[data-text]').forEach((el) => {
        const t = el.getAttribute('data-text');
        if (toEN.has(t)) items.push({ set: (s) => el.setAttribute('data-text', s), pt: t, en: toEN.get(t) });
    });
    document.querySelectorAll('[placeholder]').forEach((el) => {
        const t = el.getAttribute('placeholder');
        if (toEN.has(t)) items.push({ set: (s) => el.setAttribute('placeholder', s), pt: t, en: toEN.get(t) });
    });

    const buttons = document.querySelectorAll('.lang-toggle [data-lang]');

    function apply(lang) {
        items.forEach((it) => it.set(lang === 'en' ? it.en : it.pt));
        document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
        document.title = META[lang].title;
        document.querySelector('meta[name="description"]')?.setAttribute('content', META[lang].desc);
        buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
        try { localStorage.setItem('lang', lang); } catch (e) {}
    }

    buttons.forEach((b) => b.addEventListener('click', () => apply(b.dataset.lang)));

    let saved = 'pt';
    try { saved = localStorage.getItem('lang') || 'pt'; } catch (e) {}
    if (saved === 'en') apply('en');
})();
