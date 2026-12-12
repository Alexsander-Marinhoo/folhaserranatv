export interface NewsItem {
    id: string;
    title: string;
    summary: string;
    content: string;
    category: string;
    date: string;
    image: string;
    featured?: boolean;
}

export interface BusinessItem {
    id: string;
    name: string;
    category: string;
    description: string;
    address: string;
    hours: string;
    whatsapp: string;
    image: string;
    badge?: string;
}

export interface TourismItem {
    id: string;
    name: string;
    location: string;
    description: string;
    image: string;
}

export interface UtilityItem {
    id: string;
    title: string;
    phone: string;
    details: string;
    category: string;
}

export const SITE_CONFIG = {
    name: 'Folha Serrana TV',
    subtitle: 'Portal de Notícias, Negócios e Serviços de Iracema-CE',
    slogan: 'Um canal a serviço do povo!',
    reporterName: 'Repórter Francisco Filho',
    reporterSignature: 'Repórter Francisco Filho — Folha Serrana TV',
    heroImage: '/imagens/iracema-aerea.webp',
    channelBanner: '/imagens/capa-folha-serrana.webp',
    reporterImage: '/imagens/reporter-francisco.webp',
    radioStreamUrl: 'https://stream.zeno.fm/6ghvx2nys4zuv',
    whatsappNumber: '5588988222140',
    whatsappDisplay: '(88) 9 8822-2140',
    instagram: 'https://www.instagram.com/folhaserranatv/',
    facebook: 'https://www.facebook.com/folhaserranatv',
    youtube: 'https://www.youtube.com/@FolhaSerranaTV',
    website: 'https://jornalfolhaserrana.com.br',
};

export const PORTAL_DATA = {
    news: [
        {
            id: 'n1',
            title: 'Serra dos Bastiões encanta visitantes com mirantes e clima agradável em Iracema-CE',
            summary: 'Com paisagens verdes de tirar o fôlego sobre o Vale do Jaguaribe, a serra se consolida como cartão-postal da região.',
            content:
                'A Serra dos Bastiões segue consolidando-se como um dos principais cartões-postais de Iracema, no Ceará. Moradores e turistas têm aproveitado os mirantes naturais, a vista panorâmica do vale e a hospitalidade das comunidades serranas para momentos de lazer.\n\nA movimentação também fortalece os comerciantes locais, restaurantes típicos e pousadas da região, gerando renda e valorizando a cultura do município.',
            category: 'Iracema',
            date: '11/12/2026',
            image: '/imagens/serra-bastioes-1.webp',
            featured: true,
        },
        {
            id: 'n2',
            title: 'Neblina e verde intenso marcam o cenário da estrada de acesso à serra em Iracema',
            summary: 'Motoristas e moradores registram belas paisagens no trajeto que liga a sede às localidades serranas.',
            content:
                'Quem percorre a rodovia em direção à serra tem se deparado com um visual único, marcado pela vegetação verdejante e pela neblina cobrindo o topo das montanhas. A melhoria das vias facilita o deslocamento de moradores, produtores rurais e visitantes.',
            category: 'Estradas',
            date: '11/12/2026',
            image: '/imagens/estrada-serra.webp',
        },
        {
            id: 'n3',
            title: 'Comércio do centro de Iracema fortalece atendimento digital e prepara ofertas locais',
            summary: 'Empresários da sede ampliam presença online e atendimento pelo WhatsApp para atender toda a população.',
            content:
                'O comércio de Iracema segue em ritmo movimentado no entorno da Praça da Matriz e principais avenidas. Lojistas e prestadores de serviços investem em promoções e divulgação na Folha Serrana TV para aproximar ainda mais o consumidor local.',
            category: 'Economia',
            date: '10/12/2026',
            image: '/imagens/iracema-aerea.webp',
        },
        {
            id: 'n4',
            title: 'Memória e cultura sertaneja: construções históricas preservam raízes da zona rural',
            summary: 'Casas de taipa e tradições passadas de geração em geração contam a história do povo trabalhador de Iracema.',
            content:
                'Percorrendo as comunidades rurais de Iracema, ainda é possível encontrar marcas vivas da arquitetura sertaneja e da história das famílias que construíram o município. A Folha Serrana TV valoriza e registra a memória do nosso povo.',
            category: 'Zona Rural',
            date: '10/12/2026',
            image: '/imagens/casa-taipa.webp',
        },
        {
            id: 'n5',
            title: 'Comunidades do alto da serra destacam união, tranquilidade e potencial turístico',
            summary: 'Do alto dos distritos serranos, a vista do sertão e o acolhimento dos moradores chamam a atenção de quem visita.',
            content:
                'As comunidades localizadas na parte alta da serra combinam rotina tranquila, forte produção familiar e uma das vistas mais bonitas do Vale do Jaguaribe. Os moradores seguem acompanhando as ações e novidades pela cobertura diária da Folha Serrana TV.',
            category: 'Comunidades',
            date: '09/12/2026',
            image: '/imagens/comunidade-serra.webp',
        },
        {
            id: 'n6',
            title: 'Vale do Jaguaribe registra belas paisagens e expectativa positiva para a agricultura',
            summary: 'Produtores acompanham as condições climáticas e celebram o período verde que transforma a paisagem da região.',
            content:
                'Com o sertão coberto de verde visto do alto da Serra dos Bastiões, agricultores e pecuaristas de Iracema e cidades vizinhas mantêm o otimismo para a safra e o fortalecimento da economia rural.',
            category: 'Vale do Jaguaribe',
            date: '08/12/2026',
            image: '/imagens/serra-bastioes-2.webp',
        },
    ] as NewsItem[],
    businesses: [
        {
            id: 'b1',
            name: 'Restaurante Sabor da Serra',
            category: 'Restaurantes',
            description: 'Comida regional cearense, carnes na brasa, self-service no almoço e entrega rápida na cidade.',
            address: 'Centro — Iracema-CE',
            hours: 'Seg a Dom • 11h às 22h',
            whatsapp: '5588988222140',
            image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=640&q=75&fm=webp',
            badge: 'Destaque',
        },
        {
            id: 'b2',
            name: 'Supermercado Popular Iracema',
            category: 'Mercados',
            description: 'Hortifrúti fresquinho todos os dias, açougue selecionado, padaria e ofertas de fim de semana.',
            address: 'Av. Principal — Iracema-CE',
            hours: 'Seg a Sáb • 07h às 20h',
            whatsapp: '5588988222140',
            image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=640&q=75&fm=webp',
            badge: 'Ofertas',
        },
        {
            id: 'b3',
            name: 'Farmácia Saúde & Vida',
            category: 'Farmácias',
            description: 'Medicamentos éticos e genéricos, perfumaria, aferição de pressão e entrega em domicílio.',
            address: 'Praça da Matriz — Iracema-CE',
            hours: 'Todos os dias • 07h às 22h',
            whatsapp: '5588988222140',
            image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=640&q=75&fm=webp',
            badge: 'Delivery',
        },
        {
            id: 'b4',
            name: 'Pousada Mirante dos Bastiões',
            category: 'Pousadas',
            description: 'Apartamentos climatizados, café da manhã regional incluso, Wi-Fi e estacionamento privativo.',
            address: 'Acesso à Serra — Iracema-CE',
            hours: 'Recepção 24 horas',
            whatsapp: '5588988222140',
            image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=640&q=75&fm=webp',
            badge: 'Turismo',
        },
        {
            id: 'b5',
            name: 'Auto Center Jaguaribe',
            category: 'Oficinas',
            description: 'Mecânica geral, troca de óleo, alinhamento, balanceamento e peças para carros e motos.',
            address: 'Entrada da Cidade — Iracema-CE',
            hours: 'Seg a Sáb • 08h às 18h',
            whatsapp: '5588988222140',
            image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=640&q=75&fm=webp',
        },
        {
            id: 'b6',
            name: 'Serrana Fibra Internet',
            category: 'Internet',
            description: 'Internet 100% fibra óptica de alta velocidade na sede e comunidades rurais com suporte local.',
            address: 'Centro — Iracema-CE',
            hours: 'Seg a Sáb • 08h às 18h',
            whatsapp: '5588988222140',
            image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=640&q=75&fm=webp',
            badge: 'Patrocinador',
        },
    ] as BusinessItem[],
    tourism: [
        {
            id: 't1',
            name: 'Serra dos Bastiões',
            location: 'Iracema - CE',
            description: 'Mirantes naturais, clima ameno e vista panorâmica do Vale do Jaguaribe.',
            image: '/imagens/serra-bastioes-1.webp',
        },
        {
            id: 't2',
            name: 'Sede e Igreja Matriz',
            location: 'Centro de Iracema',
            description: 'Praça central, igreja histórica e o açude que emoldura a cidade.',
            image: '/imagens/iracema-aerea.webp',
        },
        {
            id: 't3',
            name: 'Estrada da Serra',
            location: 'Acesso Serrano',
            description: 'Trajeto cênico cercado de serras verdes e neblina nas manhãs.',
            image: '/imagens/estrada-serra.webp',
        },
        {
            id: 't4',
            name: 'Comunidades Serranas',
            location: 'Alto da Serra',
            description: 'Hospitalidade, tranquilidade e pôr do sol inesquecível sobre o vale.',
            image: '/imagens/comunidade-serra.webp',
        },
        {
            id: 't5',
            name: 'Raízes Sertanejas',
            location: 'Zona Rural',
            description: 'História, cultura popular e tradições vivas do interior cearense.',
            image: '/imagens/casa-taipa.webp',
        },
    ] as TourismItem[],
    utilities: [
        {
            id: 'u1',
            title: 'Polícia Militar / Emergência',
            phone: '190',
            details: 'Atendimento 24 horas para ocorrências e segurança pública.',
            category: 'Emergência',
        },
        {
            id: 'u2',
            title: 'SAMU / Ambulância',
            phone: '192',
            details: 'Urgências e emergências médicas em Iracema e região.',
            category: 'Saúde',
        },
        {
            id: 'u3',
            title: 'Hospital Municipal de Iracema',
            phone: '(88) 3428-1100',
            details: 'Pronto atendimento e serviços hospitalares — Centro.',
            category: 'Saúde',
        },
        {
            id: 'u4',
            title: 'Defesa Civil / Bombeiros',
            phone: '193',
            details: 'Incêndios, resgates e alertas climáticos na região.',
            category: 'Emergência',
        },
        {
            id: 'u5',
            title: 'Redação Folha Serrana TV',
            phone: '(88) 9 8822-2140',
            details: 'Envie pautas, denúncias, fotos ou anuncie sua empresa.',
            category: 'Atendimento',
        },
        {
            id: 'u6',
            title: 'Documentos e Serviços',
            phone: 'Prefeitura / CRAS',
            details: 'Informações sobre RG, Título, CadÚnico e vacinação.',
            category: 'Cidadão',
        },
    ] as UtilityItem[],
    raffle: {
        title: 'Show de Prêmios do Comércio de Iracema',
        sponsor: 'Patrocínio: Comerciantes Parceiros Folha Serrana TV',
        description:
            'Participe dos sorteios semanais realizados ao vivo na Web Rádio Folha Serrana! Cadastre-se pelo WhatsApp oficial e acompanhe a transmissão.',
        date: 'Todo sábado às 11h na Web Rádio',
        whatsappMessage: 'Olá! Quero participar do sorteio da Folha Serrana TV!',
    },
};