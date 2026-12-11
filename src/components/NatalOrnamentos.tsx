import React from 'react';

/* ============================================================================
   ILUSTRAÇÕES E ANIMAÇÕES CSS LEVES DE NATAL (OTIMIZADAS PARA CELULAR)
   ============================================================================ */

/**
 * Faixa decorativa de luzinhas de Natal piscando suavemente no topo
 */
export function LuzinhasNatalTopo() {
  const luzes = [
    { cor: '#FDE047', grupo: 'a' },
    { cor: '#EF4444', grupo: 'b' },
    { cor: '#4ADE80', grupo: 'a' },
    { cor: '#FFFBEB', grupo: 'b' },
    { cor: '#FBBF24', grupo: 'a' },
    { cor: '#EF4444', grupo: 'b' },
    { cor: '#4ADE80', grupo: 'a' },
    { cor: '#FDE047', grupo: 'b' },
    { cor: '#FFFBEB', grupo: 'a' },
    { cor: '#EF4444', grupo: 'b' },
    { cor: '#4ADE80', grupo: 'a' },
    { cor: '#FBBF24', grupo: 'b' },
  ];

  return (
    <div
      className="pointer-events-none relative h-4 w-full overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#14532D]/75" />
      <div className="mx-auto flex max-w-6xl items-start justify-around px-2">
        {luzes.map((luz, idx) => (
          <div key={idx} className="flex flex-col items-center">
            <span className="h-1 w-1.5 rounded-b-xs bg-[#14532D]" />
            <span
              className={`h-2.5 w-2 rounded-full ${
                luz.grupo === 'a' ? 'animate-twinkle-a' : 'animate-twinkle-b'
              }`}
              style={{ backgroundColor: luz.cor }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Neve ultraleve em CSS puro (apenas pequenos pontos leves sem SVG pesado)
 */
export function NeveSuave({ simplificar = false }: { simplificar?: boolean }) {
  if (simplificar) return null;

  const flocos = [
    { left: '8%', duracao: '13s', atraso: '-2s', tamanho: 8, opacidade: 'bg-[#D4A017]/35' },
    { left: '22%', duracao: '17s', atraso: '-6s', tamanho: 5, opacidade: 'bg-[#D4A017]/25' },
    { left: '38%', duracao: '14s', atraso: '-9s', tamanho: 7, opacidade: 'bg-[#D4A017]/30' },
    { left: '56%', duracao: '18s', atraso: '-3s', tamanho: 5, opacidade: 'bg-[#D4A017]/25' },
    { left: '74%', duracao: '13.5s', atraso: '-7s', tamanho: 8, opacidade: 'bg-[#D4A017]/35' },
    { left: '90%', duracao: '16s', atraso: '-4s', tamanho: 6, opacidade: 'bg-[#D4A017]/25' },
  ];

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      {flocos.map((floco, idx) => (
        <span
          key={idx}
          className={`animate-snow-light absolute -top-4 rounded-full ${floco.opacidade}`}
          style={{
            left: floco.left,
            width: `${floco.tamanho}px`,
            height: `${floco.tamanho}px`,
            animationDuration: floco.duracao,
            animationDelay: floco.atraso,
          }}
        />
      ))}
    </div>
  );
}

/**
 * Árvore de Natal com visual de profundidade em SVG único leve e balanço suave CSS
 */
export function ArvoreNatal3D({
  tamanho = 'grande',
  simplificar = false,
}: {
  tamanho?: 'pequena' | 'grande';
  simplificar?: boolean;
}) {
  const dimensao = tamanho === 'pequena' ? 'h-28 w-24' : 'h-44 w-36';

  return (
    <div
      className={`relative mx-auto flex items-center justify-center select-none ${dimensao} ${
        simplificar ? '' : 'animate-tree-sway'
      }`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 150" className="h-full w-full" fill="none">
        {/* Sombra suave na base */}
        <ellipse cx="60" cy="143" rx="28" ry="5" fill="#14532D" opacity="0.18" />
        {/* Estrela dourada no topo */}
        <path
          d="M60 4L63.5 13L73 13.5L65.5 19.5L68 28.5L60 23.5L52 28.5L54.5 19.5L47 13.5L56.5 13L60 4Z"
          fill="#FDE047"
          stroke="#B45309"
          strokeWidth="1.2"
        />
        {/* Camadas do pinheiro com sombreado lateral para dar volume leve */}
        <path d="M60 22L84 56H36L60 22Z" fill="#166534" />
        <path d="M60 22L84 56H60V22Z" fill="#14532D" opacity="0.45" />
        <path d="M60 44L94 86H26L60 44Z" fill="#15803D" />
        <path d="M60 44L94 86H60V44Z" fill="#14532D" opacity="0.45" />
        <path d="M60 70L106 122H14L60 70Z" fill="#14532D" />
        <path d="M60 70L106 122H60V70Z" fill="#0F3F22" opacity="0.45" />
        {/* Fita dourada */}
        <path
          d="M44 48C54 54 68 54 78 48M34 78C50 86 72 86 88 78M24 110C48 120 76 120 98 110"
          stroke="#FDE047"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.9"
        />
        {/* Bolas vermelhas e douradas piscando suavemente */}
        <circle cx="54" cy="43" r="4.5" fill="#DC2626" stroke="#FCA5A5" strokeWidth="1" />
        <circle
          cx="67"
          cy="51"
          r="4"
          fill="#FDE047"
          stroke="#FFFBEB"
          strokeWidth="1"
          className={simplificar ? '' : 'animate-twinkle-a'}
        />
        <circle
          cx="44"
          cy="74"
          r="5"
          fill="#FDE047"
          stroke="#FFFBEB"
          strokeWidth="1"
          className={simplificar ? '' : 'animate-twinkle-b'}
        />
        <circle cx="72" cy="70" r="5" fill="#DC2626" stroke="#FCA5A5" strokeWidth="1" />
        <circle
          cx="58"
          cy="84"
          r="4.2"
          fill="#EF4444"
          stroke="#FEF08A"
          strokeWidth="1"
          className={simplificar ? '' : 'animate-twinkle-a'}
        />
        <circle cx="35" cy="108" r="5.5" fill="#DC2626" stroke="#FCA5A5" strokeWidth="1" />
        <circle
          cx="62"
          cy="104"
          r="5.5"
          fill="#FDE047"
          stroke="#FFFBEB"
          strokeWidth="1"
          className={simplificar ? '' : 'animate-twinkle-b'}
        />
        <circle cx="85" cy="111" r="5" fill="#DC2626" stroke="#FCA5A5" strokeWidth="1" />
        {/* Tronco */}
        <rect x="51" y="122" width="18" height="20" rx="3" fill="#78350F" />
      </svg>
    </div>
  );
}

/**
 * Presente flutuando suavemente nas laterais das seções (sem filtro drop-shadow pesado)
 */
export function PresenteNatal3D({
  cor = 'vermelho',
  className = '',
  atraso = '0s',
}: {
  cor?: 'vermelho' | 'verde';
  className?: string;
  atraso?: string;
}) {
  const corCaixa = cor === 'vermelho' ? '#B3121B' : '#14532D';
  const corTampa = cor === 'vermelho' ? '#DC2626' : '#166534';

  return (
    <div
      className={`pointer-events-none select-none animate-gift-float ${className}`}
      style={{ animationDelay: atraso }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 80 86" className="h-20 w-20" fill="none">
        <path
          d="M40 20C31 8 18 10 21 20C23 26 33 24 40 20Z"
          fill="#FDE047"
          stroke="#B45309"
          strokeWidth="1.5"
        />
        <path
          d="M40 20C49 8 62 10 59 20C57 26 47 24 40 20Z"
          fill="#FDE047"
          stroke="#B45309"
          strokeWidth="1.5"
        />
        <rect x="10" y="21" width="60" height="14" rx="4" fill={corTampa} />
        <rect x="14" y="35" width="52" height="42" rx="5" fill={corCaixa} />
        <rect x="35" y="21" width="10" height="56" fill="#D4A017" />
        <rect x="14" y="51" width="52" height="8" fill="#D4A017" />
        <rect x="14" y="35" width="8" height="42" rx="3" fill="#FFFFFF" opacity="0.14" />
      </svg>
    </div>
  );
}

/**
 * Borda decorativa de folhagem de Natal com laço vermelho para títulos de seção
 */
export function OrnamentoFolhagemLaco({
  tema = 'claro',
}: {
  tema?: 'claro' | 'escuro';
}) {
  const corFolha = tema === 'escuro' ? '#4ADE80' : '#14532D';
  const corLinha = tema === 'escuro' ? 'rgba(212,160,23,0.55)' : 'rgba(212,160,23,0.75)';

  return (
    <div className="mx-auto mb-3 flex items-center justify-center gap-3" aria-hidden="true">
      <span className="h-[2px] w-12 sm:w-20 rounded-full" style={{ backgroundColor: corLinha }} />
      <svg viewBox="0 0 96 36" className="h-8 w-24 shrink-0" fill="none">
        <path
          d="M36 18C27 10 16 11 10 17C16 23 27 24 36 18Z"
          fill={corFolha}
          opacity="0.92"
        />
        <path
          d="M32 22C24 23 16 28 14 33C22 32 29 28 32 22Z"
          fill={corFolha}
          opacity="0.75"
        />
        <path
          d="M60 18C69 10 80 11 86 17C80 23 69 24 60 18Z"
          fill={corFolha}
          opacity="0.92"
        />
        <path
          d="M64 22C72 23 80 28 82 33C74 32 67 28 64 22Z"
          fill={corFolha}
          opacity="0.75"
        />
        <path d="M45 20L36 33L43 31L47 22Z" fill="#B3121B" />
        <path d="M51 20L60 33L53 31L49 22Z" fill="#B3121B" />
        <path
          d="M48 18C41 11 33 11 33 18C33 25 41 24 48 18Z"
          fill="#DC2626"
          stroke="#991B1B"
          strokeWidth="1.2"
        />
        <path
          d="M48 18C55 11 63 11 63 18C63 25 55 24 48 18Z"
          fill="#DC2626"
          stroke="#991B1B"
          strokeWidth="1.2"
        />
        <circle cx="48" cy="18" r="4.5" fill="#D4A017" stroke="#991B1B" strokeWidth="1.2" />
      </svg>
      <span className="h-[2px] w-12 sm:w-20 rounded-full" style={{ backgroundColor: corLinha }} />
    </div>
  );
}

/**
 * Ícones natalinos dos 5 benefícios
 */
export function IconePinheiroDecorado({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path d="M20 4L29 16H24L32 26H25L34 34H6L15 26H8L16 16H11L20 4Z" fill="#14532D" />
      <rect x="17" y="34" width="6" height="4" rx="1" fill="#78350F" />
      <circle cx="20" cy="4" r="2.3" fill="#D4A017" />
      <circle cx="17" cy="18" r="1.8" fill="#EF4444" />
      <circle cx="23" cy="22" r="1.8" fill="#FDE047" />
      <circle cx="15" cy="29" r="1.8" fill="#FDE047" />
      <circle cx="25" cy="30" r="1.8" fill="#EF4444" />
    </svg>
  );
}

export function IconeBolaNatal({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path d="M20 3V8" stroke="#D4A017" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="16" y="7" width="8" height="4" rx="1" fill="#D4A017" />
      <circle cx="20" cy="23" r="13" fill="#B3121B" />
      <path d="M9 21C14 24 26 24 31 21" stroke="#FDE047" strokeWidth="2" strokeLinecap="round" />
      <circle cx="20" cy="28" r="2" fill="#FFF8EC" />
      <circle cx="14" cy="17" r="1.8" fill="#FFF8EC" opacity="0.8" />
    </svg>
  );
}

export function IconeBengalaDoce({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M14 14C14 9 18 6 22 6C26 6 29 9 29 13.5V33"
        stroke="#FFFFFF"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M14 14C14 9 18 6 22 6C26 6 29 9 29 13.5V33"
        stroke="#B3121B"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray="4 5"
      />
      <path
        d="M14 14C14 9 18 6 22 6C26 6 29 9 29 13.5V33"
        stroke="#991B1B"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.25"
      />
    </svg>
  );
}

export function IconeMeiaNatal({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M14 9H28V22C28 28 24 33 17 34C12 34.5 9 31.5 9 27.5C9 24.5 11.5 22.5 14 22V9Z"
        fill="#B3121B"
      />
      <rect x="12" y="6" width="18" height="6" rx="3" fill="#FFFFFF" stroke="#E5DDD0" />
      <path d="M14 22.5C15 26 17 29 15 34" stroke="#D4A017" strokeWidth="2" opacity="0.7" />
    </svg>
  );
}

export function IconeGorroPapaiNoel({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path d="M8 27C10 15 19 8 29 11C31 12 33 16 33 20L29 27H8Z" fill="#B3121B" />
      <rect x="6" y="25" width="25" height="7" rx="3.5" fill="#FFFFFF" stroke="#E5DDD0" />
      <circle cx="33" cy="20" r="4" fill="#FFFFFF" stroke="#E5DDD0" />
    </svg>
  );
}

/**
 * Selo dourado de Garantia de 7 dias
 */
export function SeloGarantiaNatal({ className = 'h-24 w-24' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
      <circle cx="50" cy="50" r="45" fill="#FFF8EC" stroke="#D4A017" strokeWidth="4" />
      <circle
        cx="50"
        cy="50"
        r="38"
        fill="#14532D"
        stroke="#D4A017"
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      <text
        x="50"
        y="46"
        textAnchor="middle"
        fill="#FDE047"
        fontSize="26"
        fontWeight="800"
        fontFamily="Georgia, serif"
      >
        7
      </text>
      <text
        x="50"
        y="64"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="11"
        fontWeight="700"
        letterSpacing="1.2"
      >
        DIAS
      </text>
      <text
        x="50"
        y="76"
        textAnchor="middle"
        fill="#FDE68A"
        fontSize="7.5"
        fontWeight="700"
        letterSpacing="0.8"
      >
        GARANTIA
      </text>
    </svg>
  );
}

/**
 * Ícone do Pix + Cartão de Crédito para exibir perto dos botões de compra
 */
export function SelosPagamento({ tema = 'claro' }: { tema?: 'claro' | 'escuro' }) {
  const textoCor = tema === 'escuro' ? 'text-[#FFF8EC]/90' : 'text-[#3D332B]';
  const fundoBadge =
    tema === 'escuro'
      ? 'bg-white/12 border-white/25 text-white'
      : 'bg-white border-[#D4A017]/50 text-[#1F1915]';

  return (
    <div
      className={`mt-2.5 flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm font-bold ${textoCor}`}
    >
      <span
        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 ${fundoBadge}`}
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#00BDAE]" fill="currentColor" aria-hidden="true">
          <path d="M12 2L17.6 7.6L15.8 9.4L12 5.6L8.2 9.4L6.4 7.6L12 2ZM2 12L7.6 6.4L9.4 8.2L5.6 12L9.4 15.8L7.6 17.6L2 12ZM12 22L6.4 16.4L8.2 14.6L12 18.4L15.8 14.6L17.6 16.4L12 22ZM22 12L16.4 17.6L14.6 15.8L18.4 12L14.6 8.2L16.4 6.4L22 12Z" />
        </svg>
        Pix na hora
      </span>
      <span
        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 ${fundoBadge}`}
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#D4A017]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="2" y="5" width="20" height="14" rx="2" />
          <path d="M2 10h20" />
        </svg>
        Cartão
      </span>
    </div>
  );
}
