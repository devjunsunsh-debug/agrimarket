// Ilustraciones de producto del prototipo (SVG). En producción se reemplazan por fotos que sube el productor.
import { memo } from 'react';

function trazos(id: string): { bg: string; g: string } {

  const fondo: Record<string,string> = {fresa:'#FDECEA',papa:'#F6EBDD',arveja:'#E8F5E9',mora:'#EFE6F3',cuajada:'#F1F3F0',tomate:'#FDE8E3',uchuva:'#FFF4D6',lechuga:'#EAF6E4'};
  const bg = fondo[id] ?? '#F1F3F0';
  let g = '';
  if(id==='fresa'){ const s=(x: number, y: number, r: number)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 -18c14 0 20 8 18 18-3 14-12 22-18 26-6-4-15-12-18-26-2-10 4-18 18-18Z" fill="#D32F2F"/><path d="M-12 -16l6 5 6-8 6 8 6-5-4 9H-8Z" fill="#2E7D32"/>${[[-8,-4],[0,0],[8,-4],[-5,8],[5,8],[0,16]].map(([a, b]: number[])=>`<ellipse cx="${a}" cy="${b}" rx="1.2" ry="1.8" fill="#FFD54F"/>`).join('')}</g>`; g=s(70,58,-14)+s(118,64,12)+s(96,48,0); }
  if(id==='papa'){ g=([[66,70,30,22,'#C8A06A'],[118,72,28,20,'#B98D55'],[92,56,30,22,'#D2AE7A']] as [number,number,number,number,string][]).map(([x, y, a, b, c])=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"/><circle cx="${x-8}" cy="${y-4}" r="2" fill="#8D6B3F"/><circle cx="${x+9}" cy="${y+5}" r="2" fill="#8D6B3F"/>`).join(''); }
  if(id==='arveja'){ const pod=(x: number, y: number, r: number)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-46 0C-30-20 30-20 46 0 30 16-30 16-46 0Z" fill="#43A047"/>${[-28,-10,8,26].map((a: number)=>`<circle cx="${a}" cy="-1" r="8" fill="#7CB342"/>`).join('')}<path d="M-46 0C-30-20 30-20 46 0" fill="none" stroke="#2E7D32" stroke-width="3"/></g>`; g=pod(92,52,-8)+pod(98,82,6); }
  if(id==='mora'){ const b=(x: number, y: number)=>[[0,0],[8,0],[-8,0],[4,7],[-4,7],[0,14],[4,-7],[-4,-7]].map(([a, c]: number[])=>`<circle cx="${x+a}" cy="${y+c}" r="5.5" fill="#4A148C"/><circle cx="${x+a-1.5}" cy="${y+c-1.5}" r="1.5" fill="#9C6ACF"/>`).join('')+`<path d="M${x-6} ${y-12}l6 4 6-4" stroke="#2E7D32" stroke-width="3" fill="none"/>`; g=b(70,62)+b(100,52)+b(124,70); }
  if(id==='cuajada'){ g=`<ellipse cx="96" cy="84" rx="50" ry="12" fill="#D9D3C2"/><rect x="46" y="48" width="100" height="36" fill="#FFFDF6"/><ellipse cx="96" cy="48" rx="50" ry="13" fill="#FFF8E7"/><ellipse cx="96" cy="84" rx="50" ry="12" fill="none" stroke="#E2DAC4" stroke-width="2"/><path d="M60 92h72" stroke="#7CB342" stroke-width="6" stroke-linecap="round"/>`; }
  if(id==='tomate'){ const t=(x: number, y: number, r: number)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#E53935"/><circle cx="${x-r/3}" cy="${y-r/3}" r="${r/5}" fill="#EF9A9A"/><path d="M${x-9} ${y-r+2}l9 5 9-5-4 8h-10Z" fill="#2E7D32"/>`; g=t(70,66,24)+t(120,68,22)+t(96,50,22); }
  if(id==='uchuva'){ const u=(x: number, y: number)=>`<path d="M${x} ${y-26}c18 4 26 22 16 36-6 8-26 8-32 0-10-14-2-32 16-36Z" fill="#E7D3A0"/><circle cx="${x}" cy="${y+2}" r="12" fill="#FFA000"/><circle cx="${x-4}" cy="${y-2}" r="3" fill="#FFD54F"/>`; g=u(66,66)+u(124,66)+u(96,56); }
  if(id==='lechuga'){ g=`<circle cx="96" cy="66" r="38" fill="#8BC34A"/>${[0,60,120,180,240,300].map((a: number)=>`<ellipse cx="96" cy="44" rx="18" ry="24" fill="#7CB342" transform="rotate(${a} 96 66)"/>`).join('')}<circle cx="96" cy="66" r="20" fill="#C5E1A5"/><path d="M96 50v32M84 60l12 8 12-8" stroke="#689F38" stroke-width="2.5" fill="none"/>`; }
    return { bg, g };
}

export const ArteProducto = memo(function ArteProducto({ id, alt }: { id: string; alt: string }) {
  const { bg, g } = trazos(id);
  return (
    <svg className="art" viewBox="0 0 192 128" role="img" aria-label={alt}
      dangerouslySetInnerHTML={{ __html: `<rect width="192" height="128" fill="${bg}"/><ellipse cx="96" cy="112" rx="70" ry="8" fill="#000" opacity=".06"/>${g}` }} />
  );
});
