/* Croissanluções Imobiliária — cálculo local, nenhuma transmissão. */
(function(root){
  'use strict';
  const services={terreno:{name:'Construção virtual em terreno',price:149},fachada:{name:'Modernização de fachada',price:129},interior:{name:'Decoração virtual de ambiente',price:99},reforma:{name:'Simulação de reforma residencial',price:null},gourmet:{name:'Área gourmet, piscina ou jardim',price:null},comercial:{name:'Personalização de imóvel comercial',price:null},personalizado:{name:'Projeto personalizado',price:null},mix:{name:'Combinação de terreno, fachada e decoração',price:null}};
  const modes={avulso:{name:'Avulso',count:null,cap:null},pacote:{name:'Pacote de 5 simulações',count:5,cap:599},mensal:{name:'Plano mensal de 10 simulações',count:10,cap:997}};
  const money=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
  function estimate({service,mode='avulso',quantity=1,mix={}}){
    if(!Object.hasOwn(services,service)||!Object.hasOwn(modes,mode))return {valid:false,error:'Selecione um serviço e uma modalidade.'};
    const s=services[service],m=modes[mode],n=Number(quantity);
    if(!Number.isInteger(n)||n<1||n>50)return {valid:false,error:'Informe uma quantidade inteira de 1 a 50 imagens.'};
    if(m.count!==null&&m.count!==n)return {valid:false,error:'A modalidade selecionada exige '+m.count+' imagens.'};
    let subtotal, breakdown=[];
    if(service==='mix'){
      if(m.count===null)return {valid:false,error:'Selecione pacote ou plano mensal para combinar serviços.'};
      let sum=0;subtotal=0;
      for(const key of ['terreno','fachada','interior']){
        const count=Number(mix[key]??0);
        if(!Number.isInteger(count)||count<0||count>m.count)return {valid:false,error:'Informe quantidades inteiras válidas para os serviços.'};
        sum+=count;subtotal+=count*services[key].price;
        if(count)breakdown.push(count+' × '+services[key].name+' ('+money(services[key].price)+')');
      }
      if(sum!==n)return {valid:false,error:'Distribua exatamente '+n+' imagens entre os serviços.'};
    }else if(s.price!==null){
      subtotal=s.price*n;breakdown=[n+' × '+s.name+' ('+money(s.price)+')'];
    }else {
      if(mode!=='avulso')return {valid:false,error:'Projetos sob consulta precisam de orçamento individual.'};
      return {valid:true,custom:true,name:s.name,mode:m.name,quantity:n,total:null,breakdown:[],note:'O valor depende da complexidade, referências e escopo.'};
    }
    const total=m.cap===null?subtotal:Math.min(m.cap,subtotal);
    return {valid:true,custom:false,name:s.name,mode:m.name,quantity:n,subtotal,total,cap:m.cap,breakdown,savings:subtotal-total,note:m.cap===null?'Estimativa avulsa por imagem final.':subtotal<m.cap?'O valor avulso é menor; aplicamos essa estimativa.':subtotal===m.cap?'O valor avulso e o teto do pacote coincidem.':'Economia estimada de '+money(subtotal-total)+' em relação ao avulso.'};
  }
  root.ImobPricing=Object.freeze({services,modes,money,estimate});
})(typeof window!=='undefined'?window:globalThis);
