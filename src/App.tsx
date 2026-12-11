import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Gift,
  Mail,
  MessageCircle,
  Phone,
  Play,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Star,
  Utensils,
  Video,
  X,
} from 'lucide-react';
import {
  ArvoreNatal3D,
  IconeBengalaDoce,
  IconeBolaNatal,
  IconeGorroPapaiNoel,
  IconeMeiaNatal,
  IconePinheiroDecorado,
  LuzinhasNatalTopo,
  NeveSuave,
  OrnamentoFolhagemLaco,
  PresenteNatal3D,
  SeloGarantiaNatal,
  SelosPagamento,
} from './components/NatalOrnamentos';

/* ============================================================================
   VARIÁVEIS EDITÁVEIS — COLE SEUS LINKS E PERSONALIZE AQUI
   ============================================================================ */

// Vídeo principal da VSL (aceita arquivo .mp4 local, YouTube ou Vimeo).
// Se ficar vazio (""), mostra uma prévia com as fotos das receitas.
const LINK_VIDEO_VSL =
  '/assets/aistudio/ugc-senhora-receitas-sem-acucar-69s-final-corrigido-1080x1920_69b8ba7c.mp4';

// Cole seus links de pagamento abaixo (todos abrem na mesma aba):
const LINK_CHECKOUT_5_90 = 'https://herogateway.com/c/4H3QATJW/RC7CQ6A3';
const LINK_CHECKOUT_10_90 = 'https://herogateway.com/c/2QZC275G/KJPDVBQ3';

// Nome do bônus que aparece no Pop-up de Upgrade:
const NOME_DO_BONUS = 'Guia de Substitutos do Açúcar';

// Números editáveis abaixo do carrossel de depoimentos:
const NOTA_AVALIACAO = '4,9/5';
const TOTAL_PESSOAS = '+1.840';

// Lista editável de compras recentes (substitua pelos dados verdadeiros das suas vendas):
const COMPRAS_RECENTES = [
  { nome: 'Maria', cidade: 'Recife', tempo: 'há 2 minutos' },
  { nome: 'João', cidade: 'Curitiba', tempo: 'há 5 minutos' },
  { nome: 'Ana Paula', cidade: 'Belo Horizonte', tempo: 'há 8 minutos' },
  { nome: 'Sônia', cidade: 'Campinas', tempo: 'há 11 minutos' },
];

// Fotos das receitas prontas (segundo carrossel):
const FOTOS_RECEITAS = [
  {
    titulo: 'Rabanada Assada com Canela',
    src: '/src/assets/images/receita_rabanada_natal_1796873355084.jpg',
    alt: 'Prato com fatias douradas de rabanada assada sem açúcar, polvilhadas com canela e frutas vermelhas',
  },
  {
    titulo: 'Pavê de Chocolate 70% e Morangos',
    src: '/src/assets/images/receita_pave_chocolate_1796873355989.jpg',
    alt: 'Travessa de vidro com pavê natalino em camadas de chocolate e morangos sem açúcar',
  },
  {
    titulo: 'Lombo Natalino Caramelizado',
    src: '/src/assets/images/receita_ceia_lombo_1796873356938.jpg',
    alt: 'Lombo assado para a ceia de Natal decorado com rodelas de laranja, alecrim, nozes e romã',
  },
  {
    titulo: 'Bolo Natalino de Nozes e Frutas',
    src: '/src/assets/images/receita_bolo_natal_1796873771141.jpg',
    alt: 'Bolo de Natal sem açúcar decorado com frutas vermelhas, canela e alecrim sobre pano creme',
  },
];

// Imagem de capa do vídeo (frame real da VSL para carregamento instantâneo no celular):
const IMAGEM_CAPA_VIDEO = '/assets/aistudio/vsl_senhora_capa.jpg';

// Depoimentos editáveis (troque pelos nomes, fotos e textos reais das suas clientes):
interface Depoimento {
  nome: string;
  iniciais: string;
  foto: string;
  origem: string;
  plataforma: 'whatsapp' | 'instagram';
  texto: string;
  corAvatar: string;
}

const DEPOIMENTOS: Depoimento[] = [
  {
    nome: 'Mariana Costa',
    iniciais: 'MC',
    foto: '/src/assets/images/perfil_mariana_costa_1796873972119.jpg',
    origem: 'WhatsApp · 20:14',
    plataforma: 'whatsapp',
    texto:
      'Fiz o pavê de chocolate hoje para testar antes do Natal e meu marido nem acreditou que era sem açúcar. Receita muito fácil!',
    corAvatar: 'bg-[#14532D] text-white',
  },
  {
    nome: 'Carlos Eduardo Lima',
    iniciais: 'CL',
    foto: '/src/assets/images/perfil_carlos_lima_1796873973109.jpg',
    origem: '@carlosedu.lima · Instagram',
    plataforma: 'instagram',
    texto:
      'Minha mãe evita açúcar e sempre ficava sem sobremesa na ceia. Esse ano ela vai poder comer rabanada e bolo tranquila.',
    corAvatar: 'bg-[#B3121B] text-white',
  },
  {
    nome: 'Fernanda Oliveira',
    iniciais: 'FO',
    foto: '/src/assets/images/perfil_fernanda_oliveira_1796873972069.jpg',
    origem: 'WhatsApp · 18:47',
    plataforma: 'whatsapp',
    texto:
      'Adorei que os ingredientes são simples e encontro tudo no mercado perto de casa. Passo a passo bem claro no celular.',
    corAvatar: 'bg-[#B47B0E] text-white',
  },
  {
    nome: 'Juliana Santos',
    iniciais: 'JS',
    foto: '/src/assets/images/perfil_juliana_santos_1796873974200.jpg',
    origem: '@ju.santos · Instagram',
    plataforma: 'instagram',
    texto:
      'Pelo valor baixinho achei que fossem poucas ideias, mas as opções de ceia e lanches já salvaram o Natal aqui em casa.',
    corAvatar: 'bg-[#166534] text-white',
  },
  {
    nome: 'Patrícia Almeida',
    iniciais: 'PA',
    foto: '/src/assets/images/perfil_patricia_almeida_1796873972998.jpg',
    origem: 'WhatsApp · 21:05',
    plataforma: 'whatsapp',
    texto:
      'O lombo com laranja ficou macio e lindo na mesa! Toda a família repetiu o prato e ninguém sentiu falta de açúcar.',
    corAvatar: 'bg-[#991B1B] text-white',
  },
  {
    nome: 'Roberto Mendes',
    iniciais: 'RM',
    foto: '/src/assets/images/perfil_roberto_mendes_1796873974069.jpg',
    origem: '@roberto_mendes · Instagram',
    plataforma: 'instagram',
    texto:
      'Chegou no meu e-mail na hora depois da compra. Já escolhi 5 sobremesas para fazer no dia 24. Vale muito a pena.',
    corAvatar: 'bg-[#3B3028] text-white',
  },
];

/* ============================================================================
   DADOS DAS SEÇÕES DA PÁGINA
   ============================================================================ */

const ITENS_RECEBER = [
  {
    texto: '+30 receitas de Natal sem açúcar',
    icone: <IconePinheiroDecorado className="h-9 w-9" />,
  },
  {
    texto: 'Passo a passo fácil de seguir',
    icone: <IconeBolaNatal className="h-9 w-9" />,
  },
  {
    texto: 'Ingredientes simples, que você encontra no mercado',
    icone: <IconeBengalaDoce className="h-9 w-9" />,
  },
  {
    texto: 'Sobremesas, ceia e lanches para toda a família',
    icone: <IconeMeiaNatal className="h-9 w-9" />,
  },
  {
    texto: 'Você recebe tudo no seu WhatsApp e no seu e-mail, na hora',
    icone: <IconeGorroPapaiNoel className="h-9 w-9" />,
  },
];

const CONTEUDO_CARROSSEL_RECEBER = [
  {
    etiqueta: 'Receita 1 · Sobremesa Clássica',
    titulo: 'Rabanada sem açúcar',
    detalhes: '35 min • 8 fatias • Nível: Fácil',
    src: '/assets/aistudio/receita_001_43d9f16a.png',
    alt: 'Página ilustrada da Receita 1: Rabanada sem açúcar com ingredientes, modo de preparo e dica do chef',
  },
  {
    etiqueta: 'Receita 2 · Sucesso da Ceia',
    titulo: 'Pudim de leite sem açúcar',
    detalhes: '1 h 15 min • 8 fatias • Nível: Fácil',
    src: '/assets/aistudio/receita_002_0b87c2b3.png',
    alt: 'Página ilustrada da Receita 2: Pudim de leite sem açúcar com ingredientes e modo de preparo',
  },
  {
    etiqueta: 'Receita 3 · Pronta em 20 min',
    titulo: 'Mousse de chocolate zero açúcar',
    detalhes: '20 min • 6 taças • Nível: Fácil',
    src: '/assets/aistudio/receita_003_12749bfa.png',
    alt: 'Página ilustrada da Receita 3: Mousse de chocolate zero açúcar com ingredientes e modo de preparo',
  },
  {
    etiqueta: 'Receita 4 · Torta Festiva',
    titulo: 'Torta de maçã com canela sem açúcar',
    detalhes: '55 min • 8 fatias • Nível: Médio',
    src: '/assets/aistudio/receita_004_c5920297.png',
    alt: 'Página ilustrada da Receita 4: Torta de maçã com canela sem açúcar com passo a passo completo',
  },
  {
    etiqueta: 'Receita 17 · Café da Manhã',
    titulo: 'Bolo de maçã e passas',
    detalhes: '55 min • 10 fatias • Nível: Fácil',
    src: '/assets/aistudio/receita_017_ecfe076a.png',
    alt: 'Página ilustrada da Receita 17: Bolo de maçã e passas sem açúcar com modo de preparo',
  },
  {
    etiqueta: 'Receita 18 · Mesa de Natal',
    titulo: 'Pão natalino de frutas secas',
    detalhes: '2 h 40 min • 1 pão grande • Nível: Médio',
    src: '/assets/aistudio/receita_018_969794c2.png',
    alt: 'Página ilustrada da Receita 18: Pão natalino de frutas secas sem açúcar',
  },
  {
    etiqueta: 'Receita 19 · Favorito da Família',
    titulo: 'Bolo de chocolate sem açúcar',
    detalhes: '55 min • 10 fatias • Nível: Fácil',
    src: '/assets/aistudio/receita_019_ea13ab65.png',
    alt: 'Página ilustrada da Receita 19: Bolo de chocolate sem açúcar com ingredientes e conservação',
  },
];

const PASSOS_COMO_RECEBE = [
  {
    numero: 'Passo 1',
    texto: 'Você faz a compra de forma simples e segura no Pix ou cartão.',
    icone: <ShieldCheck className="h-9 w-9 text-[#14532D]" aria-hidden="true" />,
  },
  {
    numero: 'Passo 2',
    texto: 'Na hora que você paga, as receitas já chegam no seu WhatsApp e no seu e-mail.',
    icone: <MessageCircle className="h-9 w-9 text-[#14532D]" aria-hidden="true" />,
  },
  {
    numero: 'Passo 3',
    texto:
      'É só abrir no celular e começar a fazer. Sem instalar nada e sem cadastro complicado.',
    icone: <Smartphone className="h-9 w-9 text-[#B3121B]" aria-hidden="true" />,
  },
];

const PERGUNTAS_FREQUENTES = [
  {
    pergunta: 'Como vou receber as receitas?',
    resposta:
      'É bem simples! Assim que a compra é confirmada, você recebe tudo no seu WhatsApp e no seu e-mail, em poucos minutos. Não precisa instalar nenhum aplicativo nem criar conta. Se não chegar, é só chamar a gente pelo WhatsApp que ajudamos você.',
  },
  {
    pergunta: 'E se eu não souber mexer em tecnologia?',
    resposta:
      'Não tem problema! É só abrir a mensagem no celular, como você abre qualquer mensagem de WhatsApp. Se tiver dúvida, nosso suporte ajuda você passo a passo.',
  },
  {
    pergunta: 'Preciso de ingredientes difíceis de achar?',
    resposta:
      'Não! Todas as receitas foram pensadas com ingredientes comuns e acessíveis, que você encontra facilmente em qualquer mercado perto da sua casa.',
  },
  {
    pergunta: 'Consigo ver pelo celular?',
    resposta:
      'Sim. A coleção de receitas foi preparada com letras grandes e passo a passo bem organizado para você ler com conforto na tela do celular enquanto cozinha.',
  },
  {
    pergunta: 'Posso fazer se eu evito açúcar?',
    resposta:
      'Sim. Nenhuma receita leva açúcar branco, cristal, mascavo ou demerara. Se você tem alguma condição de saúde específica, converse sempre com seu médico ou nutricionista.',
  },
];

/* ============================================================================
   FUNÇÕES E COMPONENTES AUXILIARES
   ============================================================================ */

function resolverVideo(url: string): {
  tipo: 'youtube' | 'vimeo' | 'video' | 'preview';
  src: string;
} {
  const limpo = url.trim();
  if (!limpo) return { tipo: 'preview', src: '' };

  const ytMatch = limpo.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  if (ytMatch?.[1]) {
    return {
      tipo: 'youtube',
      src: `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0`,
    };
  }

  const vimeoMatch = limpo.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch?.[1]) {
    return {
      tipo: 'vimeo',
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`,
    };
  }

  return { tipo: 'video', src: limpo };
}

function ImagemSegura({
  src,
  alt,
  className = '',
  tituloFallback,
}: {
  src: string;
  alt: string;
  className?: string;
  tituloFallback: string;
}) {
  const [erro, setErro] = useState(false);

  if (erro) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#14532D] to-[#B3121B] p-6 text-center text-white ${className}`}
        role="img"
        aria-label={alt}
      >
        <Utensils className="mb-2 h-8 w-8 text-[#FDE047]" aria-hidden="true" />
        <span className="font-display text-lg font-bold">{tituloFallback}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setErro(true)}
      className={className}
    />
  );
}

function AvatarPerfil({
  foto,
  nome,
  iniciais,
  corAvatar,
}: {
  foto: string;
  nome: string;
  iniciais: string;
  corAvatar: string;
}) {
  const [erro, setErro] = useState(false);

  if (erro || !foto) {
    return (
      <div
        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-[#D4A017]/75 text-base font-extrabold ${corAvatar}`}
        aria-hidden="true"
      >
        {iniciais}
      </div>
    );
  }

  return (
    <img
      src={foto}
      alt={`Foto de perfil de ${nome}`}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setErro(true)}
      className="h-14 w-14 shrink-0 rounded-full border-2 border-[#D4A017]/80 object-cover object-top shadow-xs"
    />
  );
}

/**
 * Revelação suave ao rolar a página (respeita aparelhos simples / reduzir movimento)
 */
function BlocoRevelacao({
  children,
  simplificar = false,
  className = '',
}: {
  children: React.ReactNode;
  simplificar?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visivel, setVisivel] = useState(simplificar);

  useEffect(() => {
    if (simplificar) {
      setVisivel(true);
      return;
    }
    if (visivel) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisivel(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisivel(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [simplificar, visivel]);

  return (
    <div
      ref={ref}
      className={`transition-[transform,opacity] duration-500 ease-out ${
        visivel ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      } ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Cartão de Relógio para o contador regressivo (sem remontar o DOM a cada segundo)
 */
function CartaoRelogio3D({ valor, rotulo }: { valor: string; rotulo: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-xl border-2 border-[#D4A017] bg-gradient-to-b from-[#24201C] via-[#171310] to-[#0E0B09] shadow-[0_6px_14px_rgba(0,0,0,0.4)]">
        {/* Linha divisória central do relógio mecânico */}
        <span
          className="pointer-events-none absolute left-0 right-0 top-1/2 h-[1.5px] bg-black/60"
          aria-hidden="true"
        />
        <span className="font-mono text-3xl sm:text-4xl font-black text-[#FDE047] tabular-nums">
          {valor}
        </span>
      </div>
      <span className="mt-1.5 text-xs font-extrabold tracking-wider text-[#FFF8EC] uppercase">
        {rotulo}
      </span>
    </div>
  );
}

/**
 * Bloco repetível de CTA 3D com frase persuasiva + botão com shine/glow/3D + selos
 */
function BlocoChamadaCompra({
  frase,
  textoBotao,
  onClick,
  tema = 'claro',
  icone = 'seta',
}: {
  frase: string;
  textoBotao: string;
  onClick: () => void;
  tema?: 'claro' | 'escuro';
  icone?: 'seta' | 'carrinho';
}) {
  const corFrase = tema === 'escuro' ? 'text-[#FFF8EC]' : 'text-[#14532D]';
  const corSub = tema === 'escuro' ? 'text-[#FFF8EC]/90' : 'text-[#3D332B]';

  return (
    <div className="mx-auto mt-9 max-w-xl text-center">
      <p className={`mb-4 text-[18px] sm:text-xl font-extrabold leading-snug ${corFrase}`}>
        {frase}
      </p>
      <button
        type="button"
        onClick={onClick}
        className="group relative overflow-hidden animate-cta-pulse-soft inline-flex min-h-[64px] w-full items-center justify-center gap-3 rounded-2xl border-b-[5px] border-[#0A3A1C] bg-gradient-to-b from-[#1F9D55] via-[#15803D] to-[#0E5A2B] px-6 py-4 text-[18px] sm:text-xl font-black tracking-wide text-white shadow-[0_10px_24px_-4px_rgba(21,128,61,0.45)] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-[3px] active:border-b-[2px] cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#D4A017]"
      >
        <span
          className="animate-cta-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent"
          aria-hidden="true"
        />
        {icone === 'carrinho' && (
          <ShoppingCart className="relative z-10 h-6 w-6 shrink-0" aria-hidden="true" />
        )}
        <span className="relative z-10">{textoBotao}</span>
        <ArrowRight
          className="animate-arrow-nudge relative z-10 h-6 w-6 shrink-0"
          aria-hidden="true"
        />
      </button>

      <p className={`mt-3 text-sm sm:text-base font-bold ${corSub}`}>
        🔒 Pagamento seguro • Acesso imediato • Garantia de 7 dias
      </p>
      <SelosPagamento tema={tema} />
    </div>
  );
}

/* ============================================================================
   APLICAÇÃO PRINCIPAL
   ============================================================================ */

export default function App() {
  // Simplifica animações se o aparelho for fraco ou preferir movimento reduzido
  const [simplificarAnimacoes, setSimplificarAnimacoes] = useState(false);

  // Contador regressivo de 15 minutos (900 segundos)
  const [segundosRestantes, setSegundosRestantes] = useState(15 * 60);

  // Vídeo VSL
  const vslVideoRef = useRef<HTMLVideoElement | null>(null);
  const [videoAtivo, setVideoAtivo] = useState(false);
  const [videoCarregando, setVideoCarregando] = useState(false);
  const [videoSemSomAviso, setVideoSemSomAviso] = useState(false);
  const [videoErro, setVideoErro] = useState(false);
  const [slidePreviewVideo, setSlidePreviewVideo] = useState(0);

  // Carrossel 0: O que o cliente vai receber ao comprar
  const trilhaReceberRef = useRef<HTMLDivElement | null>(null);
  const [indiceReceber, setIndiceReceber] = useState(0);
  const [receitaAmpliada, setReceitaAmpliada] = useState<number | null>(null);

  // Carrossel 1: Depoimentos
  const trilhaDepoimentosRef = useRef<HTMLDivElement | null>(null);
  const [indiceDepoimento, setIndiceDepoimento] = useState(0);
  const [pausadoDepoimentos, setPausadoDepoimentos] = useState(false);
  const [cardsPorTela, setCardsPorTela] = useState(1);

  // Carrossel 2: Fotos das receitas prontas
  const trilhaFotosRef = useRef<HTMLDivElement | null>(null);
  const [indiceFoto, setIndiceFoto] = useState(0);

  // Pop-up de Upgrade (Card 1)
  const [modalUpgradeAberto, setModalUpgradeAberto] = useState(false);

  // Acordeão FAQ
  const [faqAberta, setFaqAberta] = useState<number | null>(0);

  // Barra fixa inferior no mobile após passar do topo
  const [mostrarStickyMobile, setMostrarStickyMobile] = useState(false);
  const topoHeroRef = useRef<HTMLElement | null>(null);

  // Toast ocasional de compra recente
  const [compraRecenteVisivel, setCompraRecenteVisivel] = useState(false);
  const [indiceCompraRecente, setIndiceCompraRecente] = useState(0);

  // Modais de Termos / Privacidade e aviso para links ainda não configurados
  const [modalLegal, setModalLegal] = useState<'termos' | 'privacidade' | null>(null);
  const [avisoCheckout, setAvisoCheckout] = useState<string | null>(null);

  // 0. Verifica preferência de reduzir movimento, economia de dados, aparelho modesto ou queda de FPS
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const checar = () => {
      const nav = navigator as Navigator & {
        deviceMemory?: number;
        connection?: { saveData?: boolean };
      };
      const cpuBaixa =
        typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 4;
      const memoriaBaixa =
        typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 4;
      const modoEconomia = Boolean(nav.connection?.saveData);

      setSimplificarAnimacoes(
        media.matches || cpuBaixa || memoriaBaixa || modoEconomia
      );
    };
    checar();
    media.addEventListener?.('change', checar);

    // Se o aparelho engasgar nos primeiros quadros, simplifica animações automaticamente
    let rafId = 0;
    let quadros = 0;
    let inicio = 0;
    const medirFluidez = (tempo: number) => {
      if (quadros === 0) inicio = tempo;
      quadros += 1;
      if (quadros < 18) {
        rafId = window.requestAnimationFrame(medirFluidez);
      } else {
        const mediaPorQuadro = (tempo - inicio) / 17;
        if (mediaPorQuadro > 45) {
          setSimplificarAnimacoes(true);
        }
      }
    };
    rafId = window.requestAnimationFrame(medirFluidez);

    return () => {
      media.removeEventListener?.('change', checar);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // 1. Timer regressivo de 15 minutos
  useEffect(() => {
    const intervalo = window.setInterval(() => {
      setSegundosRestantes((anterior) => (anterior > 0 ? anterior - 1 : 0));
    }, 1000);
    return () => window.clearInterval(intervalo);
  }, []);

  const minutos = String(Math.floor(segundosRestantes / 60)).padStart(2, '0');
  const segundos = String(segundosRestantes % 60).padStart(2, '0');

  // 2. Prévia interativa quando LINK_VIDEO_VSL está vazio
  useEffect(() => {
    if (!videoAtivo || LINK_VIDEO_VSL.trim() !== '') return;
    const timer = window.setInterval(() => {
      setSlidePreviewVideo((prev) => (prev + 1) % FOTOS_RECEITAS.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [videoAtivo]);

  // 3. Notificação ocasional de compra recente (aparece aos poucos, sem incomodar)
  useEffect(() => {
    if (COMPRAS_RECENTES.length === 0) return;

    let esconderTimer = 0;
    const iniciarCiclo = () => {
      setCompraRecenteVisivel(true);
      esconderTimer = window.setTimeout(() => {
        setCompraRecenteVisivel(false);
        setIndiceCompraRecente((prev) => (prev + 1) % COMPRAS_RECENTES.length);
      }, 4800);
    };

    const primeiroDisparo = window.setTimeout(iniciarCiclo, 7000);
    const intervaloCiclo = window.setInterval(iniciarCiclo, 22000);

    return () => {
      window.clearTimeout(primeiroDisparo);
      window.clearTimeout(esconderTimer);
      window.clearInterval(intervaloCiclo);
    };
  }, []);

  // 4. Detecta quantos cards aparecem no carrossel (1 celular, 2 tablet, 3 computador)
  useEffect(() => {
    const atualizarTamanho = () => {
      const w = window.innerWidth;
      if (w >= 1024) setCardsPorTela(3);
      else if (w >= 640) setCardsPorTela(2);
      else setCardsPorTela(1);
    };
    atualizarTamanho();
    window.addEventListener('resize', atualizarTamanho);
    return () => window.removeEventListener('resize', atualizarTamanho);
  }, []);

  const totalPosicoesDepoimentos = Math.max(1, DEPOIMENTOS.length - cardsPorTela + 1);

  const irParaDepoimento = useCallback(
    (indice: number) => {
      const trilha = trilhaDepoimentosRef.current;
      if (!trilha) return;
      const limite = Math.max(0, totalPosicoesDepoimentos - 1);
      const alvo = indice < 0 ? limite : indice > limite ? 0 : indice;
      const primeiroCard = trilha.firstElementChild as HTMLElement | null;
      const larguraPasso = primeiroCard ? primeiroCard.offsetWidth + 16 : trilha.clientWidth;
      trilha.scrollTo({
        left: alvo * larguraPasso,
        behavior: 'smooth',
      });
      setIndiceDepoimento(alvo);
    },
    [totalPosicoesDepoimentos]
  );

  const aoRolarDepoimentos = () => {
    const trilha = trilhaDepoimentosRef.current;
    if (!trilha) return;
    const primeiroCard = trilha.firstElementChild as HTMLElement | null;
    const larguraPasso = primeiroCard ? primeiroCard.offsetWidth + 16 : trilha.clientWidth;
    if (larguraPasso <= 0) return;
    const idx = Math.round(trilha.scrollLeft / larguraPasso);
    const limitado = Math.max(0, Math.min(idx, totalPosicoesDepoimentos - 1));
    setIndiceDepoimento(limitado);
  };

  // Rotação automática a cada 5 segundos
  useEffect(() => {
    if (pausadoDepoimentos) return;
    const timer = window.setInterval(() => {
      irParaDepoimento(indiceDepoimento + 1);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [pausadoDepoimentos, indiceDepoimento, irParaDepoimento]);

  const irParaReceber = (indice: number) => {
    const trilha = trilhaReceberRef.current;
    if (!trilha) return;
    const total = CONTEUDO_CARROSSEL_RECEBER.length;
    const alvo = indice < 0 ? total - 1 : indice >= total ? 0 : indice;
    const primeiroCard = trilha.firstElementChild as HTMLElement | null;
    const larguraPasso = primeiroCard ? primeiroCard.offsetWidth + 16 : trilha.clientWidth;
    trilha.scrollTo({
      left: alvo * larguraPasso,
      behavior: 'smooth',
    });
    setIndiceReceber(alvo);
  };

  const aoRolarReceber = () => {
    const trilha = trilhaReceberRef.current;
    if (!trilha) return;
    const primeiroCard = trilha.firstElementChild as HTMLElement | null;
    const larguraPasso = primeiroCard ? primeiroCard.offsetWidth + 16 : trilha.clientWidth;
    if (larguraPasso <= 0) return;
    const idx = Math.round(trilha.scrollLeft / larguraPasso);
    setIndiceReceber(Math.max(0, Math.min(idx, CONTEUDO_CARROSSEL_RECEBER.length - 1)));
  };

  const irParaFoto = (indice: number) => {
    const trilha = trilhaFotosRef.current;
    if (!trilha) return;
    const alvo =
      indice < 0 ? FOTOS_RECEITAS.length - 1 : indice >= FOTOS_RECEITAS.length ? 0 : indice;
    const primeiroCard = trilha.firstElementChild as HTMLElement | null;
    const larguraPasso = primeiroCard ? primeiroCard.offsetWidth + 16 : trilha.clientWidth;
    trilha.scrollTo({
      left: alvo * larguraPasso,
      behavior: 'smooth',
    });
    setIndiceFoto(alvo);
  };

  const aoRolarFotos = () => {
    const trilha = trilhaFotosRef.current;
    if (!trilha) return;
    const primeiroCard = trilha.firstElementChild as HTMLElement | null;
    const larguraPasso = primeiroCard ? primeiroCard.offsetWidth + 16 : trilha.clientWidth;
    if (larguraPasso <= 0) return;
    const idx = Math.round(trilha.scrollLeft / larguraPasso);
    setIndiceFoto(Math.max(0, Math.min(idx, FOTOS_RECEITAS.length - 1)));
  };

  // 5. Exibe barra sticky mobile após sair do topo
  useEffect(() => {
    const aoRolar = () => {
      if (!topoHeroRef.current) return;
      const rect = topoHeroRef.current.getBoundingClientRect();
      setMostrarStickyMobile(rect.bottom < 70);
    };
    window.addEventListener('scroll', aoRolar, { passive: true });
    aoRolar();
    return () => window.removeEventListener('scroll', aoRolar);
  }, []);

  // 6. Fecha pop-up com ESC e trava rolagem ao fundo
  useEffect(() => {
    const aberto =
      modalUpgradeAberto ||
      modalLegal !== null ||
      avisoCheckout !== null ||
      receitaAmpliada !== null;
    document.body.style.overflow = aberto ? 'hidden' : '';

    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalUpgradeAberto(false);
        setModalLegal(null);
        setAvisoCheckout(null);
        setReceitaAmpliada(null);
      }
    };
    window.addEventListener('keydown', aoTeclar);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', aoTeclar);
    };
  }, [modalUpgradeAberto, modalLegal, avisoCheckout, receitaAmpliada]);

  const rolarParaOfertas = () => {
    const secao = document.getElementById('ofertas');
    if (secao) {
      secao.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const obterUrlCheckoutComUtm = (url: string) => {
    if (!url || url.startsWith('#') || typeof window === 'undefined') return url;
    const win = window as Window & {
      __anexarUtmsCheckout?: (u: string) => string;
    };
    return typeof win.__anexarUtmsCheckout === 'function'
      ? win.__anexarUtmsCheckout(url)
      : url;
  };

  const aoClicarLinkPagamento = (
    e: React.MouseEvent<HTMLAnchorElement>,
    url: string,
    nomeVariavel: string,
    valorOferta: number
  ) => {
    if (!url || url.startsWith('#')) {
      e.preventDefault();
      setModalUpgradeAberto(false);
      setAvisoCheckout(nomeVariavel);
      return;
    }

    const urlComUtm = obterUrlCheckoutComUtm(url);
    e.currentTarget.href = urlComUtm;

    const win = window as Window & {
      fbq?: (...args: unknown[]) => void;
    };
    if (typeof win.fbq === 'function') {
      win.fbq('track', 'InitiateCheckout', {
        value: valorOferta,
        currency: 'BRL',
      });
    }
  };

  const videoResolvido = resolverVideo(LINK_VIDEO_VSL);
  const compraAtual = COMPRAS_RECENTES[indiceCompraRecente];

  const iniciarVideoVsl = () => {
    setVideoErro(false);
    setVideoAtivo(true);

    if (videoResolvido.tipo !== 'video') return;
    const videoEl = vslVideoRef.current;
    if (!videoEl) return;

    setVideoCarregando(true);
    setVideoSemSomAviso(false);

    if (videoEl.ended) {
      videoEl.currentTime = 0;
    }

    videoEl.muted = false;
    videoEl.volume = 1;

    const tentativa = videoEl.play();
    if (tentativa && typeof tentativa.catch === 'function') {
      tentativa
        .then(() => {
          setVideoCarregando(false);
        })
        .catch(async () => {
          // Alguns navegadores/iframes bloqueiam áudio na primeira tentativa; inicia mudo com botão grande de som
          try {
            videoEl.muted = true;
            await videoEl.play();
            setVideoCarregando(false);
            setVideoSemSomAviso(true);
          } catch {
            setVideoCarregando(false);
          }
        });
    } else {
      setVideoCarregando(false);
    }
  };

  const ativarSomVsl = () => {
    const videoEl = vslVideoRef.current;
    if (!videoEl) return;
    videoEl.muted = false;
    videoEl.volume = 1;
    setVideoSemSomAviso(false);
    if (videoEl.paused) {
      videoEl.play().catch(() => {});
    }
  };

  return (
    <div className="relative min-h-screen bg-[#FFF8EC] text-[#1F1915] pb-32 md:pb-0 overflow-x-hidden">
      {/* Neve em 2 camadas de profundidade */}
      <NeveSuave simplificar={simplificarAnimacoes} />

      {/* ====================================================================
          1. FAIXA DE URGÊNCIA FIXA NO TOPO + LUZINHAS DE NATAL
      ==================================================================== */}
      <div className="fixed top-0 left-0 right-0 z-40">
        <div
          className="bg-gradient-to-r from-[#8E0E15] via-[#B3121B] to-[#8E0E15] text-white shadow-md border-b border-[#D4A017]/60"
          role="region"
          aria-label="Oferta de Natal por tempo limitado"
        >
          <div className="mx-auto flex max-w-5xl items-center justify-center gap-2.5 px-3 py-2.5 text-sm sm:text-base font-bold">
            <span className="truncate">🎄 Oferta de Natal: só hoje por R$5,90</span>
            <span
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#5E080D] border border-[#D4A017]/75 px-2.5 py-0.5 font-mono text-sm sm:text-base font-extrabold text-[#FDE047] tabular-nums shrink-0"
              aria-label={`Oferta termina em ${minutos} minutos e ${segundos} segundos`}
            >
              <Clock className="h-4 w-4 text-[#FDE047]" aria-hidden="true" />
              {minutos}:{segundos}
            </span>
          </div>
        </div>
        <LuzinhasNatalTopo />
      </div>

      {/* ====================================================================
          2. TOPO + ÁRVORE 3D + VÍDEO (VSL) — FUNDO CREME (#FFF8EC)
      ==================================================================== */}
      <header
        ref={topoHeroRef}
        className="relative z-20 pt-20 pb-10 sm:pt-24 sm:pb-14"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          {/* Selo OFERTA DE NATAL animado */}
          <div className="mb-4 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#D4A017] bg-[#B3121B] px-4 py-1.5 text-sm font-extrabold tracking-wider text-white uppercase shadow-md">
              <span className="inline-block animate-pulse text-[#FDE047]" aria-hidden="true">
                ★
              </span>
              OFERTA DE NATAL · Preço especial só por hoje
            </span>
          </div>

          {/* Título + Árvore 3D (no celular menor acima do título; no desktop ao lado) */}
          <div className="flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-10 text-center lg:text-left">
            <div className="lg:order-2 shrink-0">
              <div className="lg:hidden">
                <ArvoreNatal3D tamanho="pequena" simplificar={simplificarAnimacoes} />
              </div>
              <div className="hidden lg:block">
                <ArvoreNatal3D tamanho="grande" simplificar={simplificarAnimacoes} />
              </div>
            </div>

            <div className="lg:order-1 max-w-2xl">
              <h1
                className="font-display font-extrabold tracking-tight text-[#14532D] leading-[1.15]"
                style={{
                  fontSize: 'clamp(1.75rem, 4.2vw, 2.65rem)',
                  textWrap: 'balance',
                }}
              >
                +30 Receitas Sem Açúcar para um Natal Delicioso e Saudável
              </h1>

              <p className="mt-4 text-[18px] sm:text-xl leading-relaxed text-[#2F2721]">
                Ceia, sobremesas e lanches de Natal que você faz em casa, sem açúcar e sem perder
                o sabor.
              </p>
            </div>
          </div>

          {/* Player de Vídeo VSL */}
          <div
            className={`mt-8 overflow-hidden rounded-2xl border-[3px] border-[#D4A017] bg-[#14532D] shadow-2xl ${
              videoResolvido.tipo === 'video'
                ? 'mx-auto max-w-[330px] sm:max-w-[360px]'
                : 'mx-auto max-w-3xl w-full'
            }`}
          >
            <div
              className={`relative w-full ${
                videoResolvido.tipo === 'video' ? 'aspect-[9/16]' : 'aspect-video'
              }`}
            >
              {videoResolvido.tipo === 'video' ? (
                <>
                  <video
                    ref={vslVideoRef}
                    src={videoResolvido.src}
                    poster={IMAGEM_CAPA_VIDEO}
                    preload="auto"
                    playsInline
                    controls={videoAtivo}
                    onWaiting={() => setVideoCarregando(true)}
                    onPlaying={() => {
                      setVideoCarregando(false);
                      setVideoErro(false);
                    }}
                    onCanPlay={() => setVideoCarregando(false)}
                    onVolumeChange={(e) => {
                      if (!e.currentTarget.muted && videoSemSomAviso) {
                        setVideoSemSomAviso(false);
                      }
                    }}
                    onEnded={() => {
                      setVideoAtivo(false);
                      setVideoSemSomAviso(false);
                    }}
                    onError={() => {
                      setVideoCarregando(false);
                      setVideoErro(true);
                    }}
                    className="h-full w-full object-cover bg-black"
                  />

                  {!videoAtivo && (
                    <button
                      type="button"
                      onClick={iniciarVideoVsl}
                      className="group absolute inset-0 z-10 flex h-full w-full cursor-pointer flex-col items-center justify-center bg-gradient-to-t from-black/75 via-black/25 to-black/15 px-4 text-center focus:outline-none focus-visible:ring-4 focus-visible:ring-[#D4A017]"
                      aria-label="Assistir vídeo de apresentação das receitas de Natal"
                    >
                      <span className="flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full bg-[#B3121B] text-white shadow-2xl ring-4 ring-[#FFF8EC] transition-transform duration-200 group-hover:scale-105">
                        <Play
                          className="ml-1.5 h-9 w-9 sm:h-10 sm:w-10 fill-white"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="mt-3 rounded-lg bg-black/80 px-4 py-1.5 text-base sm:text-lg font-bold text-white">
                        Toque para assistir com som 🔊
                      </span>
                    </button>
                  )}

                  {videoAtivo && videoSemSomAviso && (
                    <button
                      type="button"
                      onClick={ativarSomVsl}
                      className="absolute top-3 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-[#FDE047] bg-[#B3121B] px-4 py-2 text-sm sm:text-base font-extrabold text-white shadow-xl cursor-pointer hover:bg-[#8E0E15]"
                    >
                      🔇 Toque aqui para ligar o som 🔊
                    </button>
                  )}

                  {videoAtivo && videoCarregando && !videoErro && (
                    <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
                      <span className="rounded-xl bg-black/80 px-4 py-2 text-sm sm:text-base font-bold text-white shadow-lg">
                        Carregando vídeo...
                      </span>
                    </div>
                  )}

                  {videoErro && (
                    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-black/85 p-6 text-center text-white">
                      <p className="text-lg font-bold">
                        O vídeo demorou para responder.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          const el = vslVideoRef.current;
                          if (el) {
                            el.load();
                          }
                          iniciarVideoVsl();
                        }}
                        className="rounded-xl bg-[#15803D] px-5 py-3 text-base font-extrabold text-white shadow-md hover:bg-[#14532D] cursor-pointer"
                      >
                        Tentar reproduzir novamente
                      </button>
                    </div>
                  )}
                </>
              ) : !videoAtivo ? (
                <button
                  type="button"
                  onClick={iniciarVideoVsl}
                  className="group relative block h-full w-full cursor-pointer text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-[#D4A017]"
                  aria-label="Assistir vídeo de apresentação das receitas de Natal"
                >
                  <ImagemSegura
                    src={IMAGEM_CAPA_VIDEO}
                    alt="Mesa natalina iluminada com sobremesas e ceia sem açúcar"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    tituloFallback="Receitas Sem Açúcar para o Natal"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/15" />

                  <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
                    <span className="flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full bg-[#B3121B] text-white shadow-2xl ring-4 ring-[#FFF8EC] transition-transform duration-200 group-hover:scale-105">
                      <Play className="ml-1.5 h-9 w-9 sm:h-10 sm:w-10 fill-white" aria-hidden="true" />
                    </span>
                    <span className="mt-3 rounded-lg bg-black/80 px-4 py-1.5 text-base sm:text-lg font-bold text-white">
                      Toque para assistir com som 🔊
                    </span>
                  </div>
                </button>
              ) : videoResolvido.tipo === 'youtube' || videoResolvido.tipo === 'vimeo' ? (
                <iframe
                  src={videoResolvido.src}
                  title="Apresentação das Receitas Sem Açúcar para o Natal"
                  className="h-full w-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="relative h-full w-full bg-[#111]">
                  <ImagemSegura
                    src={FOTOS_RECEITAS[slidePreviewVideo].src}
                    alt={FOTOS_RECEITAS[slidePreviewVideo].alt}
                    className="h-full w-full object-cover"
                    tituloFallback={FOTOS_RECEITAS[slidePreviewVideo].titulo}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/20" />
                  <button
                    type="button"
                    onClick={() => setVideoAtivo(false)}
                    className="absolute top-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black cursor-pointer"
                    aria-label="Fechar prévia do vídeo"
                  >
                    <X className="h-6 w-6" />
                  </button>
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 text-left text-white">
                    <div>
                      <p className="text-sm font-bold text-[#FDE047]">
                        Exemplo {slidePreviewVideo + 1} de {FOTOS_RECEITAS.length}
                      </p>
                      <p className="font-display text-xl font-bold">
                        {FOTOS_RECEITAS[slidePreviewVideo].titulo}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* CTA 1: Logo depois do vídeo */}
          <BlocoChamadaCompra
            frase="Chega de ficar de fora da ceia. Garanta já as suas receitas."
            textoBotao="QUERO MINHAS RECEITAS POR R$5,90"
            onClick={rolarParaOfertas}
            tema="claro"
            icone="carrinho"
          />
        </div>
      </header>

      {/* ====================================================================
          FAIXA DE SELOS DE CONFIANÇA LOGO ABAIXO DO TOPO
      ==================================================================== */}
      <section
        aria-label="Selos de segurança e confiança"
        className="relative z-20 border-y-2 border-[#D4A017]/50 bg-white py-5 shadow-xs"
      >
        <div className="mx-auto grid max-w-5xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 px-4 sm:px-6 text-center">
          <div className="rounded-xl bg-[#FFF8EC] px-3 py-3 text-base sm:text-[17px] font-extrabold text-[#14532D] border border-[#D4A017]/35">
            🔒 Compra 100% segura
          </div>
          <div className="rounded-xl bg-[#FFF8EC] px-3 py-3 text-base sm:text-[17px] font-extrabold text-[#14532D] border border-[#D4A017]/35">
            ✅ Garantia de 7 dias
          </div>
          <div className="rounded-xl bg-[#FFF8EC] px-3 py-3 text-base sm:text-[17px] font-extrabold text-[#14532D] border border-[#D4A017]/35">
            📲 Entrega no WhatsApp e e-mail
          </div>
          <div className="rounded-xl bg-[#FFF8EC] px-3 py-3 text-base sm:text-[17px] font-extrabold text-[#B3121B] border border-[#D4A017]/35">
            ⭐ Nota {NOTA_AVALIACAO}
          </div>
        </div>
      </section>

      <main className="relative z-20">
        {/* ====================================================================
            3. O QUE VOCÊ VAI RECEBER — FUNDO VERDE PINHEIRO (#14532D)
        ==================================================================== */}
        <section
          id="o-que-recebe"
          className="relative border-b-4 border-[#D4A017]/60 bg-[#14532D] py-16 sm:py-20 text-white"
        >
          {/* Presentes 3D flutuando nas laterais no desktop */}
          {!simplificarAnimacoes && (
            <>
              <PresenteNatal3D
                cor="vermelho"
                className="hidden xl:block absolute top-16 left-10"
                atraso="0s"
              />
              <PresenteNatal3D
                cor="verde"
                className="hidden xl:block absolute bottom-20 right-10"
                atraso="1.5s"
              />
            </>
          )}

          <BlocoRevelacao simplificar={simplificarAnimacoes}>
            <div className="mx-auto max-w-5xl px-4 sm:px-6">
              <div className="mx-auto max-w-3xl">
                <div className="text-center">
                  <OrnamentoFolhagemLaco tema="escuro" />
                  <h2
                    className="font-display font-extrabold text-white"
                    style={{ fontSize: 'clamp(1.75rem, 3.8vw, 2.45rem)' }}
                  >
                    O que você vai receber 🎄
                  </h2>
                </div>

                <ul className="mt-8 space-y-4">
                  {ITENS_RECEBER.map((item) => (
                    <li
                      key={item.texto}
                      className="flex items-center gap-4 rounded-2xl border-2 border-[#D4A017]/60 bg-[#FFF8EC] px-5 py-4 text-[#1F1915] shadow-lg"
                    >
                      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white border border-[#E5D8BF] shadow-xs">
                        {item.icone}
                      </span>
                      <span className="text-[18px] sm:text-xl font-bold leading-snug text-[#14532D]">
                        {item.texto}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Carrossel 3D leve mostrando as páginas reais das receitas que a pessoa recebe na hora */}
              <div className="mt-10 rounded-3xl border-2 border-[#D4A017]/80 bg-[#0F4223] p-4 sm:p-7 shadow-xl">
                <div className="mx-auto max-w-2xl text-center">
                  <span className="inline-block rounded-full border border-[#FDE047]/80 bg-[#B3121B] px-4 py-1 text-xs sm:text-sm font-black tracking-wide text-white uppercase">
                    ⚡ Pagou, recebeu na hora!
                  </span>
                  <h3 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-white">
                    Veja por dentro o que você vai receber 👇
                  </h3>
                  <p className="mt-1.5 text-[17px] sm:text-[18px] text-[#FFF8EC]/95">
                    Receitas ilustradas, organizadas e fáceis de ler no celular.{' '}
                    <span className="font-bold text-[#FDE047]">
                      Deslize para o lado ou toque na receita para ampliar.
                    </span>
                  </p>
                </div>

                <div className="carrossel-3d-palco mt-6 flex items-center gap-2 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => irParaReceber(indiceReceber - 1)}
                    className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#D4A017] bg-white text-[#14532D] shadow-md hover:bg-[#FFF8EC] transition-colors cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FDE047]"
                    aria-label="Receita anterior do que você vai receber"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>

                  <div
                    ref={trilhaReceberRef}
                    onScroll={aoRolarReceber}
                    className="no-scrollbar flex flex-1 snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth py-3 px-1 sm:px-2"
                  >
                    {CONTEUDO_CARROSSEL_RECEBER.map((item, idx) => {
                      const pos3d = simplificarAnimacoes
                        ? undefined
                        : idx === indiceReceber
                          ? 'centro'
                          : idx < indiceReceber
                            ? 'esq'
                            : 'dir';

                      return (
                        <article
                          key={item.titulo}
                          data-pos={pos3d}
                          className={`cartao-receita-3d w-[86%] sm:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)] shrink-0 snap-center overflow-hidden rounded-2xl border-2 bg-[#FFF8EC] text-[#1F1915] shadow-lg flex flex-col ${
                            idx === indiceReceber
                              ? 'border-[#FDE047]'
                              : 'border-[#D4A017]/65'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => setReceitaAmpliada(idx)}
                            className="group relative block w-full overflow-hidden bg-[#FDF7EA] text-left cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FDE047]"
                            aria-label={`Ampliar ${item.titulo}`}
                          >
                            <div className="aspect-[3/4] w-full overflow-hidden p-1.5">
                              <ImagemSegura
                                src={item.src}
                                alt={item.alt}
                                className="h-full w-full rounded-xl object-contain"
                                tituloFallback={item.titulo}
                              />
                            </div>
                            <span className="absolute top-3 left-3 rounded-lg bg-[#14532D] px-2.5 py-1 text-xs font-extrabold tracking-wide text-[#FDE047] uppercase shadow-sm">
                              {item.etiqueta}
                            </span>
                            <span className="absolute bottom-3 right-3 rounded-lg bg-black/75 px-2.5 py-1 text-xs font-bold text-white shadow-sm">
                              🔍 Toque para ampliar
                            </span>
                          </button>

                          <div className="flex flex-1 flex-col justify-between border-t border-[#E6D7BE] p-4">
                            <div>
                              <h4 className="font-display text-xl font-extrabold text-[#14532D] leading-snug">
                                {item.titulo}
                              </h4>
                              <p className="mt-1 text-sm font-bold text-[#5C5147]">
                                {item.detalhes}
                              </p>
                            </div>
                            <p className="mt-2.5 inline-flex items-center gap-1.5 text-sm font-extrabold text-[#B3121B]">
                              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                              <span>Recebe na hora que pagar</span>
                            </p>
                          </div>
                        </article>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => irParaReceber(indiceReceber + 1)}
                    className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#D4A017] bg-white text-[#14532D] shadow-md hover:bg-[#FFF8EC] transition-colors cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FDE047]"
                    aria-label="Próxima receita do que você vai receber"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </div>

                {/* Controles mobile (setas grandes + bolinhas) e bolinhas no desktop */}
                <div className="mt-4 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => irParaReceber(indiceReceber - 1)}
                    className="flex sm:hidden h-11 w-11 items-center justify-center rounded-full border-2 border-[#D4A017] bg-white text-[#14532D] shadow-sm active:scale-95 cursor-pointer"
                    aria-label="Receita anterior"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>

                  <div className="flex items-center justify-center gap-2">
                    {CONTEUDO_CARROSSEL_RECEBER.map((item, idx) => (
                      <button
                        key={item.titulo}
                        type="button"
                        onClick={() => irParaReceber(idx)}
                        aria-label={`Ver ${item.titulo}`}
                        className={`h-3 rounded-full transition-all cursor-pointer ${
                          indiceReceber === idx
                            ? 'w-8 bg-[#FDE047]'
                            : 'w-3 bg-white/40 hover:bg-white/75'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => irParaReceber(indiceReceber + 1)}
                    className="flex sm:hidden h-11 w-11 items-center justify-center rounded-full border-2 border-[#D4A017] bg-white text-[#14532D] shadow-sm active:scale-95 cursor-pointer"
                    aria-label="Próxima receita"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </div>
              </div>

              {/* CTA 2: Depois da lista e do carrossel do que a pessoa recebe */}
              <BlocoChamadaCompra
                frase="Pagou, recebeu na hora no seu WhatsApp e e-mail para usar ainda hoje."
                textoBotao="QUERO RECEBER NA HORA POR R$5,90"
                onClick={rolarParaOfertas}
                tema="escuro"
                icone="seta"
              />
            </div>
          </BlocoRevelacao>
        </section>

        {/* ====================================================================
            NOVA SEÇÃO: COMO VOCÊ RECEBE — FUNDO CREME (#FFF8EC)
        ==================================================================== */}
        <section id="como-recebe" className="relative py-16 sm:py-20 border-b-2 border-[#D4A017]/35">
          <BlocoRevelacao simplificar={simplificarAnimacoes}>
            <div className="mx-auto max-w-4xl px-4 sm:px-6">
              <div className="text-center">
                <OrnamentoFolhagemLaco tema="claro" />
                <h2
                  className="font-display font-extrabold text-[#14532D]"
                  style={{ fontSize: 'clamp(1.75rem, 3.8vw, 2.45rem)' }}
                >
                  Receber é muito fácil 📲
                </h2>
                <p className="mt-2 text-[18px] sm:text-xl font-semibold text-[#3D332B]">
                  Não precisa esperar nada: você recebe na hora que pagar!
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
                {PASSOS_COMO_RECEBE.map((passo) => (
                  <div
                    key={passo.numero}
                    className="flex flex-col items-center rounded-2xl border-2 border-[#D4A017]/55 bg-white p-6 text-center shadow-md"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#D4A017] bg-[#FFF8EC] shadow-xs">
                      {passo.icone}
                    </div>
                    <p className="mt-4 text-base font-extrabold uppercase tracking-wide text-[#B3121B]">
                      {passo.numero}
                    </p>
                    <p className="mt-2 text-[18px] leading-relaxed font-semibold text-[#1F1915]">
                      {passo.texto}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3 rounded-2xl border-2 border-[#14532D] bg-[#14532D] px-5 py-4 text-center text-white shadow-md">
                <div className="flex items-center gap-2 shrink-0">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#14532D]">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#B3121B]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
                <p className="text-[18px] sm:text-xl font-extrabold text-[#FFF8EC]">
                  Pagou, recebeu na hora no seu WhatsApp e no seu e-mail. Sem complicação.
                </p>
              </div>
            </div>
          </BlocoRevelacao>
        </section>

        {/* ====================================================================
            4. PROVA SOCIAL EM CARROSSEL — FUNDO CREME SUAVE (#F8EFE0)
        ==================================================================== */}
        <section id="depoimentos" className="relative bg-[#F8EFE0] py-16 sm:py-20">
          {!simplificarAnimacoes && (
            <PresenteNatal3D
              cor="vermelho"
              className="hidden xl:block absolute top-24 right-8"
              atraso="0.7s"
            />
          )}

          <BlocoRevelacao simplificar={simplificarAnimacoes}>
            <div className="mx-auto max-w-5xl px-4 sm:px-6">
              <div className="text-center">
                <OrnamentoFolhagemLaco tema="claro" />
                <h2
                  className="font-display font-extrabold text-[#B3121B]"
                  style={{ fontSize: 'clamp(1.75rem, 3.8vw, 2.45rem)' }}
                >
                  Veja o que estão dizendo 💬
                </h2>
              </div>

              {/* Carrossel 1: Depoimentos */}
              <div
                className="relative mt-8"
                onMouseEnter={() => setPausadoDepoimentos(true)}
                onMouseLeave={() => setPausadoDepoimentos(false)}
                onTouchStart={() => setPausadoDepoimentos(true)}
              >
                <div className="flex items-center gap-2 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setPausadoDepoimentos(true);
                      irParaDepoimento(indiceDepoimento - 1);
                    }}
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#D4A017] bg-white text-[#14532D] shadow-md hover:bg-[#FFF8EC] transition-colors cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#14532D]"
                    aria-label="Depoimento anterior"
                  >
                    <ChevronLeft className="h-7 w-7" />
                  </button>

                  <div
                    ref={trilhaDepoimentosRef}
                    onScroll={aoRolarDepoimentos}
                    onPointerDown={() => setPausadoDepoimentos(true)}
                    className="no-scrollbar flex flex-1 snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth py-3"
                  >
                    {DEPOIMENTOS.map((dep) => {
                      const ehWhats = dep.plataforma === 'whatsapp';
                      const horarioMatch = dep.origem.match(/(\d{2}:\d{2})/);
                      const horario = horarioMatch ? horarioMatch[1] : '19:45';

                      return (
                        <article
                          key={dep.nome}
                          className="w-full sm:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)] shrink-0 snap-center flex flex-col overflow-hidden rounded-2xl border-2 border-[#D4A017]/65 bg-white shadow-[0_14px_30px_-8px_rgba(31,25,21,0.2)] transition-transform duration-300 hover:-translate-y-1"
                        >
                          {ehWhats ? (
                            <div className="flex h-full flex-col">
                              <div className="flex items-center justify-between gap-2 bg-[#075E54] px-3.5 py-3 text-white">
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <ArrowLeft className="h-5 w-5 shrink-0 text-white/90" aria-hidden="true" />
                                  <AvatarPerfil
                                    foto={dep.foto}
                                    nome={dep.nome}
                                    iniciais={dep.iniciais}
                                    corAvatar={dep.corAvatar}
                                  />
                                  <div className="min-w-0">
                                    <p className="truncate text-[17px] font-bold leading-tight text-white">
                                      {dep.nome}
                                    </p>
                                    <p className="truncate text-xs font-medium text-[#D9FDD3]">
                                      online hoje às {horario}
                                    </p>
                                  </div>
                                </div>
                                <div className="flex items-center gap-3 shrink-0 text-white/85" aria-hidden="true">
                                  <Video className="h-4 w-4" />
                                  <Phone className="h-4 w-4" />
                                </div>
                              </div>

                              <div className="bg-whatsapp-doodle flex flex-1 flex-col justify-between gap-3 p-4">
                                <div className="mx-auto rounded-md bg-white/85 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-[#54656F] uppercase shadow-2xs">
                                  Hoje · WhatsApp
                                </div>

                                <div className="relative mr-3 rounded-2xl rounded-tl-none bg-white px-4 py-3.5 shadow-sm">
                                  <div className="mb-2 flex items-center gap-0.5" aria-label="5 de 5 estrelas">
                                    {[1, 2, 3, 4, 5].map((estrela) => (
                                      <Star
                                        key={estrela}
                                        className="h-4 w-4 fill-[#D4A017] text-[#D4A017]"
                                        aria-hidden="true"
                                      />
                                    ))}
                                  </div>
                                  <p className="text-[18px] leading-relaxed text-[#111B21]">
                                    {dep.texto}
                                  </p>
                                  <div className="mt-1.5 flex items-center justify-end gap-1 text-xs font-medium text-[#667781]">
                                    <span>{horario}</span>
                                    <span className="font-bold text-[#34B7F1]" aria-hidden="true">
                                      ✓✓
                                    </span>
                                  </div>
                                </div>

                                <div className="ml-auto flex items-center gap-2 rounded-2xl rounded-tr-none bg-[#D9FDD3] px-3.5 py-2 text-sm font-semibold text-[#111B21] shadow-2xs">
                                  <span>Que alegria saber! Bom Natal 🎄</span>
                                  <span className="text-[11px] text-[#54656F]">{horario}</span>
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div className="flex h-full flex-col bg-white">
                              <div className="flex items-center justify-between gap-2 border-b border-[#EFEFEF] bg-white px-3.5 py-3 text-[#1F1915]">
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <ArrowLeft className="h-5 w-5 shrink-0 text-[#262626]" aria-hidden="true" />
                                  <div className="rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] p-[2.5px] shrink-0">
                                    <div className="rounded-full bg-white p-[1.5px]">
                                      <AvatarPerfil
                                        foto={dep.foto}
                                        nome={dep.nome}
                                        iniciais={dep.iniciais}
                                        corAvatar={dep.corAvatar}
                                      />
                                    </div>
                                  </div>
                                  <div className="min-w-0">
                                    <p className="truncate text-[17px] font-bold leading-tight text-[#262626]">
                                      {dep.nome}
                                    </p>
                                    <p className="truncate text-xs font-medium text-[#737373]">
                                      {dep.origem.replace(' · Instagram', '')} · Direct
                                    </p>
                                  </div>
                                </div>
                                <div className="flex items-center gap-3 shrink-0 text-[#262626]" aria-hidden="true">
                                  <Phone className="h-4 w-4" />
                                  <Video className="h-4 w-4" />
                                </div>
                              </div>

                              <div className="flex flex-1 flex-col justify-between gap-3 bg-[#FAFAFA] p-4">
                                <p className="text-center text-xs font-semibold text-[#8E8E8E]">
                                  Instagram Direct · Hoje
                                </p>

                                <div className="flex items-end gap-2">
                                  <img
                                    src={dep.foto}
                                    alt=""
                                    aria-hidden="true"
                                    loading="lazy"
                                    decoding="async"
                                    referrerPolicy="no-referrer"
                                    className="h-7 w-7 shrink-0 rounded-full object-cover object-top border border-[#E5E5E5]"
                                  />
                                  <div className="relative rounded-2xl rounded-bl-xs bg-[#EFEFEF] px-4 py-3.5 text-[#111111]">
                                    <div className="mb-2 flex items-center gap-0.5" aria-label="5 de 5 estrelas">
                                      {[1, 2, 3, 4, 5].map((estrela) => (
                                        <Star
                                          key={estrela}
                                          className="h-4 w-4 fill-[#D4A017] text-[#D4A017]"
                                          aria-hidden="true"
                                        />
                                      ))}
                                    </div>
                                    <p className="text-[18px] leading-relaxed text-[#111111]">
                                      {dep.texto}
                                    </p>
                                    <span
                                      className="absolute -bottom-2.5 right-3 rounded-full border border-[#E5E5E5] bg-white px-2 py-0.5 text-xs shadow-xs"
                                      aria-hidden="true"
                                    >
                                      ❤️
                                    </span>
                                  </div>
                                </div>

                                <div className="mt-1 flex flex-col items-end">
                                  <div className="rounded-2xl rounded-br-xs bg-gradient-to-r from-[#6D28D9] to-[#2563EB] px-3.5 py-2 text-sm font-semibold text-white shadow-2xs">
                                    Obrigado pelo carinho! Boas festas ✨
                                  </div>
                                  <span className="mt-1 text-[11px] font-medium text-[#737373]">
                                    Visto agora
                                  </span>
                                </div>
                              </div>
                            </div>
                          )}
                        </article>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setPausadoDepoimentos(true);
                      irParaDepoimento(indiceDepoimento + 1);
                    }}
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#D4A017] bg-white text-[#14532D] shadow-md hover:bg-[#FFF8EC] transition-colors cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#14532D]"
                    aria-label="Próximo depoimento"
                  >
                    <ChevronRight className="h-7 w-7" />
                  </button>
                </div>

                <div
                  className="mt-4 flex items-center justify-center gap-2.5"
                  role="tablist"
                  aria-label="Escolha um depoimento"
                >
                  {Array.from({ length: totalPosicoesDepoimentos }).map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setPausadoDepoimentos(true);
                        irParaDepoimento(idx);
                      }}
                      aria-label={`Ver depoimento ${idx + 1}`}
                      aria-selected={indiceDepoimento === idx}
                      className={`h-3.5 rounded-full transition-all cursor-pointer ${
                        indiceDepoimento === idx
                          ? 'w-8 bg-[#B3121B]'
                          : 'w-3.5 bg-[#D4A017]/50 hover:bg-[#D4A017]'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <p className="mt-6 text-center text-[18px] sm:text-xl font-extrabold text-[#14532D] tabular-nums">
                ⭐ Nota {NOTA_AVALIACAO} • {TOTAL_PESSOAS} pessoas já fizeram as receitas
              </p>

              {/* Segundo Carrossel Menor: Fotos das receitas prontas */}
              <div className="mx-auto mt-10 max-w-3xl">
                <h3 className="text-center font-display text-2xl font-bold text-[#14532D]">
                  Veja algumas receitas prontas ⭐
                </h3>

                <div className="mt-5 flex items-center gap-2 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => irParaFoto(indiceFoto - 1)}
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#D4A017] bg-white text-[#B3121B] shadow-sm hover:bg-[#FFF8EC] transition-colors cursor-pointer"
                    aria-label="Foto anterior de receita"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>

                  <div
                    ref={trilhaFotosRef}
                    onScroll={aoRolarFotos}
                    className="no-scrollbar flex flex-1 snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth py-1"
                  >
                    {FOTOS_RECEITAS.map((foto) => (
                      <figure
                        key={foto.titulo}
                        className="w-full sm:w-[calc(50%-8px)] shrink-0 snap-center overflow-hidden rounded-2xl border-2 border-[#D4A017]/55 bg-white shadow-md"
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden">
                          <ImagemSegura
                            src={foto.src}
                            alt={foto.alt}
                            className="h-full w-full object-cover"
                            tituloFallback={foto.titulo}
                          />
                        </div>
                        <figcaption className="px-4 py-3 text-center">
                          <p className="font-display text-[18px] font-bold text-[#14532D]">
                            {foto.titulo}
                          </p>
                        </figcaption>
                      </figure>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => irParaFoto(indiceFoto + 1)}
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#D4A017] bg-white text-[#B3121B] shadow-sm hover:bg-[#FFF8EC] transition-colors cursor-pointer"
                    aria-label="Próxima foto de receita"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </div>

                <div className="mt-3 flex items-center justify-center gap-2">
                  {FOTOS_RECEITAS.map((foto, idx) => (
                    <button
                      key={foto.titulo}
                      type="button"
                      onClick={() => irParaFoto(idx)}
                      aria-label={`Ver foto ${foto.titulo}`}
                      className={`h-3 rounded-full transition-all cursor-pointer ${
                        indiceFoto === idx
                          ? 'w-7 bg-[#14532D]'
                          : 'w-3 bg-[#D4A017]/50 hover:bg-[#D4A017]'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* CTA 3: Depois dos depoimentos */}
              <BlocoChamadaCompra
                frase="Milhares de famílias já aprovaram. Agora é a sua vez de ter um Natal delicioso."
                textoBotao="QUERO GARANTIR MINHAS RECEITAS"
                onClick={rolarParaOfertas}
                tema="claro"
                icone="carrinho"
              />
            </div>
          </BlocoRevelacao>
        </section>

        {/* ====================================================================
            5. OFERTAS + RELÓGIO 3D — FUNDO VERMELHO NATALINO ESCURO (#8A0E15)
        ==================================================================== */}
        <section
          id="ofertas"
          className="relative border-y-4 border-[#D4A017]/75 bg-gradient-to-b from-[#7C0C13] via-[#8A0E15] to-[#6E090F] py-16 sm:py-20 scroll-mt-16"
        >
          {!simplificarAnimacoes && (
            <>
              <PresenteNatal3D
                cor="verde"
                className="hidden xl:block absolute top-24 left-8"
                atraso="0.4s"
              />
              <PresenteNatal3D
                cor="vermelho"
                className="hidden xl:block absolute bottom-20 right-8"
                atraso="1.2s"
              />
            </>
          )}

          <BlocoRevelacao simplificar={simplificarAnimacoes}>
            <div className="mx-auto max-w-4xl px-4 sm:px-6">
              <div className="text-center text-white">
                <OrnamentoFolhagemLaco tema="escuro" />

                <span className="inline-block rounded-full border border-[#FDE047] bg-[#5E080D] px-4 py-1 text-sm font-extrabold tracking-wider text-[#FDE047] uppercase mb-3">
                  🎄 OFERTA DE NATAL · Preço especial só por hoje
                </span>

                <h2
                  className="font-display font-extrabold text-white"
                  style={{ fontSize: 'clamp(1.75rem, 3.8vw, 2.45rem)' }}
                >
                  Garanta sua coleção de Natal 🔔
                </h2>
                <p className="mt-2 text-[18px] sm:text-xl text-[#FFF8EC]">
                  Você recebe tudo no seu WhatsApp e no seu e-mail <strong>na hora que pagar</strong>.
                </p>

                {/* Relógio Contador com cartões */}
                <div className="mt-6 flex flex-col items-center">
                  <p className="mb-3 text-base font-bold text-[#FDE047]">
                    Esta condição especial termina em:
                  </p>
                  <div className="flex items-center justify-center gap-3">
                    <CartaoRelogio3D valor={minutos} rotulo="Minutos" />
                    <span className="mb-5 text-3xl font-black text-[#FDE047]" aria-hidden="true">
                      :
                    </span>
                    <CartaoRelogio3D valor={segundos} rotulo="Segundos" />
                  </div>
                </div>
              </div>

              {/* OFERTA ÚNICA: R$5,90 (abre o Pop-up de Upgrade de R$10,90) */}
              <div className="mx-auto mt-10 max-w-xl">
                <div className="card-oferta-elevacao hover:border-[#FDE047] relative flex flex-col justify-between rounded-2xl border-[3px] border-[#D4A017] bg-[#FFF8EC] p-6 sm:p-8 text-[#1F1915] shadow-[0_16px_32px_rgba(0,0,0,0.28)]">
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#FFF8EC] bg-gradient-to-r from-[#B47B0E] via-[#D4A017] to-[#EAB308] px-4 py-1.5 text-sm sm:text-base font-black text-[#1F1915] uppercase shadow-md whitespace-nowrap">
                      🎄 OFERTA DE HOJE • ACESSO NA HORA
                    </span>
                  </div>

                  <div>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span className="text-sm font-extrabold uppercase tracking-wider text-[#14532D]">
                        Coleção Especial de Natal
                      </span>
                      <span className="rounded-lg bg-[#B3121B] px-3 py-1 text-sm font-black text-white shadow-xs">
                        -70% HOJE
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#14532D]">
                      Receitas de Natal Sem Açúcar
                    </h3>

                    <ul className="mt-5 space-y-3 text-[18px] text-[#1F1915]">
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-1 h-6 w-6 shrink-0 text-[#14532D]"
                          aria-hidden="true"
                        />
                        <span className="font-bold">+30 receitas sem açúcar para o Natal</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-1 h-6 w-6 shrink-0 text-[#14532D]"
                          aria-hidden="true"
                        />
                        <span>Ceia, sobremesas, bolos e lanches festivos</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-1 h-6 w-6 shrink-0 text-[#14532D]"
                          aria-hidden="true"
                        />
                        <span className="font-extrabold text-[#14532D]">
                          Recebe na hora que pagar no seu WhatsApp e e-mail
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-1 h-6 w-6 shrink-0 text-[#14532D]"
                          aria-hidden="true"
                        />
                        <span>Passo a passo simples, com letras grandes no celular</span>
                      </li>
                    </ul>
                  </div>

                  <div className="mt-7 border-t-2 border-[#E6D7BE] pt-6">
                    <div className="flex flex-wrap items-center gap-2 text-[18px]">
                      <span className="font-bold text-[#B3121B] line-through tabular-nums">
                        De R$19,90
                      </span>
                      <span className="font-bold text-[#5C5147]">por apenas</span>
                    </div>

                    <div className="mt-1 flex flex-wrap items-baseline gap-3">
                      <p className="font-display text-5xl font-black text-[#14532D] tabular-nums">
                        R$5,90
                      </p>
                      <span className="rounded-lg bg-[#D4A017]/20 px-2.5 py-1 text-base font-extrabold text-[#8A5B00]">
                        Menos que um cafezinho ☕
                      </span>
                    </div>

                    {/* Botão da oferta única de R$5,90: abre o Pop-up de Upgrade de R$10,90 */}
                    <button
                      type="button"
                      onClick={() => setModalUpgradeAberto(true)}
                      className="group relative overflow-hidden animate-cta-pulse-soft mt-6 flex min-h-[64px] w-full items-center justify-center gap-2.5 rounded-2xl border-b-[5px] border-[#0A3A1C] bg-gradient-to-b from-[#1F9D55] via-[#15803D] to-[#0E5A2B] px-5 py-4 text-[18px] sm:text-xl font-black text-white shadow-[0_10px_24px_-4px_rgba(21,128,61,0.45)] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-[3px] active:border-b-[2px] cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#D4A017]"
                    >
                      <span
                        className="animate-cta-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                        aria-hidden="true"
                      />
                      <span className="relative z-10">👉 QUERO POR APENAS R$5,90</span>
                      <ArrowRight
                        className="animate-arrow-nudge relative z-10 h-6 w-6 shrink-0"
                        aria-hidden="true"
                      />
                    </button>

                    <p className="mt-3 text-center text-sm sm:text-base font-extrabold text-[#B3121B]">
                      ⚡ Pagou, recebeu na hora no WhatsApp e no e-mail
                    </p>
                    <p className="mt-1 text-center text-sm sm:text-base font-bold text-[#14532D]">
                      🔒 Pagamento seguro • Acesso imediato • Garantia de 7 dias
                    </p>
                    <SelosPagamento tema="claro" />
                  </div>
                </div>
              </div>
            </div>
          </BlocoRevelacao>
        </section>

        {/* ====================================================================
            7. GARANTIA — FUNDO CREME (#FFF8EC)
        ==================================================================== */}
        <section id="garantia" className="py-14 sm:py-18">
          <BlocoRevelacao simplificar={simplificarAnimacoes}>
            <div className="mx-auto max-w-3xl px-4 sm:px-6">
              <div className="flex flex-col sm:flex-row items-center gap-6 rounded-2xl border-2 border-[#D4A017] bg-white p-6 sm:p-8 text-center sm:text-left shadow-lg">
                <SeloGarantiaNatal className="h-24 w-24 shrink-0" />
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#14532D]">
                    Sua compra está 100% protegida
                  </h2>
                  <p className="mt-2 text-[18px] sm:text-xl leading-relaxed text-[#1F1915]">
                    Garantia de 7 dias. Se você não gostar, devolvemos todo o seu dinheiro.
                  </p>
                  <p className="mt-2 text-[18px] font-bold text-[#14532D]">
                    Suporte fácil pelo WhatsApp, se precisar de ajuda.
                  </p>
                </div>
              </div>
            </div>
          </BlocoRevelacao>
        </section>

        {/* ====================================================================
            8. PERGUNTAS FREQUENTES — FUNDO VERDE PINHEIRO (#14532D)
        ==================================================================== */}
        <section
          id="faq"
          className="border-t-4 border-[#D4A017]/60 bg-[#14532D] py-16 sm:py-20"
        >
          <BlocoRevelacao simplificar={simplificarAnimacoes}>
            <div className="mx-auto max-w-3xl px-4 sm:px-6">
              <div className="text-center text-white">
                <OrnamentoFolhagemLaco tema="escuro" />
                <h2
                  className="font-display font-extrabold text-white"
                  style={{ fontSize: 'clamp(1.75rem, 3.8vw, 2.45rem)' }}
                >
                  Perguntas Frequentes ⭐
                </h2>
              </div>

              <div className="mt-8 space-y-4">
                {PERGUNTAS_FREQUENTES.map((item, indice) => {
                  const aberta = faqAberta === indice;
                  return (
                    <div
                      key={item.pergunta}
                      className="overflow-hidden rounded-2xl border-2 border-[#D4A017]/60 bg-white shadow-md"
                    >
                      <button
                        type="button"
                        onClick={() => setFaqAberta(aberta ? null : indice)}
                        aria-expanded={aberta}
                        className="flex w-full min-h-[60px] items-center justify-between gap-4 px-5 py-4 text-left text-[18px] sm:text-xl font-bold text-[#14532D] hover:bg-[#FFF8EC] transition-colors cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#D4A017]"
                      >
                        <span>{item.pergunta}</span>
                        <ChevronDown
                          className={`h-6 w-6 shrink-0 text-[#B3121B] transition-transform duration-200 ${
                            aberta ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {aberta && (
                        <div className="border-t border-[#E6D7BE] bg-[#FFF8EC] px-5 py-4 text-[18px] leading-relaxed text-[#1F1915]">
                          {item.resposta}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* CTA 5: Depois do FAQ */}
              <BlocoChamadaCompra
                frase="Não deixe para a última hora. Aproveite o preço de hoje antes que acabe."
                textoBotao="QUERO MINHAS RECEITAS AGORA"
                onClick={rolarParaOfertas}
                tema="escuro"
                icone="carrinho"
              />
            </div>
          </BlocoRevelacao>
        </section>

        {/* ====================================================================
            CHAMADA FINAL ANTES DO RODAPÉ — FUNDO CREME (#FFF8EC)
        ==================================================================== */}
        <section className="bg-[#FFF8EC] py-14 sm:py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
            <OrnamentoFolhagemLaco tema="claro" />
            <h2
              className="font-display font-extrabold text-[#B3121B]"
              style={{ fontSize: 'clamp(1.65rem, 3.6vw, 2.25rem)' }}
            >
              Seu Natal mais doce, leve e em família começa agora 🎄
            </h2>

            {/* CTA 6: Fim da página */}
            <BlocoChamadaCompra
              frase="Garanta agora suas receitas sem açúcar e celebre um Natal sem culpa."
              textoBotao="👉 QUERO POR APENAS R$5,90"
              onClick={() => setModalUpgradeAberto(true)}
              tema="claro"
              icone="seta"
            />
          </div>
        </section>
      </main>

      {/* ====================================================================
          9. RODAPÉ — FUNDO VERMELHO ESCURO (#7F0D14)
      ==================================================================== */}
      <footer className="border-t-2 border-[#D4A017]/50 bg-[#7F0D14] py-10 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center space-y-4">
          <p className="font-display text-xl font-bold text-[#FFF8EC]">
            Receitas Sem Açúcar para o Natal 🎄
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-base font-medium">
            <button
              type="button"
              onClick={() => setModalLegal('termos')}
              className="underline underline-offset-4 hover:text-[#FDE047] cursor-pointer py-1 px-2"
            >
              Termos de Uso
            </button>
            <span aria-hidden="true" className="text-white/50">
              •
            </span>
            <button
              type="button"
              onClick={() => setModalLegal('privacidade')}
              className="underline underline-offset-4 hover:text-[#FDE047] cursor-pointer py-1 px-2"
            >
              Política de Privacidade
            </button>
          </div>

          <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#FFF8EC]/90">
            Este material é informativo e não substitui a orientação de médico ou nutricionista.
          </p>

          <p className="text-sm text-[#FFF8EC]/75">
            © {new Date().getFullYear()} Receitas Sem Açúcar para o Natal. Todos os direitos
            reservados.
          </p>
        </div>
      </footer>

      {/* ====================================================================
          NOTIFICAÇÃO OCASIONAL DE COMPRA RECENTE (CANTO DA TELA NO DESKTOP)
      ==================================================================== */}
      {compraRecenteVisivel && compraAtual && (
        <div
          className="animate-modal-enter fixed bottom-5 left-5 z-30 hidden md:flex items-center gap-3 rounded-2xl border-2 border-[#D4A017] bg-white px-4 py-3 shadow-2xl max-w-xs"
          role="status"
          aria-live="polite"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#14532D] text-white font-bold">
            🎁
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-extrabold text-[#14532D] leading-snug">
              {compraAtual.nome} de {compraAtual.cidade} acabou de comprar
            </p>
            <p className="text-xs font-semibold text-[#5C5147]">{compraAtual.tempo}</p>
          </div>
          <button
            type="button"
            onClick={() => setCompraRecenteVisivel(false)}
            className="text-[#5C5147] hover:text-[#1F1915] p-1 cursor-pointer"
            aria-label="Fechar aviso"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* ====================================================================
          BOTÃO DE COMPRA FIXO NO RODAPÉ DO CELULAR
      ==================================================================== */}
      {mostrarStickyMobile && (
        <div className="fixed bottom-0 left-0 right-0 z-30 border-t-2 border-[#D4A017] bg-[#FFF8EC]/95 px-3 pt-2.5 pb-2 shadow-[0_-6px_24px_rgba(0,0,0,0.2)] md:hidden">
          <button
            type="button"
            onClick={rolarParaOfertas}
            className="group relative overflow-hidden animate-cta-pulse-soft flex min-h-[64px] w-full items-center justify-center gap-2 rounded-2xl border-b-[4px] border-[#0A3A1C] bg-gradient-to-b from-[#1F9D55] via-[#15803D] to-[#0E5A2B] px-4 py-3 text-[18px] font-black text-white shadow-md active:translate-y-[2px] cursor-pointer"
          >
            <span
              className="animate-cta-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent"
              aria-hidden="true"
            />
            <ShoppingCart className="relative z-10 h-5 w-5 shrink-0" aria-hidden="true" />
            <span className="relative z-10">COMPRAR AGORA • R$5,90</span>
            <ArrowRight
              className="animate-arrow-nudge relative z-10 h-5 w-5 shrink-0"
              aria-hidden="true"
            />
          </button>
          <p className="mt-1.5 text-center text-xs font-bold text-[#14532D]">
            🔒 Pagamento seguro • WhatsApp e e-mail • Garantia 7 dias
          </p>
        </div>
      )}

      {/* ====================================================================
          6. POP-UP DE UPGRADE (ABRE AO CLICAR NO BOTÃO DO CARD 1)
      ==================================================================== */}
      {modalUpgradeAberto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="titulo-popup-upgrade"
          onClick={() => setModalUpgradeAberto(false)}
        >
          <div
            className="animate-modal-enter relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-2xl border-[3px] border-[#D4A017] bg-[#FFF8EC] p-6 sm:p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModalUpgradeAberto(false)}
              className="absolute top-3 right-3 flex h-12 w-12 items-center justify-center rounded-full bg-white border border-[#D4A017]/60 text-[#1F1915] shadow-xs hover:bg-[#B3121B] hover:text-white transition-colors cursor-pointer"
              aria-label="Fechar janela"
            >
              <X className="h-7 w-7" />
            </button>

            <div className="text-center">
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#B3121B]/12 text-[#B3121B]">
                <Gift className="h-8 w-8" aria-hidden="true" />
              </div>

              <h3
                id="titulo-popup-upgrade"
                className="font-display text-2xl sm:text-3xl font-extrabold text-[#B3121B] px-6"
              >
                ESPERE! Antes de continuar 🎁
              </h3>

              <p className="mt-3 text-[18px] leading-relaxed text-[#1F1915]">
                Em vez de 30 receitas, leve{' '}
                <strong className="text-[#14532D]">50 receitas + um bônus especial</strong> por
                apenas <strong className="text-[#14532D]">R$10,90</strong>.
              </p>

              {/* Preço com desconto destacado */}
              <div className="mt-4 rounded-2xl border-2 border-[#D4A017] bg-white px-4 py-3">
                <div className="flex items-center justify-center gap-2 text-[18px]">
                  <span className="font-bold text-[#B3121B] line-through tabular-nums">
                    De R$29,90
                  </span>
                  <span className="rounded bg-[#B3121B] px-2 py-0.5 text-xs font-black text-white">
                    -64%
                  </span>
                </div>
                <p className="mt-1 font-display text-4xl font-black text-[#14532D] tabular-nums">
                  R$10,90
                </p>
              </div>

              {/* Lista de itens */}
              <ul className="mt-4 space-y-2.5 text-left text-[18px] text-[#1F1915]">
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-1 h-5 w-5 shrink-0 text-[#14532D]"
                    strokeWidth={3}
                    aria-hidden="true"
                  />
                  <span>
                    <strong>50 receitas sem açúcar para o Natal</strong>
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-1 h-5 w-5 shrink-0 text-[#14532D]"
                    strokeWidth={3}
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Bônus especial:</strong> {NOME_DO_BONUS}
                  </span>
                </li>
              </ul>

              {/* Botão principal grande, 3D, com shine e verde vibrante */}
              <a
                href={obterUrlCheckoutComUtm(LINK_CHECKOUT_10_90)}
                onClick={(e) =>
                  aoClicarLinkPagamento(e, LINK_CHECKOUT_10_90, 'LINK_CHECKOUT_10_90', 10.9)
                }
                className="group relative overflow-hidden animate-cta-pulse-soft mt-5 flex min-h-[64px] w-full items-center justify-center gap-2 rounded-2xl border-b-[5px] border-[#0A3A1C] bg-gradient-to-b from-[#1F9D55] via-[#15803D] to-[#0E5A2B] px-4 py-3.5 text-center text-[18px] font-black leading-snug text-white shadow-[0_10px_24px_-4px_rgba(21,128,61,0.45)] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-[3px] active:border-b-[2px] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#D4A017]"
              >
                <span
                  className="animate-cta-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                  aria-hidden="true"
                />
                <span className="relative z-10">
                  ✅ SIM! QUERO 50 RECEITAS + BÔNUS POR R$10,90
                </span>
                <ArrowRight
                  className="animate-arrow-nudge relative z-10 h-5 w-5 shrink-0"
                  aria-hidden="true"
                />
              </a>

              <p className="mt-2.5 text-center text-base font-extrabold text-[#B3121B]">
                ⚡ Pagou, recebeu na hora no WhatsApp e no e-mail
              </p>
              <p className="mt-1 text-center text-sm font-semibold text-[#3D332B]">
                🔒 Pagamento seguro • Acesso imediato • Garantia de 7 dias
              </p>
              <SelosPagamento tema="claro" />

              {/* Link discreto e bem legível embaixo */}
              <div className="mt-3">
                <a
                  href={obterUrlCheckoutComUtm(LINK_CHECKOUT_5_90)}
                  onClick={(e) =>
                    aoClicarLinkPagamento(e, LINK_CHECKOUT_5_90, 'LINK_CHECKOUT_5_90', 5.9)
                  }
                  className="inline-block py-2 text-base font-medium text-[#4A3F36] underline underline-offset-4 hover:text-[#1F1915]"
                >
                  Não, quero apenas as 30 receitas por R$5,90
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          MODAL DE TERMOS DE USO / POLÍTICA DE PRIVACIDADE
      ==================================================================== */}
      {modalLegal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setModalLegal(null)}
        >
          <div
            className="animate-modal-enter relative w-full max-w-lg rounded-2xl border-2 border-[#D4A017] bg-[#FFF8EC] p-6 sm:p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModalLegal(null)}
              className="absolute top-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-white border border-[#D4A017]/50 text-[#1F1915] hover:bg-[#B3121B] hover:text-white cursor-pointer"
              aria-label="Fechar janela"
            >
              <X className="h-6 w-6" />
            </button>

            <h3 className="font-display text-2xl font-bold text-[#14532D] pr-10">
              {modalLegal === 'termos' ? 'Termos de Uso' : 'Política de Privacidade'}
            </h3>
            <div className="mt-4 space-y-3 text-[18px] leading-relaxed text-[#1F1915]">
              {modalLegal === 'termos' ? (
                <>
                  <p>
                    Ao comprar a coleção digital “Receitas Sem Açúcar para o Natal”, você recebe
                    acesso imediato pelo seu WhatsApp e pelo seu e-mail para uso pessoal em casa.
                  </p>
                  <p>
                    Você tem garantia de 7 dias corridos após a compra para pedir todo o seu
                    dinheiro de volta, caso não goste do material.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Respeitamos a sua privacidade. Seu nome, seu WhatsApp e seu e-mail são usados
                    apenas para confirmar a compra e enviar suas receitas de Natal.
                  </p>
                  <p>Nunca vendemos ou compartilhamos seus dados com terceiros.</p>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          AVISO AMIGÁVEL PARA CONFIGURAR LINKS DE PAGAMENTO
      ==================================================================== */}
      {avisoCheckout && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setAvisoCheckout(null)}
        >
          <div
            className="animate-modal-enter relative w-full max-w-md rounded-2xl border-2 border-[#D4A017] bg-white p-6 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setAvisoCheckout(null)}
              className="absolute top-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#FFF8EC] text-[#1F1915] hover:bg-[#B3121B] hover:text-white cursor-pointer"
              aria-label="Fechar aviso"
            >
              <X className="h-6 w-6" />
            </button>
            <h3 className="font-display text-2xl font-bold text-[#14532D] pr-8 pl-8">
              Configure o link de pagamento
            </h3>
            <p className="mt-3 text-[18px] leading-relaxed text-[#1F1915]">
              Substitua a variável{' '}
              <code className="rounded bg-[#FFF8EC] px-2 py-0.5 font-mono text-base text-[#B3121B]">
                {avisoCheckout}
              </code>{' '}
              no topo do arquivo <code className="font-mono text-base">src/App.tsx</code> pelo
              link da sua página de pagamento.
            </p>
            <button
              type="button"
              onClick={() => setAvisoCheckout(null)}
              className="mt-5 inline-flex min-h-[60px] w-full items-center justify-center rounded-2xl bg-[#14532D] px-6 py-3 text-[18px] font-bold text-white hover:bg-[#0F3F22] cursor-pointer"
            >
              Entendi
            </button>
          </div>
        </div>
      )}

      {/* ====================================================================
          MODAL PARA AMPLIAR A RECEITA DO CARROSSEL (LEITURA FÁCIL NO CELULAR)
      ==================================================================== */}
      {receitaAmpliada !== null && CONTEUDO_CARROSSEL_RECEBER[receitaAmpliada] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label={CONTEUDO_CARROSSEL_RECEBER[receitaAmpliada].titulo}
          onClick={() => setReceitaAmpliada(null)}
        >
          <div
            className="animate-modal-enter relative flex max-h-[94vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border-2 border-[#D4A017] bg-[#FFF8EC] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#E6D7BE] bg-white px-4 py-3">
              <div className="min-w-0">
                <p className="text-xs font-extrabold uppercase tracking-wide text-[#B3121B]">
                  {CONTEUDO_CARROSSEL_RECEBER[receitaAmpliada].etiqueta}
                </p>
                <h3 className="truncate font-display text-lg sm:text-xl font-extrabold text-[#14532D]">
                  {CONTEUDO_CARROSSEL_RECEBER[receitaAmpliada].titulo}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setReceitaAmpliada(null)}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D4A017]/60 bg-[#FFF8EC] text-[#1F1915] hover:bg-[#B3121B] hover:text-white cursor-pointer"
                aria-label="Fechar receita ampliada"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto bg-[#FDF7EA] p-2 sm:p-4">
              <img
                src={CONTEUDO_CARROSSEL_RECEBER[receitaAmpliada].src}
                alt={CONTEUDO_CARROSSEL_RECEBER[receitaAmpliada].alt}
                className="mx-auto w-full max-w-md rounded-xl object-contain shadow-sm"
              />
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[#E6D7BE] bg-white px-4 py-3">
              <button
                type="button"
                onClick={() =>
                  setReceitaAmpliada((prev) =>
                    prev === null
                      ? 0
                      : prev <= 0
                        ? CONTEUDO_CARROSSEL_RECEBER.length - 1
                        : prev - 1
                  )
                }
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#D4A017] bg-[#FFF8EC] px-3.5 py-2 text-sm font-bold text-[#14532D] hover:bg-[#F5E9D3] cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
                <span>Anterior</span>
              </button>

              <span className="text-sm font-bold text-[#5C5147] tabular-nums">
                {receitaAmpliada + 1} / {CONTEUDO_CARROSSEL_RECEBER.length}
              </span>

              <button
                type="button"
                onClick={() =>
                  setReceitaAmpliada((prev) =>
                    prev === null
                      ? 0
                      : prev >= CONTEUDO_CARROSSEL_RECEBER.length - 1
                        ? 0
                        : prev + 1
                  )
                }
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#D4A017] bg-[#FFF8EC] px-3.5 py-2 text-sm font-bold text-[#14532D] hover:bg-[#F5E9D3] cursor-pointer"
              >
                <span>Próxima</span>
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
