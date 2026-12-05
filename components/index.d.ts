/** Botão de ação. */
export interface BotaoProps { variante?: 'padrao' | 'principal' | 'perigo' | 'fantasma' | 'link' | 'icone'; href?: string; disabled?: boolean; onClick?: (e: any) => void; children?: any; className?: string; }
/** Selo de estado em pílula. */
export interface SeloProps { tom?: 'neutro' | 'ok' | 'pendente' | 'risco' | 'off'; children: any; }
/** Cartão de conteúdo. */
export interface CartaoProps { titulo?: string; info?: string; acao?: any; children?: any; className?: string; }
/** Campo com rótulo; com opcoes vira select. */
export interface CampoProps { rotulo: string; ajuda?: string; erro?: string; opcoes?: (string | { valor: string; rotulo: string })[]; type?: string; value?: string; defaultValue?: string; onChange?: (e: any) => void; placeholder?: string; }
export interface AbaItem { rotulo: string; href?: string; ativo?: boolean; onClick?: (e: any) => void; }
/** Navegação entre vistas. */
export interface AbasProps { itens: AbaItem[]; estilo?: 'abas' | 'barra' | 'segmentado' | 'atalhos' | 'sub'; rotulo?: string; }
/** Faixa de aviso. */
export interface AvisoProps { tipo?: 'info' | 'pendente' | 'erro'; children: any; }
/** Barra de progresso. valor de 0 a 1. */
export interface BarraProps { valor: number; risco?: boolean; rotulo?: string; largura?: number | string; }
/** Rótulo e número de destaque. */
export interface IndicadorProps { rotulo: string; valor: string; tom?: 'positivo' | 'negativo'; barra?: number; detalhe?: string; }
export interface TabelaColuna { chave: string; rotulo: string; num?: boolean; }
/** Tabela de dados. */
export interface TabelaProps { colunas: TabelaColuna[]; linhas: Array<Record<string, any> & { secao?: string; resultado?: boolean }>; }
/** Número formatado em pt-BR. */
export interface ValorProps { valor: number; tipo?: 'moeda' | 'percentual' | 'multiplo'; oculto?: boolean; sinal?: boolean; }
export interface MenuItem { rotulo: string; href?: string; icone?: string; ativo?: boolean; }
/** Menu lateral com logo, itens e usuário. */
export interface MenuLateralProps { logo: string; logoEscuro?: string; produto?: string; inicio?: string; itens: MenuItem[]; usuario?: string; sair?: any; }
/** Janela sobre a página (dialog nativo). Esc, o fundo escurecido e o botão Fechar chamam aoFechar. */
export interface JanelaProps { aberta: boolean; titulo: string; aoFechar: () => void; children?: any; embutida?: boolean; }
export declare function formatarMoeda(v: number): string;
export declare function formatarPercentual(v: number, casas?: number): string;
export declare function formatarMultiplo(v: number, casas?: number): string;
