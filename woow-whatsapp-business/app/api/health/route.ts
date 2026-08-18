import { json } from '@/lib/security/http';
export function GET(){return json({ok:true,status:'HEALTHY',service:'add-woow',time:new Date().toISOString()})}
