# Calculadora de festa

Abra `dist/index.html`, mantendo os arquivos de `dist` juntos. Informe convidados, quantidades e preços de comida e bebida para obter totais e custo por pessoa.

As porções são definidas pelo usuário e devem considerar cardápio, duração e perfil da festa. Outros custos e arredondamento para embalagens não estão incluídos.

HTML, CSS e JavaScript estáticos.

Para verificar os cálculos, execute `node --test tests/*.test.js` com Node.js. O planejamento local fica em `docs/`, pasta ignorada pelo Git. Não há integrações externas nesta versão.

## O que este MVP entrega

Estime compras de comida e bebida e o custo por pessoa da sua festa. As porções e preços são informados pelo usuário. Não inclui custos extras nem arredondamento por tamanho de embalagem.

## Testes

Execute `node --test tests/*.test.js` dentro desta pasta. O teste de publicação foi criado e executado antes da implementação, falhou, e passou após a inclusão do guia e metadados.

## Publicação e anúncios

Publique a pasta `dist` em hospedagem estática com HTTPS, por exemplo [Cloudflare Pages](https://developers.cloudflare.com/pages/get-started/direct-upload/), sem contratar servidor para este MVP. Antes de pedir [aprovação ao AdSense](https://support.google.com/adsense/answer/12131223), acrescente conteúdo original útil, navegação, política de privacidade e identificação real do responsável. A conta exige titular de pelo menos 18 anos; se o criador for menor, o cadastro pode ser feito por pai, mãe ou responsável com a própria conta. Após aprovação e status **Pronto**, instale o código fornecido pelo Google, publique `ads.txt` com o ID real de editor e configure avisos de cookies e consentimento aplicáveis. Aprovação, tráfego e receita não são garantidos.

## Nomes sugeridos

**FestaNoPonto**, **PorçãoPronta**, **ConvidaConta**. São ideias de marca, não domínios confirmados como livres. Confira disponibilidade no [Registro.br](https://registro.br/) e pesquise marcas antes de usar qualquer opção, inclusive a marca atual.

A página `dist/privacidade.html` descreve o comportamento atual pré-anúncios. Antes de solicitar AdSense, preencha a identificação e o contato reais e atualize o texto para refletir hospedagem, cookies e serviços efetivamente ativados.

## Plano → entrega

| Item | Estado |
| --- | --- |
| Ideia principal | Quantidade total, gasto e custo por convidado com parâmetros informados. |
| Próximo passo | Sugestões automáticas de porções por cardápio e perfil do evento. |

## SEO e anúncios

A página inclui título, descrição, conteúdo original visível, perguntas frequentes, link de privacidade e dados estruturados WebPage. Esses sinais ajudam a busca a entender a página, mas não garantem classificação. Publique em HTTPS, escolha domínio próprio, depois configure canonical e sitemap com a URL real e verifique o site no Search Console. Evite criar páginas vazias por cidade ou termo.

O HTML contém um espaço de publicidade **oculto** após o conteúdo. Ele não carrega anúncios e não ocupa espaço. Após aprovação e status Pronto no AdSense, coloque o código real da conta, ative a unidade, mantenha o rótulo “Publicidade” e preserve distância dos botões e resultados da ferramenta. Atualize a política de privacidade e configure consentimento antes de veicular anúncios. Não instale ads.txt com um ID fictício.
