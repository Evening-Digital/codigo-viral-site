/* Dados da compra e da medição. Campo vazio = nada é carregado.
   A medição só liga no endereço oficial, para o link de teste não sujar os números. */
window.CV_CONFIG = {
  siteOficial: 'codigoviral.eveningdigital.com',
  checkoutUrl: 'https://pay.kiwify.com.br/DeDVOLB', // o mesmo checkout que já estava no site oficial
  metaPixelId: '',                                  // código do Meta Pixel (só números)
  utmifyPixelId: '6b19ede18cb4c44ab3e1da72',        // o mesmo pixel da UTMify que já estava no site oficial
  utmifyUtms: true                                  // script de UTMs da UTMify, que leva a origem até o checkout
};
