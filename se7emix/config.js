/* AdaptaSys Mercado · configuração do catálogo (Supabase da loja; chave pública "anon") */
/* lojas no mesmo dominio: cada pasta usa o proprio espaco no navegador */
(function(){var P='se7emix:',S=Storage.prototype,g=S.getItem,s=S.setItem,r=S.removeItem;S.getItem=function(k){return g.call(this,P+k)};S.setItem=function(k,v){return s.call(this,P+k,v)};S.removeItem=function(k){return r.call(this,P+k)}})();

window.MO_CFG = {
  sbUrl: 'https://knfbkiucscrqznvainnz.supabase.co',
  sbKey: 'sb_publishable_jzjigWJRNPj9KSDcDa38hw_64HBEeGI',
  fakeDom: '',
  produto: 'SE7VEN SOLUÇÕES ENERGETICAS'
};

window.MANIFESTO_REAL=1;
