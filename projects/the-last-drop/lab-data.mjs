// Values are published examples in their original, incompatible measurement boundaries.
export const studies={
  google:{
    name:'Gemini Apps · median text prompt',value:'0.26 mL',label:'on-site cooling water consumption',energy:'0.24 Wh full-stack serving energy',
    period:'May 2025',source:'https://arxiv.org/abs/2508.15734',
    scope:'Measured for the median Gemini Apps text prompt in Google’s production fleet. The water value is on-site cooling consumption; water associated with electricity generation is not included.',
    method:'Provider production measurement. A median prompt is not a rate for every task, model or location.'
  },
  mistral:{
    name:'Le Chat · 400-token response',value:'45 mL',label:'life-cycle water consumption',energy:null,
    period:'Published July 2025',source:'https://mistral.ai/news/our-contribution-to-a-global-environmental-standard-for-ai/',
    scope:'Mistral’s life-cycle assessment for a Le Chat response of about 400 tokens. Includes upstream impacts and excludes the user’s device. The source does not publish an on-site versus electricity water split for this response.',
    method:'Provider life-cycle assessment. This is a different service, workload and boundary from Google’s on-site cooling figure.'
  }
};
export const tasks={
  answer:{name:'Quick answer',detail:'A short text exchange can be enough for a focused question.',choice:'Ask a clear question and verify the answer. Published examples do not determine this request’s footprint.',effort:'quick'},
  summary:{name:'Document summary',detail:'A longer input and chosen output length change the work requested.',choice:'Specify the summary length you actually need. Neither published figure measures this exact task.',effort:'involved'},
  email:{name:'Draft + revise',detail:'Each revision is another run. Reviewing a draft may avoid an unnecessary repeat.',choice:'Give the relevant context before asking for revisions. The water difference is unknown.',effort:'involved'},
  analysis:{name:'Complex analysis',detail:'Multi-step work can require more generation and a more capable model.',choice:'Use the capability that gives a useful result, then inspect it before repeating.',effort:'extended'},
  image:{name:'Generate an image',detail:'Image generation uses a different type of workload from the published text-response examples.',choice:'Make the brief specific and review the result before generating variations. No image water figure is inferred here.',effort:'extended'},
  repeated:{name:'Repeated workflow',detail:'Automation can run many times. Frequency matters even when a single run is small.',choice:'Review frequency and duplicate runs. A provider-specific measurement is needed to quantify any water effect.',effort:'extended'}
};
export const pathways={
  cooling:{title:'On-site cooling',copy:'Data centers may consume water while removing heat from equipment. Google’s 0.26 mL figure measures this pathway for its median Gemini Apps text prompt. It does not include electricity-associated water.'},
  electricity:{title:'Electricity generation',copy:'Power generation can consume water upstream. The amount depends on the grid, time and location. The Google example does not provide a water value for this pathway; Mistral’s life-cycle value does not break it out.'},
  both:{title:'Two pathways, different boundaries',copy:'Cooling and electricity can both affect water resources. The published examples count different things, so their values cannot be stacked or treated as a like-for-like model comparison.'}
};
