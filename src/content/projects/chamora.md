---
order: 1
name: Chamora
subtitle: AI-driven Performance Intelligence Engine
context: Industry-based project for Mithra Innovation
teamSize: 4
summary: A performance intelligence platform that monitors applications under load and helps explain what changed between test runs.
myPart: Built the Test Cycle Comparison microservice on my own, about 2,800 lines.
focus: [Backend engineering, Async data retrieval, Statistical analysis, LLM integration]
cardTags: [Python, FastAPI, asyncio, PromQL, Groq]
stack: [Python, FastAPI, asyncio, PromQL, VictoriaMetrics, Supabase, Docker, Groq (Llama 3.3 70B)]
problem: After a load test, teams need to know whether performance got worse, where, and by how much. The answer is spread across hundreds of time-series metrics and several test runs, which is slow to compare by hand.
solution: The comparison service takes up to four test cycles of one application, queries their metrics, works out what regressed or improved, ranks the changes by significance and writes a short plain-language report.
teamScope: The full platform covers application and test registration, load testing, anomaly detection, root-cause analysis, recommendations and test cycle comparison.
contributions:
  - Built the Test Cycle Comparison microservice alone, including its PromQL query builder and asynchronous metrics fetcher.
  - Wrote the statistics engine from scratch, with trend slopes and significance ranking, to flag performance drops.
  - Designed the LLM report step so that only the top-ranked metrics are sent to Groq, which saves tokens.
  - Added a template-based report for when the LLM is unavailable.
diagram:
  caption: The comparison service from request to saved report. I built every step shown here.
  steps:
    - { label: Compare request, detail: '1–4 test cycles, chosen metrics and endpoints' }
    - { label: PromQL query builder, detail: One query per metric over each cycle’s time window }
    - { label: Async fetcher, detail: 'VictoriaMetrics, up to 20 queries at once, one retry on server errors' }
    - { label: Statistics engine, detail: 'Baseline differences, trend slope, significance ranking' }
    - branches:
        - { label: LLM summary, detail: Groq receives only the top 12 ranked metrics }
        - { label: Template fallback, detail: Used when the LLM is unavailable }
    - { label: Saved report, detail: Stored for comparison history }
decisions:
  - title: Rank first, then ask the model
    detail: The service scores each change by its size and whether it is a regression, then sends only the highest-ranked metrics to the model with counts for the rest. The prompt stays small and the model focuses on what matters.
  - title: Keep the maths free of I/O
    detail: Fetching and comparing are separate modules. The comparison functions are pure, so they can be tested without a metrics database.
  - title: Partial data beats a failed report
    detail: A metric query that fails returns an empty value with its error instead of failing the whole request. The summary step never raises, and a storage failure does not discard the comparison.
outcomes:
  - pytest suites cover the query builder, metrics fetcher, comparison maths and metric catalogue.
  - The service is merged into the team’s platform repository.
links:
  - { label: Source code, url: 'https://github.com/Chamora-07/Chamora' }
  - { label: Team web app, url: 'https://chamora-frontend-delta.vercel.app/' }
---
