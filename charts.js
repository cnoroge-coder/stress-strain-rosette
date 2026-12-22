/* SVG visualizations: all plotted geometry is generated from current results. */
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs={}, parent) => { const n=document.createElementNS(NS,tag); Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v)); if(parent)parent.appendChild(n); return n; };
  const txt = (p,x,y,s,attrs={}) => { const n=el('text',{x,y,fill:'#77847d','font-size':10,'font-family':'DM Mono, monospace',...attrs},p); n.textContent=s; return n; };
  const line=(p,x1,y1,x2,y2,attrs={})=>el('line',{x1,y1,x2,y2,stroke:'#dce3de','stroke-width':1,...attrs},p);
  function mohr(svgId, avg, radius, sx, sy, tau, sn, tn, maxAbs) {
    const svg=document.getElementById(svgId); svg.innerHTML='';
    const W=600,H=360,cx=300,cy=177;
    const lim=Math.max(20,Math.abs(avg)+radius,Math.abs(sx),Math.abs(sy),Math.abs(sn))*1.28;
    const scale=Math.min(250/lim,135/Math.max(radius,lim*.15));
    const X=v=>cx+v*scale, Y=v=>cy+v*scale; // positive shear plotted downward
    for(let i=-2;i<=2;i++){const v=i*lim/2;line(svg,X(v),20,X(v),H-35,{stroke:'#edf0ed'});line(svg,25,Y(v),575,Y(v),{stroke:'#edf0ed'});txt(svg,X(v)-10,H-15,v.toFixed(0));txt(svg,8,Y(v)+3,v.toFixed(0));}
    line(svg,25,cy,575,cy,{stroke:'#87958d','stroke-width':1.3});line(svg,cx,18,cx,H-35,{stroke:'#87958d','stroke-width':1.3});
    txt(svg,530,cy-9,'σ MPa',{fill:'#42534a'});txt(svg,cx+9,27,'τ MPa',{fill:'#42534a'});
    el('circle',{cx:X(avg),cy:cy,r:radius*scale,fill:'#e6f2eb',stroke:'#43876a','stroke-width':2},svg);
    el('circle',{cx:X(avg),cy:cy,r:3.5,fill:'#43876a'},svg);
    const pA={x:X(sx),y:Y(tau)},pB={x:X(sy),y:Y(-tau)},pS={x:X(sn),y:Y(tn)};
    line(svg,pA.x,pA.y,pB.x,pB.y,{stroke:'#9ca9a1','stroke-dasharray':'4 4'});
    [pA,pB].forEach((p,i)=>el('circle',{cx:p.x,cy:p.y,r:5,fill:i?'#526c60':'#176b52',stroke:'#fff','stroke-width':1.5},svg));
    el('circle',{cx:pS.x,cy:pS.y,r:6,fill:'#e58a43',stroke:'#fff','stroke-width':2},svg);
    txt(svg,pA.x+8,pA.y-9,'A',{fill:'#176b52','font-weight':'bold'});txt(svg,pB.x+8,pB.y+15,'B',{fill:'#526c60','font-weight':'bold'});txt(svg,pS.x+9,pS.y-10,'θ',{fill:'#c56c29','font-weight':'bold'});
    txt(svg,30,18,'Positive shear plotted downward',{ 'font-size':9});
  }
  function element(svgId,theta,sn,tn) {
    const svg=document.getElementById(svgId);svg.innerHTML='';
    const cx=210,cy=158,size=112,a=theta*Math.PI/180;
    const pts=[[-size/2,-size/2],[size/2,-size/2],[size/2,size/2],[-size/2,size/2]].map(([x,y])=>[cx+x*Math.cos(a)-y*Math.sin(a),cy+x*Math.sin(a)+y*Math.cos(a)]);
    el('polygon',{points:pts.map(p=>p.join(',')).join(' '),fill:'#edf5ef',stroke:'#176b52','stroke-width':2},svg);
    const centroid=[cx,cy];
    const norm=[Math.cos(a),Math.sin(a)], tangent=[-Math.sin(a),Math.cos(a)];
    const arrow=(start,vec,color,label,offset=0)=>{const end=[start[0]+vec[0]*48,start[1]+vec[1]*48];line(svg,start[0],start[1],end[0],end[1],{stroke:color,'stroke-width':2,'marker-end':`url(#${color==='#e58a43'?'orangeArrow':'greenArrow'})`});txt(svg,end[0]+offset,end[1]-5,label,{fill:color,'font-weight':'bold'});};
    const defs=el('defs',{},svg);
    [['greenArrow','#176b52'],['orangeArrow','#e58a43']].forEach(([id,c])=>{const m=el('marker',{id,markerWidth:7,markerHeight:7,refX:5,refY:3,orient:'auto'},defs);el('path',{d:'M0,0 L6,3 L0,6 Z',fill:c},m);});
    // Normal traction on the positive-normal face and shear traction along its tangent.
    const face=[cx+norm[0]*size/2,cy+norm[1]*size/2];
    arrow(face,[norm[0]*Math.sign(sn||1),norm[1]*Math.sign(sn||1)],'#176b52',`σn ${sn.toFixed(2)}`,5);
    const shearStart=[cx+norm[0]*size/2,cy+norm[1]*size/2];
    arrow(shearStart,[tangent[0]*Math.sign(tn||1),tangent[1]*Math.sign(tn||1)],'#e58a43',`τ ${tn.toFixed(2)}`,5);
    line(svg,35,cy,385,cy,{stroke:'#d6dfd9','stroke-dasharray':'3 4'});line(svg,cx,25,cx,292,{stroke:'#d6dfd9','stroke-dasharray':'3 4'});
    txt(svg,28,28,'Rotated element · outward normal at θ',{ 'font-size':9});
    txt(svg,28,300,`θ = ${theta.toFixed(1)}°`,{fill:'#176b52','font-size':11,'font-weight':'bold'});
  }
  function rosetteGeometry(type) {
    const svg=document.getElementById('rosetteSvg');svg.innerHTML='';
    const angles=type==='rect'?[0,45,90]:[0,60,120],cx=260,cy=150,L=105;
    line(svg,35,cy,485,cy,{stroke:'#cfd9d2'});line(svg,cx,20,cx,280,{stroke:'#cfd9d2'});
    txt(svg,470,cy-8,'x');txt(svg,cx+9,26,'y');
    angles.forEach((d,i)=>{const a=d*Math.PI/180,dx=Math.cos(a)*L,dy=-Math.sin(a)*L;line(svg,cx-dx,cy+dy,cx+dx,cy-dy,{stroke:['#176b52','#e58a43','#6886a0'][i],'stroke-width':4,'stroke-linecap':'round'});const tx=cx+dx*.72,ty=cy+dy*.72;txt(svg,tx+8,ty-7,`${['A','B','C'][i]} · ${d}°`,{fill:['#176b52','#c87532','#587c98'][i],'font-size':11,'font-weight':'bold'});});
    el('circle',{cx,cy,r:5,fill:'#263e33'},svg);
  }
  function strainMohr(avg,radius,ex,ey,gamma) {
    const svg=document.getElementById('strainMohr');svg.innerHTML='';
    const W=520,H=300,cx=260,cy=145,lim=Math.max(Math.abs(avg)+radius,Math.abs(ex),Math.abs(ey),1)*1.3,scale=Math.min(205/lim,105/Math.max(radius,lim*.15));
    const X=v=>cx+v*scale,Y=v=>cy-v*scale;
    line(svg,25,cy,495,cy,{stroke:'#87958d','stroke-width':1.3});line(svg,cx,20,cx,270,{stroke:'#87958d','stroke-width':1.3});
    for(let i=-2;i<=2;i++){let v=i*lim/2;line(svg,X(v),20,X(v),270,{stroke:'#edf0ed'});line(svg,25,Y(v),495,Y(v),{stroke:'#edf0ed'});txt(svg,X(v)-9,285,v.toFixed(0));}
    el('circle',{cx:X(avg),cy,r:radius*scale,fill:'#e6f2eb',stroke:'#43876a','stroke-width':2},svg);
    el('circle',{cx:X(ex),cy:Y(gamma/2),r:5,fill:'#176b52'},svg);el('circle',{cx:X(ey),cy:Y(-gamma/2),r:5,fill:'#e58a43'},svg);
    txt(svg,410,cy-9,'ε (με)');txt(svg,cx+8,27,'γ/2 (με)');txt(svg,X(ex)+7,Y(gamma/2)-8,'A');txt(svg,X(ey)+7,Y(-gamma/2)+15,'B');
  }
  window.MechanicsCharts={mohr,element,rosetteGeometry,strainMohr};
})();