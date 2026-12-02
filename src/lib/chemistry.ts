export type ElementInfo = { number: number; symbol: string; name: string; mass: number; group: number | null; period: number; category: string; config?: string }
const rows: [string,string,number,number|null,number,string][] = [
["H","Hydrogen",1.008,1,1,"nonmetal"],["He","Helium",4.0026,18,1,"noble gas"],
["Li","Lithium",6.94,1,2,"alkali metal"],["Be","Beryllium",9.0122,2,2,"alkaline earth"],["B","Boron",10.81,13,2,"metalloid"],["C","Carbon",12.011,14,2,"nonmetal"],["N","Nitrogen",14.007,15,2,"nonmetal"],["O","Oxygen",15.999,16,2,"nonmetal"],["F","Fluorine",18.998,17,2,"halogen"],["Ne","Neon",20.18,18,2,"noble gas"],
["Na","Sodium",22.99,1,3,"alkali metal"],["Mg","Magnesium",24.305,2,3,"alkaline earth"],["Al","Aluminium",26.982,13,3,"post-transition metal"],["Si","Silicon",28.085,14,3,"metalloid"],["P","Phosphorus",30.974,15,3,"nonmetal"],["S","Sulfur",32.06,16,3,"nonmetal"],["Cl","Chlorine",35.45,17,3,"halogen"],["Ar","Argon",39.948,18,3,"noble gas"],
["K","Potassium",39.098,1,4,"alkali metal"],["Ca","Calcium",40.078,2,4,"alkaline earth"],["Sc","Scandium",44.956,3,4,"transition metal"],["Ti","Titanium",47.867,4,4,"transition metal"],["V","Vanadium",50.942,5,4,"transition metal"],["Cr","Chromium",51.996,6,4,"transition metal"],["Mn","Manganese",54.938,7,4,"transition metal"],["Fe","Iron",55.845,8,4,"transition metal"],["Co","Cobalt",58.933,9,4,"transition metal"],["Ni","Nickel",58.693,10,4,"transition metal"],["Cu","Copper",63.546,11,4,"transition metal"],["Zn","Zinc",65.38,12,4,"transition metal"],["Ga","Gallium",69.723,13,4,"post-transition metal"],["Ge","Germanium",72.63,14,4,"metalloid"],["As","Arsenic",74.922,15,4,"metalloid"],["Se","Selenium",78.971,16,4,"nonmetal"],["Br","Bromine",79.904,17,4,"halogen"],["Kr","Krypton",83.798,18,4,"noble gas"],
["Rb","Rubidium",85.468,1,5,"alkali metal"],["Sr","Strontium",87.62,2,5,"alkaline earth"],["Y","Yttrium",88.906,3,5,"transition metal"],["Zr","Zirconium",91.224,4,5,"transition metal"],["Nb","Niobium",92.906,5,5,"transition metal"],["Mo","Molybdenum",95.95,6,5,"transition metal"],["Tc","Technetium",98,7,5,"transition metal"],["Ru","Ruthenium",101.07,8,5,"transition metal"],["Rh","Rhodium",102.91,9,5,"transition metal"],["Pd","Palladium",106.42,10,5,"transition metal"],["Ag","Silver",107.87,11,5,"transition metal"],["Cd","Cadmium",112.41,12,5,"transition metal"],["In","Indium",114.82,13,5,"post-transition metal"],["Sn","Tin",118.71,14,5,"post-transition metal"],["Sb","Antimony",121.76,15,5,"metalloid"],["Te","Tellurium",127.6,16,5,"metalloid"],["I","Iodine",126.9,17,5,"halogen"],["Xe","Xenon",131.29,18,5,"noble gas"],
["Cs","Caesium",132.91,1,6,"alkali metal"],["Ba","Barium",137.33,2,6,"alkaline earth"],["La","Lanthanum",138.91,3,6,"lanthanide"],["Ce","Cerium",140.12,null,6,"lanthanide"],["Pr","Praseodymium",140.91,null,6,"lanthanide"],["Nd","Neodymium",144.24,null,6,"lanthanide"],["Pm","Promethium",145,null,6,"lanthanide"],["Sm","Samarium",150.36,null,6,"lanthanide"],["Eu","Europium",151.96,null,6,"lanthanide"],["Gd","Gadolinium",157.25,null,6,"lanthanide"],["Tb","Terbium",158.93,null,6,"lanthanide"],["Dy","Dysprosium",162.5,null,6,"lanthanide"],["Ho","Holmium",164.93,null,6,"lanthanide"],["Er","Erbium",167.26,null,6,"lanthanide"],["Tm","Thulium",168.93,null,6,"lanthanide"],["Yb","Ytterbium",173.05,null,6,"lanthanide"],["Lu","Lutetium",174.97,null,6,"lanthanide"],
["Hf","Hafnium",178.49,4,6,"transition metal"],["Ta","Tantalum",180.95,5,6,"transition metal"],["W","Tungsten",183.84,6,6,"transition metal"],["Re","Rhenium",186.21,7,6,"transition metal"],["Os","Osmium",190.23,8,6,"transition metal"],["Ir","Iridium",192.22,9,6,"transition metal"],["Pt","Platinum",195.08,10,6,"transition metal"],["Au","Gold",196.97,11,6,"transition metal"],["Hg","Mercury",200.59,12,6,"transition metal"],["Tl","Thallium",204.38,13,6,"post-transition metal"],["Pb","Lead",207.2,14,6,"post-transition metal"],["Bi","Bismuth",208.98,15,6,"post-transition metal"],["Po","Polonium",209,16,6,"post-transition metal"],["At","Astatine",210,17,6,"halogen"],["Rn","Radon",222,18,6,"noble gas"],
["Fr","Francium",223,1,7,"alkali metal"],["Ra","Radium",226,2,7,"alkaline earth"],["Ac","Actinium",227,3,7,"actinide"],["Th","Thorium",232.04,null,7,"actinide"],["Pa","Protactinium",231.04,null,7,"actinide"],["U","Uranium",238.03,null,7,"actinide"],["Np","Neptunium",237,null,7,"actinide"],["Pu","Plutonium",244,null,7,"actinide"],["Am","Americium",243,null,7,"actinide"],["Cm","Curium",247,null,7,"actinide"],["Bk","Berkelium",247,null,7,"actinide"],["Cf","Californium",251,null,7,"actinide"],["Es","Einsteinium",252,null,7,"actinide"],["Fm","Fermium",257,null,7,"actinide"],["Md","Mendelevium",258,null,7,"actinide"],["No","Nobelium",259,null,7,"actinide"],["Lr","Lawrencium",266,null,7,"actinide"],
["Rf","Rutherfordium",267,4,7,"transition metal"],["Db","Dubnium",268,5,7,"transition metal"],["Sg","Seaborgium",269,6,7,"transition metal"],["Bh","Bohrium",270,7,7,"transition metal"],["Hs","Hassium",277,8,7,"transition metal"],["Mt","Meitnerium",278,9,7,"unknown"],["Ds","Darmstadtium",281,10,7,"unknown"],["Rg","Roentgenium",282,11,7,"unknown"],["Cn","Copernicium",285,12,7,"transition metal"],["Nh","Nihonium",286,13,7,"unknown"],["Fl","Flerovium",289,14,7,"unknown"],["Mc","Moscovium",290,15,7,"unknown"],["Lv","Livermorium",293,16,7,"unknown"],["Ts","Tennessine",294,17,7,"halogen"],["Og","Oganesson",294,18,7,"noble gas"]
]
const orbitalOrder:[string,number][]=[['1s',2],['2s',2],['2p',6],['3s',2],['3p',6],['4s',2],['3d',10],['4p',6],['5s',2],['4d',10],['5p',6],['6s',2],['4f',14],['5d',10],['6p',6],['7s',2],['5f',14],['6d',10],['7p',6]]
const nobleCores=[{z:2,s:'He'},{z:10,s:'Ne'},{z:18,s:'Ar'},{z:36,s:'Kr'},{z:54,s:'Xe'},{z:86,s:'Rn'}]
function electronConfiguration(z:number):string{
 const fill=(count:number)=>{let left=count;const out:[string,number][]=[];for(const [orbital,capacity] of orbitalOrder){if(left<=0)break;const n=Math.min(left,capacity);out.push([orbital,n]);left-=n}return out}
 const core=[...nobleCores].reverse().find(x=>x.z<z)
 const full=fill(z)
 if(!core)return full.map(([orbital,n])=>orbital+n).join(' ')
 const base=fill(core.z),remaining=full.map(([orbital,n])=>[orbital,n-(base.find(x=>x[0]===orbital)?.[1]??0)] as [string,number]).filter(x=>x[1]>0)
 return '['+core.s+'] '+remaining.map(([orbital,n])=>orbital+n).join(' ')
}
export const elements: ElementInfo[] = rows.map((r,i)=>({number:i+1,symbol:r[0],name:r[1],mass:r[2],group:r[3],period:r[4],category:r[5],config:electronConfiguration(i+1)}))
export const bySymbol = Object.fromEntries(elements.map(e=>[e.symbol,e])) as Record<string,ElementInfo>

export function parseFormula(formula: string): Record<string,number> {
  const clean=formula.replace(/\s+/g,'')
  if(!clean) throw new Error('Enter a chemical formula.')
  let i=0
  const parseGroup=():Record<string,number>=>{
    const out:Record<string,number>={}
    while(i<clean.length && clean[i]!==')'){
      if(clean[i]==='('){i++;const inner=parseGroup();if(clean[i]!==')')throw new Error('Check your brackets.');i++;const n=readNumber();for(const [s,c] of Object.entries(inner))out[s]=(out[s]||0)+c*n}
      else {const m=clean.slice(i).match(/^([A-Z][a-z]?)/);if(!m)throw new Error('Formula contains an unknown symbol or invalid character near '+clean.slice(i));const sym=m[1];if(!bySymbol[sym])throw new Error('Unknown element: '+sym);i+=sym.length;out[sym]=(out[sym]||0)+readNumber()}
    }
    return out
  }
  const readNumber=()=>{const m=clean.slice(i).match(/^\d+/);if(!m)return 1;i+=m[0].length;return Number(m[0])}
  let total:Record<string,number>={}
  let multiplier=1
  const leading=clean.match(/^\d+/);if(leading){multiplier=Number(leading[0]);i=leading[0].length}
  total=parseGroup()
  for(const s of Object.keys(total))total[s]*=multiplier
  if(i!==clean.length)throw new Error('Could not parse the full formula.')
  return total
}
export function molarMass(formula:string):number {const counts=parseFormula(formula);return Object.entries(counts).reduce((sum,[s,n])=>sum+bySymbol[s].mass*n,0)}
export function formatFormula(formula:string):string{return formula.replace(/([A-Za-z)])(\d+)/g,'$1$2')}
export function balanceEquation(raw:string):{equation:string;steps:string[]} {
  const sides=raw.replace(/→|⟶|=/g,'->').split('->')
  if(sides.length!==2)throw new Error('Use an arrow between reactants and products.')
  const split=(s:string)=>s.split('+').map(x=>x.trim()).filter(Boolean)
  const left=split(sides[0]),right=split(sides[1]);if(!left.length||!right.length)throw new Error('Add reactants and products on both sides.')
  const formulas=[...left,...right],counts=formulas.map(parseFormula),symbols=[...new Set(counts.flatMap(Object.keys))]
  const matrix=symbols.map(sym=>counts.map((c,j)=>(j<left.length?1:-1)*(c[sym]||0)))
  const n=formulas.length
  // Find a small positive integer null vector by searching coefficients; this is reliable for common school-level equations.
  let answer:number[]|null=null
  const max=12
  const search=(arr:number[],sum:number)=>{
    if(answer||arr.length===n){if(arr.length===n&&arr.every(x=>x>0)&&matrix.every(row=>row.reduce((v,a,j)=>v+a*arr[j],0)===0))answer=[...arr];return}
    for(let x=1;x<=max&&sum+x<=max*n;x++){arr.push(x);search(arr,sum+x);arr.pop();if(answer)return}
  }
  search([],0)
  if(!answer)throw new Error('No small integer balance was found. Check the formulas or try a simpler equation.')
  const gcd=(a:number,b:number):number=>b?gcd(b,a%b):a
  const g=answer.reduce(gcd);answer=answer.map(x=>x/g)
  const render=(list:string[],coeffs:number[])=>list.map((f,i)=>(coeffs[i]===1?'':coeffs[i])+f).join(' + ')
  return {equation:render(left,answer.slice(0,left.length))+' → '+render(right,answer.slice(left.length)),steps:['Count each element on both sides.','Find the smallest whole-number coefficients that make every element count equal.','Check the final atom counts on both sides.']}
}
