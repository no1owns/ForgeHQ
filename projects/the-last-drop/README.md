# The Last Drop

An interactive planetary water story with a 3D Earth, freshwater comparisons, conceptual food and AI infrastructure pathways, and illustrative future scenarios. The static page runs at `projects/the-last-drop/` on GitHub Pages.

## Run locally

Serve the repository with any static HTTP server and open `projects/the-last-drop/`. ES modules and textures require HTTP rather than a `file://` URL.

## Interpretation

The AI pathway is conceptual. The Water and AI Lab describes workload inputs, displays one scoped published measurement, and optionally calculates a conditional operational water estimate from user-supplied operating data. It does not calculate water consumed from a prompt or token count. Mobile comparison bubbles are enlarged to remain visible. Scenario color washes show possible conditions, not mapped forecasts. Sources and methods are linked in the page.

## Water and AI Lab

The Lab sits after the AI pathway in the scroll story and can be opened directly with `#waterAiLab`. Task presets in `lab-data.mjs` describe possible workflows, not observed model consumption. Request count, revisions, length, modality, and effort have no water conversion factor. The visual streams are metaphors for on-site cooling and water associated with electricity generation, and do not indicate a serving location or volume. The optional practice selection stays in browser local storage.

The only bundled published measurement is Google's median Gemini Apps text prompt in May 2025: 0.24 Wh full-stack serving energy and 0.26 mL on-site cooling water, as reported in [the provider's research paper](https://arxiv.org/abs/2508.15734). It is displayed as an independent example and never multiplied by the selected number of requests or applied to image generation, reasoning, or another provider. The [Berkeley Lab review](https://eta.lbl.gov/publications/water-use-data-center-workloads) explains why site, grid, cooling and workload conditions matter.

## Conditional calculation

`lab-calc.mjs` accepts measured energy per task in Wh, its source URL and boundary (`it` or `facility`), a sourced on-site **consumption** factor in L/kWh with its denominator, a sourced electricity-associated **consumption** factor in L/kWh of facility energy, serving location, period, and PUE where needed. Missing fields produce no estimate. Users must verify that sources describe the same serving conditions; the app cannot verify their claims. It does not conflate consumption with withdrawal.

1. Convert Wh to kWh by dividing by 1,000.
2. If energy is IT-only, facility energy = IT energy × PUE. If energy is already facility-wide, do not apply PUE again. A facility energy figure needs PUE to derive IT energy when an on-site factor's denominator is IT.
3. On-site consumption = energy matching the on-site factor denominator × that factor.
4. Electricity-associated consumption = facility energy × the electricity factor.
5. Add compatible components to display conditional operational consumption. The calculation excludes training, hardware manufacturing, personal devices, and network effects. It does not locate any visitor's actual request.

Comparison reports a numeric difference only when both inputs are calculated under compatible boundaries. If the workload changes but the measured energy input is reused unchanged, it shows no water difference. The numbers are conditional on the visitor's supplied factors, not verified provider telemetry or proven savings.

## Updating evidence

Add a record to `evidence` in `lab-data.mjs` with value, unit, metric, provider, model or service, workload, location, period, measurement boundary, method, source URL and review date. Check the research paper and its exact boundary before showing a measurement in the UI. Updating the measured example does not change the scenario calculation module or the illustrative planet visual. Run `node --test projects/the-last-drop/lab-calc.test.mjs` from the repository root after changing conversion rules.
