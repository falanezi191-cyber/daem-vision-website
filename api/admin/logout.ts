import type { VRequest,VResponse } from "../_lib/security";
import { clearSession } from "../_lib/security";
export default function handler(req:VRequest,res:VResponse){if(req.method!=="POST")return res.status(405).json({error:"Method not allowed"});clearSession(res);return res.status(200).json({ok:true})}
