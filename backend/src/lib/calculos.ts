/**
 * Calcula a mediana de um array de números
 */
export function calcularMediana(valores: number[]): number {
  if (valores.length === 0) return 0;

  const ordenado = [...valores].sort((a, b) => a - b);
  const meio = Math.floor(ordenado.length / 2);

  if (ordenado.length % 2 === 0) {
    return (ordenado[meio - 1] + ordenado[meio]) / 2;
  }

  return ordenado[meio];
}

/**
 * Calcula o lucro com base no preço inicial e final
 */
export function calcularLucro(precoInicial: number, precoFinal: number): number {
  return precoFinal - precoInicial;
}

/**
 * Calcula a mediana de lucro das últimas 4 semanas
 */
export function calcularMedianaLucroSemana(lucrosSemana: Array<{ semana: string; valor: number }>): number {
  if (!lucrosSemana || lucrosSemana.length === 0) return 0;

  // Pega as últimas 4 semanas
  const ultimas4 = lucrosSemana.slice(-4);
  const valores = ultimas4.map((l) => l.valor);

  return calcularMediana(valores);
}
