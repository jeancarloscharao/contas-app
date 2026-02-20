export interface Lancamento {
  id: string;
  descricao: string;
  valor: number;
  vencimento: string; // ISO8601 string
  tipo: 'receita' | 'despesa';
  pago: boolean;
}
