# Lápis · astrologia da alma

Site com duas leituras para autoconhecimento:

- **Onde o Sol renasce**: em que cidade passar o aniversário (Revolução Solar relocada, regras de Volguine e Discepolo).
- **Mapa da Alma**: leitura do mapa natal (temperamento, tríade, caminho da alma, mestres, sombra, as 12 salas).

Tudo é calculado no navegador de quem usa. Os dados de nascimento nunca são enviados. O site conta visitas, país e tipo de leitura (`js/medida.js` com consentimento, `js/numeros.js` sem cookies).

## Como funciona

- `index.html`, `css/`, `js/`: o site. `js/astro.js` é o motor de cálculo (Astronomy Engine, casas de Plácido, Nodo verdadeiro).
- `data/cities.json`: municípios do Brasil (IBGE) e cidades do mundo com mais de 50 mil habitantes (GeoNames), com fusos IANA.
- `data/chiron.json`: tabela de Quíron de 1900 a 2100, gerada com a Swiss Ephemeris.
- `ferramentas/`: scripts que geram os dados e conferem o motor contra a Swiss Ephemeris (erro máximo abaixo de 1 minuto de arco).
