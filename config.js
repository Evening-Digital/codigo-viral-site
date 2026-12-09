/* Dados da loja: preencha aqui e publique. Nada mais no site precisa mudar.
 *
 * Campo vazio ('') em um campo obrigatório deixa o aviso [PREENCHER: ...] visível e
 * destacado na página, para você não publicar sem ele. Campos opcionais vazios somem.
 * Abra o console do navegador para ver a lista do que ainda falta.
 */
window.SUPERVIDEO_LOJA = {
  // Obrigatórios
  vendedor: 'Evening Digital LTDA', // razão social de quem vende
  cnpj: '62.878.041/0001-32', // exigido pelo Decreto 7.962/2013
  endereco: 'Rua Pais Leme, 215, Conj. 1713, Pinheiros, São Paulo/SP, CEP 05424-150',
  contato: 'suporte@eveningdigital.com', // texto do contato, ex.: 'WhatsApp (11) 90000-0000' ou 'suporte@seudominio.com.br'
  contatoLink: 'mailto:suporte@eveningdigital.com', // link do contato, ex.: 'https://wa.me/5511900000000' ou 'mailto:suporte@seudominio.com.br'
  preco: 'R$ 97',     // só o valor
  precoAntigo: 'R$ 449', // o "de"
  checkoutUrl: 'https://pay.kiwify.com.br/DeDVOLB', // link do checkout (Hotmart, Kiwify...). Vazio: os botões rolam até a oferta
  parcelamento: 'Ou 12x de R$ 10,03 no cartão.', // ex.: 'Ou 12x de R$ 9,70 no cartão.'
  garantia: '7 dias de garantia: se não gostar, devolvemos 100% do valor.',
  garantiaInstalacao: 'E se não conseguir instalar, a gente instala com você ou devolve o valor.',
  // os textos dos bônus ficam no index.html, no bloco "E você ainda leva 2 bônus"
  entrega: 'Depois da compra, o manual e os pacotes de instalação chegam no seu e-mail.', // o que chega depois da compra, ex.: 'Acesso imediato: o link e o guia chegam no seu e-mail.'

  // Opcionais (vazio = não aparece)
  garantiaSelo: '7 dias de garantia', // selo curto: embaixo dos botões do topo e da oferta e na barra fixa
  bonusPrazo: '',      // só se houver prazo REAL, ex.: 'Os bônus saem em 31/01/2027.' Nunca um prazo que reinicia
  atualizacoes: '',    // ex.: 'Atualizações gratuitas por 12 meses.'
  plataformaPagamento: '', // ex.: 'Pagamento processado pela Hotmart.'
  metaPixelId: '1519169590063445',     // código do pixel da Meta (só números). Vazio = nada é carregado
  tiktokPixelId: '',   // código do pixel do TikTok. Vazio = nada é carregado

  // Textos com padrão (vazio = usa o padrão)
  botao: '',           // botão do topo. Padrão: 'Quero o Código Viral'
  botaoBarra: '',      // botão da barra fixa do rodapé. Padrão: 'Quero o Código Viral' (até ~22 caracteres)
  nomeProduto: '',     // padrão: 'Código Viral'
};
