/* Dados da loja: preencha aqui e publique. Nada mais no site precisa mudar.
 *
 * Campo vazio ('') em um campo obrigatório deixa o aviso [PREENCHER: ...] visível e
 * destacado na página, para você não publicar sem ele. Campos opcionais vazios somem.
 * Abra o console do navegador para ver a lista do que ainda falta.
 */
window.SUPERVIDEO_LOJA = {
  // Obrigatórios
  vendedor: '',        // seu nome ou o nome da empresa, ex.: 'Estúdio Exemplo Ltda.'
  contato: '',         // texto do contato, ex.: 'suporte@seudominio.com.br'
  contatoLink: '',     // link do contato, ex.: 'mailto:suporte@seudominio.com.br' ou 'https://wa.me/55...'
  preco: '',           // só o valor, ex.: 'R$ 297' ou 'R$ 1.997,00' (com texto junto, a conta "cada vídeo sai a" some)
  checkoutUrl: '',     // link do checkout (Hotmart, Kiwify, Eduzz, Stripe, Mercado Pago...)
  garantia: '',        // ex.: '7 dias de garantia: se não gostar, devolvemos 100% do valor.'
  atualizacoes: '',    // ex.: 'Atualizações gratuitas por 12 meses.'

  // Opcionais (vazio = não aparece)
  precoAntigo: '',     // ex.: 'R$ 497'
  parcelamento: '',    // ex.: 'ou 12x de R$ 29,70'
  plataformaPagamento: '', // ex.: 'Pagamento processado pela Hotmart.'

  // Textos com padrão (vazio = usa o padrão)
  botao: '',           // padrão: 'Quero fazer meus vídeos'. Prefira até ~30 caracteres; mais longo, quebra em 2 linhas
  botaoBarra: '',      // botão da barra do topo, até 24 caracteres. Vazio = repete o "botao" se ele couber,
                       // senão 'Quero fazer meus vídeos'. Mais longo que isso, o celular corta com "…"
  nomeProduto: '',     // padrão: 'SuperVideo'. Até ~24 caracteres
};
