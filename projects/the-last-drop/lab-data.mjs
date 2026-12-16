export const presets = {
  answer: {name:'Answer a factual question',description:'One short text exchange. Check the answer against a reliable source.',modality:'text',input:1,output:1,requests:1,revisions:0,effort:'quick'},
  summary: {name:'Summarize a document',description:'A longer input, with an output sized to the summary you need.',modality:'text',input:4,output:2,requests:1,revisions:0,effort:'involved'},
  email: {name:'Draft and revise an email',description:'A draft plus a revision. Review it before requesting another version.',modality:'text',input:2,output:2,requests:1,revisions:1,effort:'involved'},
  analysis: {name:'Analyze a complex problem',description:'Several steps and more context. Use the capability the task needs.',modality:'text',input:4,output:4,requests:2,revisions:1,effort:'extended'},
  image: {name:'Generate an image',description:'Image generation has a different workload and cannot inherit a text-prompt measurement.',modality:'image',input:2,output:1,requests:1,revisions:2,effort:'involved'},
  workflow: {name:'Run a repeated workflow',description:'Repetition can dominate the total number of runs. Check results before rerunning.',modality:'text',input:2,output:2,requests:8,revisions:0,effort:'involved'}
};

// A specific measurement, displayed without extrapolating it to user-selected tasks.
export const evidence = [{
  id:'gemini-median-2025',value:0.26,unit:'mL / median text prompt',metric:'on-site water consumption',
  energyValue:0.24,energyUnit:'Wh / median text prompt',provider:'Google',modelOrService:'Gemini Apps',
  workload:'Median text prompt, not an arbitrary task or image request',location:'Google production fleet',
  period:'May 2025',boundary:'Full-stack serving energy; on-site cooling water only',
  method:'Provider production measurement; median prompt',
  sourceUrl:'https://arxiv.org/abs/2508.15734',reviewedAt:'2026-12-15'
}];
