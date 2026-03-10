# AAPP - Site Institucional Estático

Projeto estático da **AAPP Associação dos Artesãos de Pontal do Paraná**.

## Tecnologias

- HTML
- CSS
- JavaScript puro

Sem build, sem dependências externas, sem framework.

## Estrutura do projeto

- `index.html`: conteúdo institucional, seções e modais.
- `css/style.css`: layout, responsividade, tema visual e estados de interação.
- `js/main.js`: galeria com lightbox, jogo da memória, menu mobile e recursos de acessibilidade.
- `assets/logo-aapp.png`: logo usado no site e nas cartas do jogo.
- `assets/fotos/`: imagens usadas nas seções e na galeria.

## Funcionalidades atuais

- Menu com navegação por âncoras.
- Galeria de fotos dinâmica com modal (`lightbox`), navegação por setas e teclado.
- Botão flutuante de WhatsApp.
- Botão "Voltar ao topo".
- Modo alto contraste com persistência em `localStorage`.
- Jogo da memória em modal:
  - abre pelo botão `Jogar` no menu
  - fecha por botão `Fechar`, tecla `Esc` e clique fora
  - cronômetro, tentativas e recorde em `localStorage`
  - modal de resultado com opção de copiar resultado
  - quantidade de pares responsiva (desktop e mobile)

## Como editar conteúdo

1. Textos institucionais, contatos e estrutura das seções: `index.html`.
2. Cores, espaçamentos, tipografia, grids e estados visuais: `css/style.css`.
3. Regras de interação e dados dinâmicos (galeria/jogo): `js/main.js`.

## Como atualizar a galeria

1. Abra `js/main.js`.
2. Localize o array `imagensGaleria`.
3. Adicione ou edite objetos no formato:

```js
{
  src: "assets/fotos/nome-da-imagem.jpg",
  alt: "Descrição acessível da imagem",
  caption: "Legenda exibida"
}
```

4. Garanta que o arquivo exista em `assets/fotos/`.

Se a imagem falhar, o card exibe automaticamente `Foto em breve`.

## Como ajustar imagens do jogo da memória

1. Abra `js/main.js`.
2. Localize o array `memoriaFotosBase`.
3. Atualize os itens no formato:

```js
{
  src: "assets/fotos/nome-da-imagem.jpg",
  alt: "Descrição acessível da imagem"
}
```

4. A quantidade de pares ativos por breakpoint é definida na função `obterFotosAtivas()`.

## Execução local

Abra `index.html` diretamente no navegador.

## Publicação (GitHub Pages)

1. Envie esta pasta para um repositório no GitHub.
2. No repositório, vá em `Settings` > `Pages`.
3. Em `Build and deployment`, selecione `Deploy from a branch`.
4. Escolha a branch `main` e pasta `/ (root)`.
5. Salve e aguarde o link público.
