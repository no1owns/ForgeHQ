# The Last Drop

An interactive planetary water story with a 3D Earth, freshwater comparisons, illustrative food and AI infrastructure pathways, a published-evidence explorer, a water-stress outlook, and an ancient-Mars coda. The static page runs at `projects/the-last-drop/` on GitHub Pages.

## Run locally

Serve the repository with a static HTTP server and open `projects/the-last-drop/`. ES modules and textures require HTTP rather than a `file://` URL.

## What the interactions mean

- **Water share:** The labels use USGS planetary figures. The small comparison spheres are enlarged for legibility and explicitly labeled. They do not show local usable water.
- **Food and AI pathways:** Clicking a step updates the selected marker, text beside the globe, and mobile focus card. Routes are illustrative, not mapped real-world locations or measured flows. The AI route distinguishes on-site cooling from water associated with electricity generation. Manufacturing is not presented as part of every response's operational route.
- **Water and AI evidence explorer:** `lab-data.mjs` holds two separately scoped provider figures. Google's measured 0.26 mL of on-site cooling water applies to the median Gemini Apps text prompt in May 2025, alongside 0.24 Wh full-stack serving energy. Mistral's life-cycle assessment estimates 45 mL of water consumption for a Le Chat response of about 400 tokens, excluding the user's device. The numbers differ in workload and accounting boundary. They are selectable examples, **not** a model ranking or values assigned to visitor-selected tasks. The visual changes pathway focus and task context, but never converts a token count into water.
- **Water stress:** WRI Aqueduct 4.0 describes around half of the world's population exposed to water stress for at least one month annually; by 2050, that share could be closer to 60%. The ten-dot graphic and text update together. Dots represent people, not places or planetary water volume. The 2050 value is scenario-based, not a local forecast. We removed the unsupported 2025–2100 scrubber and fictional scenario wash.
- **Mars:** The wetter surface texture is an artistic interpretation grounded in evidence of ancient Martian water, not a forecast of Earth's future.

## Sources and boundaries

- [USGS: How much water is there on Earth?](https://www.usgs.gov/water-science-school/science/how-much-water-there-earth)
- [FAO AQUASTAT](https://www.fao.org/aquastat/)
- [Berkeley Lab: Water use of data center workloads](https://eta.lbl.gov/publications/water-use-data-center-workloads)
- [Google: Measuring the environmental impact of delivering AI at Google Scale](https://arxiv.org/abs/2508.15734)
- [Mistral AI: Our contribution to a global environmental standard for AI](https://mistral.ai/news/our-contribution-to-a-global-environmental-standard-for-ai/)
- [WRI: Aqueduct 4.0 technical note](https://www.wri.org/research/aqueduct-40-updated-decision-relevant-global-water-risk-indicators)
- [NASA: Ancient Mars water](https://www.nasa.gov/news-release/nasa-research-suggests-mars-once-had-more-water-than-earths-arctic-ocean/)

To add a published AI measurement, create a record in `lab-data.mjs` with service, measured task, water metric, unit, date, boundary, method, exclusions, and primary source. Review whether it can be displayed without implying a comparison to a different boundary. The interface does not accept user-entered data, compute personal water savings, or store task choices.
