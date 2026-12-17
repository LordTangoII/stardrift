// Reserved for a later Milk evolution. Uses the game's pixel brushes.
function strawberryCalf(c,t,bob,blink,u,pulse){
 const [b,o,p,l]=brush(c),ink='#100e2d',snow='#fffde9',gold='#ffce51';
 const pair=fn=>{for(const d of [-1,1]){c.save();c.scale(d,1);fn(d);c.restore()}};
 function eye(x,y){
   b(x-2,y,5,blink?1:6,ink);
   if(!blink){b(x-2,y,2,2,'#fff');b(x+1,y+4,1,1,'#9886f8')}
 }
   c.save();
   // A four-hooved strawberry calf with a folded carton ridge and a striped straw.
   pair(d=>{b(5,-9,8,10,ink);b(6,-8,6,5,'#adccea');b(7,-3,4,2,'#644572')});
   c.translate(0,bob-round(3*pulse));
   b(-15,-34,31,30,ink);b(-14,-33,29,28,'#c7daff');b(-13,-31,25,25,'#fff6eb');
   p(ink,-15,-31,-8,-41,9,-41,16,-31);p('#fa779e',-13,-32,-7,-40,8,-40,14,-32);
   b(-9,-43,19,5,ink);b(-8,-42,17,3,'#ffccd8');b(-6,-38,11,2,snow);
   b(6,-46,4,12,ink);b(7,-45,2,10,snow);b(7,-43,2,3,'#ff447c');b(7,-39,2,2,'#ff447c');
   pair(d=>{
     const y=-30+d*bob;
     o(16,y,8,5,ink);o(16,y,7,4,'#fff8e4');o(17,y,4,2,'#ff91a5');
     p(ink,9,-32,14,-37,18,-41,18,-34,14,-30);p('#ffcb68',11,-33,17,-39,16,-34,14,-32);
     o(15,-11,4,6,ink);o(15,-12,3,4,'#e2edff')
   });
   b(-14,-33,29,7,'#3367b3');
   for(const [j,rows] of [[5,7,7,5,5],[7,2,2,2,7],[4,4,4,4,7],[5,5,6,5,5]].entries())
     rows.forEach((bits,r)=>{for(let k=0;k<3;k++)if(bits&(4>>k))b(-9+j*5+k,-32+r,1,1,'white')});
   o(-8,-22,6,5,'#4c4572');eye(-7,-24);eye(7,-24);
   o(0,-15,9,5,'#af5278');o(0,-16,9,4,'#ffb1c0');b(-5,-17,2,3,ink);b(3,-17,2,3,ink);
   b(-13,-10,27,4,'#ed5183');o(0,-7,4,4,ink);o(0,-7,3,3,gold);b(-1,-8,2,1,snow);
   if(pulse>.01)for(let j=0;j<10;j++){let x=(j-5)*5*u,y=-40+36*u*u-(16+j%4*4)*pulse;o(x,y,2,3,'#86bfff');o(x,y-1,1,2,'white')}
   c.restore()
}
