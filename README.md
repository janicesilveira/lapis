# Lápis · astrologia da alma

Site com duas leituras para autoconhecimento:

- **Onde o Sol renasce**: em que cidade passar o aniversário (Revolução Solar relocada, regras de Volguine e Discepolo).
- **Mapa da Alma**: leitura do mapa natal (temperamento, tríade, caminho da alma, mestres, sombra, as 12 casas).

Tudo é calculado no navegador de quem usa. Os dados de nascimento nunca são enviados. O site conta visitas, país e tipo de leitura (`js/medida.js` com consentimento, `js/numeros.js` sem cookies).

## Como funciona

- `index.html`, `css/`, `js/`: o site. `js/astro.js` é o motor de cálculo (Astronomy Engine, casas de Plácido, Nodo verdadeiro).
- `js/convite.js`: a seção "Conhece alguém que ia gostar disso?" e o convite no fim de cada leitura. Leitura nova: acrescentar em `CONVITES`. `img/convite.jpg` é a imagem que aparece quando o link é enviado.
- `data/cities.json`: municípios do Brasil (IBGE) e cidades do mundo com mais de 50 mil habitantes (GeoNames), com fusos IANA.
- `data/chiron.json`: tabela de Quíron de 1900 a 2100, gerada com a Swiss Ephemeris.
- `ferramentas/`: scripts que geram os dados e conferem o motor contra a Swiss Ephemeris (erro máximo abaixo de 1 minuto de arco).
- `js/chaves.js` e `js/texts-chaves.js`: a parte "Análise esotérica" do Mapa da Alma. `node ferramentas/conferir-via.js` compara a escolha da via principal com cartas analisadas no blog do grupo LOGOS.
- `js/semana.js` e `js/texts-semana.js`: as Influências da semana (domingo a sábado, no fuso de quem lê). Os toques dos planetas lentos usam os textos do Ano pessoal.
- `js/ritmo.js`: quebra os parágrafos longos das leituras e põe em negrito o essencial. Texto novo: acrescentar o destaque na lista `DESTAQUES` e rodar `node ferramentas/conferir-destaques.js`.
- `js/busca.js`: a busca do site. As leituras, as perguntas e o método são lidos da própria página inicial; o que for acrescentado lá já entra na busca. Os artigos vêm de `js/artigos.js`, montado pela ferramenta abaixo.
- `artigos/textos/`: um arquivo `.md` por artigo; o nome do arquivo vira o endereço (`artigos/<nome>/`). Depois de incluir ou mudar um texto, rodar `node ferramentas/gerar-artigos.js`, que refaz as páginas, a lista, o bloco da página inicial e a busca. Rodar também quando o topo, o rodapé ou as versões `?v=` do `index.html` mudarem. Sem nenhum artigo, a seção não aparece no site.

```
---
titulo: O título
resumo: Uma ou duas frases, que aparecem na lista e no link enviado
data: 2026-12-26
tema: Saturno
glifo: ♄
autora: Janice
leitura: ciclos          (opcional: leitura sugerida no fim)
palavras: carma, idade   (opcional: ajuda a busca)
rascunho: sim            (opcional: não publica; ver com --rascunhos)
---
Parágrafos separados por linha em branco, com **negrito** e *itálico*.

## Subtítulo

- tópico

> Frase em destaque.

## Na vida prática

O que vem aqui fica numa caixa própria.
```
