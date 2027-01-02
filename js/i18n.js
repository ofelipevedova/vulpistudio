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
["Vulpi Studio is an independent digital studio focused on turning complex challenges into clear, useful, and memorable experiences.","O Vulpi Studio é um estúdio digital independente focado em transformar desafios complexos em experiências claras, úteis e memoráveis."],
["Home","Início"],
["Client","Cliente"],
["Year","Ano"],
["Type","Tipo"],
["The context","O contexto"],
["The challenge","O desafio"],
["The Vulpi strategy","A estratégia Vulpi"],
["UX/UI & Development execution","A execução de UX/UI & Desenvolvimento"],
["The result","O resultado"],
["The real value","O valor real"],
["The scenario","O cenário"],
["What VulpiStudio needed to solve","O que o VulpiStudio precisava resolver"],
["Solution hypothesis","Hipótese de solução"],
["How we implemented the solution","Como implementamos a solução"],
["And these were the results","E esses foram os resultados"],
["Want to build a project?","Quer desenvolver um projeto?"],
["UX/UI Design / Web Development","UX/UI Design / Desenvolvimento Web"],
["More clarity for Macle ERP","Mais clareza para o ERP da Macle"],
["Simplifying website creation","Simplificando a criação de sites"],
["MS Solutions is a market pioneer, operating since 2016 as a Brazilian HRTech dedicated to online psychological assessment for corporate HR.","A MS Solutions é pioneira no mercado, atuando desde 2016 como uma HRTech brasileira dedicada à avaliação psicológica online para o RH corporativo."],
["Our job was to translate a robust operation, with patented algorithms, AI, and integrations with major players like Gupy and SAP, into a digital presence that spoke the language of those who need to decide fast.","Nosso trabalho foi traduzir uma operação robusta, com algoritmos patenteados, IA e integrações com grandes players como Gupy e SAP, em uma presença digital que falasse a língua de quem precisa decidir rápido."],
["Despite robust technology and integrations with major players like Gupy and SAP, the company's digital communication no longer reflected its moment and strategy. The site was anchored in clinical, technical language focused too much on test features instead of customer pain points.","Apesar da tecnologia robusta e das integrações com grandes players como Gupy e SAP, a comunicação digital da empresa já não refletia o seu momento e a sua estratégia. O site estava ancorado em uma linguagem clínica e técnica, focada demais nas características dos testes em vez da dor do cliente."],
["Reposition MS Solutions in the digital environment, transforming an interface with a traditional clinic feel into a true conversion-focused HRTech platform. We needed to create a website that spoke directly to HR managers and made a complex portfolio of psychological assessments easy to understand.","Reposicionar a MS Solutions no ambiente digital, transformando uma interface com aspecto de clínica tradicional em uma verdadeira plataforma HRTech focada em conversão. Precisávamos criar um site que conversasse diretamente com o gestor de RH e facilitasse a compreensão de um portfólio complexo de avaliações psicológicas."],
["The experience needed to simplify topics such as NR-1 compliance, behavioral profiles, and lifecycle management solutions, highlighting the business's main differentiator: agility and clarity in decision-making.","A experiência precisava simplificar temas como adequação à NR-1, perfis comportamentais e soluções de gestão do ciclo de vida, destacando o principal diferencial do negócio: agilidade e clareza na tomada de decisão."],
["At Vulpi Studio, we believe every pixel is intentional. Web design goes beyond aesthetics: it must connect structure, content, and technology to business goals. For MS, our first step was deeply understanding the company's DNA and processes to shift the tone of voice and information hierarchy.","No Vulpi Studio, acreditamos que cada pixel é intencional. Web design vai além da estética: ele precisa conectar estrutura, conteúdo e tecnologia ao objetivo do negócio. Para a MS, nosso primeiro passo foi entender a fundo o DNA e os processos da empresa para mudar o tom de voz e a hierarquia da informação."],
["The new ms.solutions balances usability, aesthetics, and performance. The digital product became clean, high-standard, and fully conversion-focused, with navigation that builds institutional trust from the very first seconds.","O novo ms.solutions equilibra usabilidade, estética e performance. O produto digital ficou limpo, de alto padrão e totalmente focado em conversão, com uma navegação que desperta confiança institucional desde os primeiros segundos."],
["Now it is clear that MS does not just sell tests, but outsources the entire assessment process end-to-end with technology, making decision-making faster, more accurate, and easier to understand for HR.","Agora fica claro que a MS não apenas vende testes, mas terceiriza de ponta a ponta o processo de avaliação com tecnologia, deixando a tomada de decisão mais rápida, precisa e compreensível para o RH."],
["Macle ERP was mainly used by footwear stores to manage operations such as sales, inventory, orders, and financial control. Because it is a system present in the business's daily routine, experience efficiency directly impacted team productivity and decision-making.","O ERP da Macle era utilizado principalmente por lojas de calçados para gestão de operações como vendas, estoque, pedidos e controle financeiro. Por se tratar de um sistema presente no dia a dia do negócio, a eficiência da experiência impactava diretamente a produtividade das equipes e a tomada de decisão."],
["As the product grew, the interface began showing signs of excessive complexity, with unclear flows and an experience that required greater operational effort from users.","Com o crescimento do produto, a interface começou a apresentar sinais de complexidade excessiva, com fluxos pouco claros e uma experiência que exigia maior esforço operacional dos usuários."],
["The challenge was to reduce system complexity without compromising its robustness, making the experience clearer, more efficient, and adapted to intensive daily use. It was necessary to streamline critical operational tasks such as inventory and sales management while improving information organization and flow predictability.","O desafio estava em reduzir a complexidade do sistema sem comprometer sua robustez, tornando a experiência mais clara, eficiente e adaptada à rotina de uso intensivo. Era necessário facilitar tarefas operacionais críticas, como gestão de estoque e vendas, ao mesmo tempo em que se melhorava a organização da informação e a previsibilidade dos fluxos."],
["The strategy started from the hypothesis that a more structured experience, with better information hierarchy and more consistent flows, could reduce users' cognitive load and increase operational efficiency.","A estratégia partiu da hipótese de que uma experiência mais estruturada, com melhor hierarquia de informação e fluxos mais consistentes, poderia reduzir o esforço cognitivo dos usuários e aumentar a eficiência operacional."],
["The proposal was to reorganize the system's foundation, prioritizing clarity, consistency, and speed of execution, treating the ERP not just as a set of features, but as a central work tool for stores' daily operations.","A proposta foi reorganizar a base do sistema, priorizando clareza, consistência e rapidez de execução, tratando o ERP não apenas como um conjunto de funcionalidades, mas como uma ferramenta de trabalho central para o dia a dia das lojas."],
["Implementation focused on restructuring the system's core flows, emphasizing sales, inventory control, and navigation between modules. Interaction patterns, screen organization, and data presentation were revised to make the experience more predictable and easier to operate.","A implementação focou na reestruturação dos fluxos principais do sistema, com ênfase em vendas, controle de estoque e navegação entre módulos. Foram revisados padrões de interação, organização de telas e apresentação de dados, buscando tornar a experiência mais previsível e fácil de operar."],
["The work also considered how frequently features were used, prioritizing quick access, fewer steps, and greater efficiency in the most recurring tasks.","O trabalho também considerou a frequência de uso das funcionalidades, priorizando acessos rápidos, redução de etapas e maior eficiência nas tarefas mais recorrentes."],
["The redesign resulted in a more efficient, operation-oriented experience, with a projected 35% reduction in time to complete critical tasks, 29% less reliance on support for operational questions, and a 31% increase in perceived user productivity.","O redesenho resultou em uma experiência mais eficiente e orientada à operação, com projeção de 35% de redução no tempo de execução de tarefas críticas, 29% menos dependência de suporte para dúvidas operacionais e um aumento de 31% na produtividade percebida pelos usuários."],
["Beyond operational gains, the project established a more consistent foundation for system evolution, making the ERP more scalable and aligned with stores' real needs.","Além dos ganhos operacionais, o projeto estabeleceu uma base mais consistente para evolução do sistema, tornando o ERP mais escalável e alinhado às necessidades reais das lojas."],
["Macle had an ERP focused on business management and, within the platform's ecosystem, offered a website builder as an exclusive feature for subscribers. The tool's purpose was to allow customers to create and manage their own websites simply, integrating digital presence and operations in a single environment. More than a complementary feature, the builder worked as part of the product's value strategy.","A Macle possuía um ERP voltado para gestão empresarial e, dentro do ecossistema da plataforma, oferecia um construtor de sites como funcionalidade exclusiva para assinantes. A proposta da ferramenta era permitir que clientes criassem e gerenciassem seus próprios sites de forma simples, integrando presença digital e operação em um único ambiente. Mais do que um recurso complementar, o builder funcionava como parte da estratégia de valor do produto."],
["Starting from the main friction points identified in the journey, the hypothesis was that a more intuitive experience, with simplified flows and clearer interactions, could reduce the builder's complexity and increase the tool's perceived value within the ERP.","Partindo dos principais pontos de fricção identificados na jornada, a hipótese foi que uma experiência mais intuitiva, com fluxos simplificados e maior clareza nas interações, poderia reduzir a complexidade de uso do construtor e ampliar o valor percebido da ferramenta dentro do ERP."],
["The proposal was to treat the builder not just as a complementary feature, but as a more strategic experience capable of increasing user autonomy.","A proposta era tratar o construtor não apenas como um recurso complementar, mas como uma experiência mais estratégica, capaz de aumentar autonomia dos usuários."],
["Implementation focused on evolving the most critical points of the creation journey, prioritizing improvements with the highest impact on usability and adoption. The solution was built progressively, balancing user needs, technical feasibility, and product goals.","A implementação focou em evoluir os pontos mais críticos da jornada de criação, priorizando melhorias com maior impacto para usabilidade e adoção. A solução foi construída de forma progressiva, equilibrando necessidades do usuário, viabilidade técnica e objetivos do produto."],
["This process involved restructuring flows, refining interaction patterns, and building a more consistent experience, aiming to turn the builder into a more accessible, robust, and evolution-ready tool.","Esse processo envolveu reestruturar fluxos, refinar padrões de interação e construir uma experiência mais consistente, buscando transformar o builder em uma ferramenta mais acessível, robusta e preparada para evolução."],
["The redesign generated measurable impacts on experience and tool adoption, contributing to a 32% reduction in technical support tickets related to the builder and a 41% increase in the number of websites published on the platform. In addition, the improved experience made the journey more efficient, with gains in user autonomy and greater feature usage.","O redesign gerou impactos mensuráveis na experiência e na adoção da ferramenta, contribuindo para uma redução de 32% nos chamados ao suporte técnico relacionados ao builder e um aumento de 41% no número de sites publicados na plataforma. Além disso, a evolução da experiência ajudou a tornar a jornada mais eficiente, com ganhos em autonomia dos usuários e maior uso do recurso."]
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
    const norm = (s) => s.replace(/\s+/g, ' ').trim();
    const items = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode: (n) => {
            const p = n.parentElement;
            if (!p || /^(SCRIPT|STYLE|CANVAS)$/i.test(p.tagName) || p.closest('svg')) return NodeFilter.FILTER_REJECT;
            return toEN.has(norm(n.nodeValue)) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
        }
    });
    while (walker.nextNode()) {
        const n = walker.currentNode, t = norm(n.nodeValue);
        items.push({ set: (s) => { n.nodeValue = s; }, pt: t, en: toEN.get(t) });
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
    const isHome = document.body.querySelector('.hero') !== null;
    let currentLang = 'pt';

    function apply(lang) {
        if (lang !== 'en' && lang !== 'pt') lang = 'pt';
        currentLang = lang;
        items.forEach((it) => it.set(lang === 'en' ? it.en : it.pt));
        document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
        if (isHome) {
            document.title = META[lang].title;
            document.querySelector('meta[name="description"]')?.setAttribute('content', META[lang].desc);
        }
        buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
        try { localStorage.setItem('lang', lang); } catch (e) {}
    }

    buttons.forEach((b) => b.addEventListener('click', () => {
        if (b.dataset.lang === currentLang) return;
        apply(b.dataset.lang);
    }));

    let saved = 'pt';
    try { saved = localStorage.getItem('lang') || 'pt'; } catch (e) {}
    if (saved === 'en') apply('en');
    else buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === 'pt')));
})();
