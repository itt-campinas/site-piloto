# Site piloto

Versão de teste, em construção. A Netlify publica automaticamente cada alteração.

- `index.html`: página inicial
- `quem-somos.html`, `tadao.html`, `projetos.html`, `parcerias.html`, `transparencia.html`: páginas institucionais
- `laboratorio.html`: laboratório de robótica e impressão 3D
- `voluntariado.html`: como ser voluntário
- `como-apoiar.html`: as quatro formas de apoiar; `empresas.html`: conteúdo para empresas
- `mentores.html`: o papel do mentor; endereços para o cartaz: `/seja-mentor` e, direto no formulário, `/quero-ser-mentor`
- `doar.html` e `img/pix-itt*.svg`: doação por Pix, com valor livre ou de R$ 30, 50, 70 e 100; a chave é o CNPJ do ITT, publicada também no site oficial
- `formulario-*.html` e `formulario.js`: os cinco formulários próprios. Cada envio vira uma entrada no CRM (repositório `crm-teste`), e a pessoa recebe um protocolo por e-mail. Endereços curtos: `/fale-com-o-itt`, `/quero-ser-voluntario`, `/quero-ser-padrinho`, `/quero-ser-parceiro` e `/quero-receber-noticias`
- `netlify.toml`: os endereços curtos. A inscrição em cursos (`/inscricao`) continua no Google Forms
- `privacidade.html`: política de privacidade, versão preliminar
- `cursos.html` e `curso-*.html`: cursos de 2027
- `estatuto-itt.pdf`: estatuto social, com assinaturas e rubricas cobertas
- `about.html`: página única em inglês, para apoiadores de outros países. O resto do site fica só em português, porque os navegadores já traduzem e três versões ficariam diferentes entre si. Quando mudarem os cursos do ano, a bolsa do LUME ou os textos de "Quem somos", atualizar também esta página
- `404.html`: aviso de página não encontrada, com endereços iniciados por `/`, porque abre em qualquer nível
- `img/icone.svg`: ícone da aba, recorte do logotipo horizontal
- `estilo.css`: cores, fonte e disposição
- `img/` e `fontes/`: imagens, logotipos e fonte Inter

Os botões das páginas de curso usam `/inscricao-python`, `/inscricao-robotica` e `/inscricao-impressao-3d`, que abrem o formulário com o curso já marcado. O texto da opção em `netlify.toml` precisa ser idêntico ao do formulário: se um mudar, mudar o outro.

**Mudou um campo de formulário?** O CRM só aceita os campos que conhece. Mudar também `netlify/lib/formularios.js`, no `crm-teste`. Se o endereço do site mudar, incluí-lo em `ORIGENS`, em `netlify/lib/site.js`; se o do CRM mudar, trocar `DESTINO`, em `formulario.js`. Os formulários gravam no CRM de verdade: num teste, use um nome que comece com "Teste" e apague a ficha depois.

A prévia do link no WhatsApp vem das marcações `og:` de cada página. O endereço da imagem é completo e aponta para o piloto: trocar em todas as páginas quando mudar o domínio.

A data "Site atualizado em", no rodapé, é gravada pela Netlify a cada publicação (comando em `netlify.toml`). Não digitar a data: manter em toda página nova a marca `<!--atualizado-->`. A Política de privacidade tem data própria, alterada à mão quando o texto dela muda.

Datas e prazos dos cursos aparecem em quatro lugares: página inicial, `cursos.html`, a página de cada curso e o formulário de inscrição no Google. Alterar todos juntos.

Não guardar aqui senhas, dados de alunos nem rascunhos reservados: o repositório é público e mantém o histórico.
