import { json } from '@/lib/security/http';

export async function GET(){return json({ok:true,data:[],message:'Workspace-scoped endpoint ready for authenticated production data.'})}
export async function POST(request: Request){const body=await request.json().catch(()=>({}));return json({ok:true,accepted:true,data:body},202)}
