import React from "react";
import {DirectorCamera,CodeStudio} from "../../../../../engine";
import {GridBackground,SceneTitle} from "../../SceneKit";
const code=`const jobSchema = z.object({
  id: z.string().uuid(),
  prompt: z.string().min(1).max(8000),
});

const input = jobSchema.parse(request.body);
await queue.add("agent.run", input, {
  jobId: input.id,
  attempts: 3,
  backoff: {type: "exponential", delay: 1000},
});

for (let step = 0; step < MAX_STEPS; step++) {
  const action = toolCallSchema.parse(await agent.next());
  await tools.execute(action, {idempotencyKey: input.id});
}
throw new StepLimitExceeded();`;
const Scene04:React.FC=()=> <DirectorCamera keyframes={[{atFrame:0,zoom:.94},{atFrame:700,zoom:1.08,x:90},{atFrame:2200,zoom:1.13,x:110},{atFrame:4319,zoom:1.02}]}>
 <GridBackground/><SceneTitle eyebrow="ACT 04 · THE CONTROL PLANE" title="VALIDATE BEFORE EXECUTION." subtitle="The model proposes. Deterministic code decides what is allowed."/>
 <div style={{position:"absolute",left:110,top:400,width:1450}}><CodeStudio code={code} mode="focus" highlightLines={[1,2,3,6,7,8,11,12,13,15]} fontSize={25}/></div>
 <div style={{position:"absolute",left:118,top:920,display:"flex",gap:20,fontFamily:"monospace",fontSize:20}}><span style={{color:"#8B5CF6"}}>ZOD CONTRACT</span><span style={{color:"#06B6D4"}}>JOB ID</span><span style={{color:"#10B981"}}>IDEMPOTENCY</span><span style={{color:"#F7768E"}}>MAX STEPS</span></div>
</DirectorCamera>;
export default Scene04;
