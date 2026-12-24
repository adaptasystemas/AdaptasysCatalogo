/* AdaptaSys Mercado · configuração do catálogo (Supabase da loja; chave pública "anon") */
/* lojas no mesmo dominio: cada pasta usa o proprio espaco no navegador */
(function(){var P='se7emix:',S=Storage.prototype,g=S.getItem,s=S.setItem,r=S.removeItem;S.getItem=function(k){return g.call(this,P+k)};S.setItem=function(k,v){return s.call(this,P+k,v)};S.removeItem=function(k){return r.call(this,P+k)}})();

window.MO_CFG = {
  sbUrl: 'https://vjfqzmtnfhmwbtfacojz.supabase.co',
  sbKey: 'sb_publishable_8LYD6FHrNBoq0ME8w6YhGQ_c48kDLSi',
  fakeDom: '',
  produto: 'SE7VEN SOLUÇÕES ENERGETICAS',
  loja: 'se7emix'
};

(function(){var C=window.MO_CFG,B=C.sbUrl.replace(/\/+$/,'')+'/rest/v1/',f=window.fetch;window.fetch=function(i,o){var u=String(i&&i.url||i);if(u.indexOf(B)!==0)return f.apply(this,arguments);var h=new Headers(o&&o.headers||(i&&i.headers)||{});h.set('x-loja',C.loja);return f.call(this,i,Object.assign({},o,{headers:h}))}})();

window.MANIFESTO_REAL=1;
