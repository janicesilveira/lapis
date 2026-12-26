/* Lápis — símbolos bem pequenos ao lado dos títulos de "A vocação da alma". Só apoiam a leitura: um traço fino, sem legenda. */
(function (root) {
  const D = {
    serve: '<path d="M12 11C9 8.5 7.5 7 7.5 5.300A2.3 2.3 0 0 1 12 4.500A2.3 2.3 0 0 1 16.5 5.300C16.5 7 15 8.5 12 11Z"/><path d="M3 14C6 20 18 20 21 14"/>', // mãos em concha e coração
    destino: '<path d="M2.5 19H21.500M5 19C5 11 10 6 17 6"/><circle cx="19" cy="6" r="2"/>', // do horizonte ao alto
    guardas: '<path d="M12 4L6 14M12 4L18 14"/><circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/>', // dois regentes
    raiz: '<path d="M12 21V10M12 13C8 13 6 11 6 7C10 7 12 9 12 13M12 11C12 7 14 5 18 5C18 9 16 11 12 11M8 21H16"/>', // broto
    relacoes: '<circle cx="12" cy="12" r="9"/><path d="M5.6 5.600L20.5 9M20.5 9L9 20.500M9 20.500L5.6 5.6"/>', // aspectos na roda
    pedra: '<path d="M4 21V13A8 8 0 0 1 20 13V21M8.5 21V13A3.5 3.5 0 0 1 15.5 13V21M10 5.200L10.8 9.700M14 5.200L13.2 9.7"/>', // arco e pedra angular
    caminho: '<path d="M4 20C10 20 6 12 12 12S14 4 20 4M16 3L20 4L18.5 8"/>', // caminho que sobe
    ferida: '<circle cx="12" cy="17" r="4"/><path d="M12 13V3M12 8L16.5 3.500M12 8L16.5 12"/>', // a chave de Quíron
    muda: '<path d="M12 12A2 2 0 0 1 14 14A4 4 0 0 1 6 13A6.5 6.5 0 0 1 19 12A9 9 0 0 1 12 21"/>', // espiral
    encontro: '<circle cx="12" cy="8.5" r="5"/><circle cx="8.5" cy="15" r="5"/><circle cx="15.5" cy="15" r="5"/>' // três círculos
  };
  root.LapisSimbolo = k => `<svg class="simb" viewBox="0 0 24 24" aria-hidden="true">${D[k]}</svg>`;
})(typeof window !== 'undefined' ? window : globalThis);
