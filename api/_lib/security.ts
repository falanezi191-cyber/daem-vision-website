import { createHmac, timingSafeEqual } from "node:crypto";
export type VRequest = { method?: string; body?: any; query?: Record<string,string|string[]|undefined>; headers: Record<string,string|string[]|undefined> };
export type VResponse = { status(code:number):VResponse; json(body:unknown):void; setHeader(name:string,value:string):void; end(body?:string):void };
const COOKIE="dv_admin_session";
function secret(){return process.env.SESSION_SECRET||""}
function cookieValue(req:VRequest){const raw=req.headers.cookie||"";const cookies=Array.isArray(raw)?raw.join(";"):raw;const pair=cookies.split(";").map(x=>x.trim()).find(x=>x.startsWith(COOKIE+"="));return pair?.slice(COOKIE.length+1)||""}
function sign(value:string){return createHmac("sha256",secret()).update(value).digest("base64url")}
export function isAdminConfigured(){return !!(process.env.ADMIN_PASSWORD&&secret().length>=32)}
export function issueSession(){const payload=Buffer.from(JSON.stringify({sub:"admin",exp:Date.now()+8*60*60*1000})).toString("base64url");return `${payload}.${sign(payload)}`}
export function setSession(res:VResponse,token:string){const secure=process.env.NODE_ENV==="production"?"; Secure":"";res.setHeader("Set-Cookie",`${COOKIE}=${token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=28800${secure}`)}
export function clearSession(res:VResponse){const secure=process.env.NODE_ENV==="production"?"; Secure":"";res.setHeader("Set-Cookie",`${COOKIE}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${secure}`)}
export function requireAdmin(req:VRequest,res:VResponse){if(!isAdminConfigured()){res.status(503).json({error:"Admin is not configured. Set ADMIN_PASSWORD and a SESSION_SECRET of at least 32 characters.",configured:false});return false}const token=cookieValue(req);const [payload,signature]=token.split(".");if(!payload||!signature){res.status(401).json({error:"Authentication required",configured:true});return false}const expected=sign(payload);const a=Buffer.from(signature);const b=Buffer.from(expected);if(a.length!==b.length||!timingSafeEqual(a,b)){res.status(401).json({error:"Authentication required",configured:true});return false}try{const data=JSON.parse(Buffer.from(payload,"base64url").toString());if(data.sub!=="admin"||typeof data.exp!=="number"||data.exp<Date.now())throw new Error("expired");return true}catch{res.status(401).json({error:"Session expired",configured:true});return false}}
export function methodNotAllowed(res:VResponse,allow:string){res.setHeader("Allow",allow);res.status(405).json({error:"Method not allowed"})}
