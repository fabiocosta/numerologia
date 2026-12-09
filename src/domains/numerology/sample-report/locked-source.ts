/**
 * Full locked chapter texts stay in this module for preview extraction only.
 * buildFreeSampleReport must never put these full strings into the client payload.
 */

export const LIFE_PATH_7_FULL = `O Caminho de Vida 7 descreve um terreno em que as perguntas pesam mais do que as respostas prontas. A vida, nesse número, costuma pedir tempo para investigar o que não está na superfície: um problema, uma ideia, um motivo. Decoz apresenta esse caminho como o de quem busca, com capacidade de análise, concentração e de juntar peças até que uma compreensão apareça. Isso é uma tendência do percurso, não um atestado de inteligência nem uma garantia de descoberta.

Esse terreno também pede recolhimento. Pensar com alguma clareza, aqui, depende de horas sem a voz imediata dos outros. A privacidade não é um luxo decorativo. Quando ela falta, a irritação pode crescer. O risco espelhado é transformar essa necessidade em fechamento. A página de Decoz associa o excesso de isolamento a cinismo, desconfiança e à sensação de ficar de fora dos vínculos que outras pessoas parecem formar com mais facilidade. Nada disso é um destino. É um aviso sobre o que acontece se a porta ficar trancada por tempo demais.

O trabalho desse caminho, na formulação da fonte, é sustentar um modo próprio de ver sem se tornar inalcançável. Contato com outras pessoas devolve escala. Sem esse contato, o olhar se estreita. Com ele, a busca deixa de ser só um quarto fechado.

Este texto não diz com quem alguém conseguirá conviver, nem em que idade a compreensão amadurece. Também não lê um 16 que tenha aparecido no meio da conta. Se esse composto estiver na trilha, continua etapa de cálculo, não um segundo caminho.`;

export const CHALLENGE_0_FULL = `O Desafio 0 é um resultado. Não é um campo vazio, não é falta de cálculo e não é o estado \`empty\` dos indicadores do nome. Decoz o trata como desafio comum. A conta do projeto também o guarda.

Em Decoz, o zero pede atenção a ideais amplos e a um serviço que ultrapassa o círculo imediato, com traços próximos do 9. Isso descreve a natureza do desafio, não a biografia de quem o recebe. O zero permanece o número. Não vira ausência.`;

export const PINNACLE_1_FULL = `O Pináculo 1 descreve uma fase em que começos e uma direção ainda não usada tendem a ocupar o centro. A circunstância pede iniciativa própria. Empreendimento e mudança de rumo aparecem como formas dessa virada. A pessoa conduz a própria direção.

Há espaço para avanço na vida de trabalho e para um passo dado sem esperar que o caminho venha pronto. A página associa a fase a empreendimento e a uma mudança maior de vida. O relatório acrescenta que o apoio de fora pode ser escasso. A oportunidade, nessa leitura, chega junto com a necessidade de sustentá-la por conta própria.`;

export function firstSentence(text: string): string {
  const match = text.trim().match(/^[\s\S]*?\./);
  return match ? match[0].trim() : text.trim();
}
