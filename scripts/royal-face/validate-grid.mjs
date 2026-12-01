import {args,read,validateGrid} from './lib.mjs';
try{const a=args();const issues=validateGrid(read(a.input),{mode:a.mode||'internal',codes:a.codes?.split(',')||null});console.log(JSON.stringify({issues},null,2));if(issues.some(i=>i.level==='error'||(a.mode==='client'&&i.level==='pending')))process.exitCode=1;}catch(e){console.error(e.message);process.exitCode=1;}
