import { all, create } from 'mathjs'
const math = create(all, {})
export function evaluateExpression(expression:string):string {
  const value=math.evaluate(expression.replace(/×/g,'*').replace(/÷/g,'/'))
  if(typeof value==='number'&&!Number.isFinite(value))throw new Error('The result is not a finite number.')
  return math.format(value,{precision:12})
}
export function solvePolynomial(raw:string):{answer:string;steps:string[]} {
  const normalized=raw.replace(/\s+/g,'').replace(/−/g,'-')
  const match=normalized.match(/^([+-]?\d*\.?\d*)x\^2([+-]\d*\.?\d*)x([+-]\d*\.?\d*)=0$/i)
  if(match){
    const num=(s:string,defaultValue:number)=>s===''?defaultValue:s==='+'?1:s==='-'?-1:Number(s)
    const a=num(match[1],1),b=num(match[2],0),c=num(match[3],0),d=b*b-4*a*c
    if(d<0)return {answer:'No real roots (the discriminant is negative).',steps:[`Discriminant: b² − 4ac = ${d}`,'A negative discriminant means there are no real solutions.']}
    const x1=(-b+Math.sqrt(d))/(2*a),x2=(-b-Math.sqrt(d))/(2*a)
    return {answer:x1===x2?`x = ${x1}`:`x = ${x1} or x = ${x2}`,steps:[`Identify a = ${a}, b = ${b}, c = ${c}.`,`Discriminant: b² − 4ac = ${d}.`,`Substitute into x = (−b ± √(b² − 4ac)) / 2a.`,`Roots: ${x1} and ${x2}.`]}
  }
  const linear=normalized.match(/^([+-]?\d*\.?\d*)x([+-]\d*\.?\d*)=([+-]?\d*\.?\d*)$/i)
  if(linear){
    const num=(s:string,def:number)=>s===''?def:s==='+'?1:s==='-'?-1:Number(s)
    const a=num(linear[1],1),b=num(linear[2],0),c=Number(linear[3])
    if(a===0)throw new Error('The coefficient of x cannot be zero.')
    const x=(c-b)/a
    return {answer:`x = ${x}`,steps:[`Start with ${a}x ${b>=0?'+':''}${b} = ${c}.`,`Subtract ${b} from both sides: ${a}x = ${c-b}.`,`Divide both sides by ${a}: x = ${x}.`]}
  }
  throw new Error('Try a linear equation like 2x+5=15 or a quadratic like x^2-5x+6=0.')
}
export function sampleFunction(expression:string):{x:number;y:number|null}[] {
  return Array.from({length:101},(_,i)=>{const x=-10+i*.2;try{const y=math.evaluate(expression,{x});return {x,y:typeof y==='number'&&Number.isFinite(y)&&Math.abs(y)<1e5?y:null}}catch{return {x,y:null}}})
}
