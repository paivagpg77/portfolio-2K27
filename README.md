# Portfólio de Gabriel Paiva

Site estático em HTML5, CSS3 e JavaScript puro. Não precisa instalar nada.

## Como abrir

Dê dois cliques em `index.html`.

## Estrutura

```
portfolio/
├── index.html            textos fixos: início, sobre mim, contato
├── css/style.css         aparência (as cores ficam no topo do arquivo)
├── js/
│   ├── dados.js          conteúdo: projetos, certificados, habilidades, e-mail
│   └── script.js         funcionamento (não precisa mexer)
├── assets/
│   ├── fonts/            fontes Sora e Figtree
│   ├── images/           ícone do site, prévia do link, logos das tecnologias
│   ├── projetos/         imagens dos projetos, uma pasta para cada
│   └── certificados/     PDFs e imagens dos certificados
└── README.md
```

## Adicionar um certificado

1. Coloque o arquivo em `assets/certificados/`. Use nomes sem espaço nem acento: `curso-python.pdf`.
2. Em `js/dados.js`, na lista `CERTIFICADOS`, copie o modelo e preencha:

```js
{
  nome: "Nome do curso",
  instituicao: "Instituição emissora",
  data: "2026-11",
  periodo: "",
  cargaHoraria: "40 horas",
  categoria: "Programação",
  imagem: "assets/certificados/curso-python.jpg",
  pdf: "assets/certificados/curso-python.pdf"
},
```

3. Apague uma das linhas `{ reservado: true, ... }`.

Com `imagem` e `pdf`, a imagem aparece no site e um botão abre o PDF. Se tiver só um deles, deixe o outro como `""`.

## Adicionar ou completar um projeto

Em `js/dados.js`, lista `PROJETOS`:

- Para completar um trecho, troque `pendente: "..."` por `texto: ["Seu texto."]`.
- Para colocar a logo no card, salve `logo.png` (fundo transparente) em `assets/projetos/` + o `id` do projeto. Sem ela, o card mostra a capa. Para o painel de habilidades, salve também `simbolo.png`, só com o desenho da logo.
- Para colocar a capa, salve a imagem na pasta do projeto e preencha `capa`.
- Para um projeto novo, copie o modelo no fim da lista. A página dele é criada sozinha.
- `destaque: true` mostra um card grande; `false` coloca na lista "Outros projetos".

## Adicionar uma tecnologia

Em `js/dados.js`, lista `HABILIDADES`. O ícone é opcional e fica em `assets/images/tecnologias/`.

O teclado do site usa o campo `uso`: se o texto citar o nome de um projeto (`"no Revigorar"`) ou `"neste site"`, a tecla fica ligada a ele. Com `uso: ""`, aparece "Faz parte do que conheço e venho estudando".

## Ligar um marco da trajetória a um projeto ou certificado

Use no `titulo` da `TRAJETORIA` exatamente o mesmo nome do projeto ou do certificado. O botão "Ver projeto" ou "Ver certificado" aparece sozinho.

## Colocar sua foto

Salve uma foto com fundo transparente em `assets/images/foto.png` e, em `index.html`, tire as marcas de comentário da linha indicada na seção de início.

## Antes de publicar

- [ ] Completar os campos marcados como "A preencher".
- [ ] Mudar `mostrarPendencias` para `false`. O que ainda estiver vazio deixa de aparecer.
- [ ] Em `index.html`, trocar o `og:image` pelo endereço completo da imagem no site publicado.

## Publicar no GitHub Pages

1. Crie um repositório público chamado `paivagpg77.github.io`.
2. Envie o conteúdo desta pasta, com o `index.html` na raiz.
3. Em Settings, Pages, escolha a branch `main` e a pasta `/ (root)`.
4. Em alguns minutos o site fica em `https://paivagpg77.github.io`.

## Créditos

Fontes [Sora](https://github.com/sora-xor/sora-font) e [Figtree](https://github.com/erikdkennedy/figtree) (licença OFL) e logos do [Simple Icons](https://simpleicons.org). As marcas pertencem aos seus donos.
