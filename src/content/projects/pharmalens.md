---
order: 4
name: PharmaLens
subtitle: Agentic Prescription-Safety Assistant
context: Innodata AI Catalyst ’26
teamSize: 4
summary: A software prototype that reads a prescription and shows a pharmacist potential risks, each with its source. Delivered as a web app and Android apps.
myPart: Owned the Patient Context and Review stages, built rule checks and led evaluation.
focus: [Agentic workflow design, Human-in-the-loop, Rule-based safety, Evaluation]
cardTags: [LangGraph, FastAPI, PostgreSQL, Next.js, Flutter]
stack: [Python, FastAPI, LangGraph, PostgreSQL, Next.js, Flutter]
problem: Pharmacists read handwritten prescriptions and brand names under time pressure, often without the patient’s history, so conflicts can be missed.
solution: Five agents read the prescription, match each medicine to its ingredient, add patient context, screen for risks and prepare a review. Fixed rules, not a language model, decide which alerts appear, and a pharmacist makes every decision.
teamScope: The team delivered the five-stage workflow, consent-based patient records, e-prescriptions, a knowledge base, monitoring, a Next.js web app and two Flutter Android apps.
contributions:
  - Owned the Patient Context and Review stages of the five-agent, human-in-the-loop LangGraph workflow.
  - Built the contraindication and dose-limit rules.
  - Led evaluation of the screening step.
diagram:
  caption: The five stages and two human pauses. A vision model is used only to read the image.
  steps:
    - { label: 1 · Capture, detail: A vision model reads the prescription image }
    - { label: 2 · Reconcile, detail: Matches names to a verified catalogue }
    - { label: Staff confirmation, detail: Uncertain fields are checked by a person, pause: true }
    - { label: 3 · Contextualize, detail: 'Allergies, medicines and conditions, read with consent', mine: true }
    - { label: 4 · Screen, detail: 'Fixed rules, including my contraindication and dose-limit checks', mine: true }
    - { label: 5 · Review, detail: Ranks alerts and records the decision, mine: true }
    - { label: Pharmacist decision, detail: 'Approve, override with a reason, or escalate', pause: true }
decisions:
  - title: Rules decide the alerts
    detail: A language model never decides what a pharmacist sees. The same input gives the same findings, and each finding names its rule and source.
  - title: Unknown stays unknown
    detail: Missing patient information is requested, and anything still unresolved becomes a “requires review” item instead of a guess.
  - title: Pauses that survive restarts
    detail: The LangGraph workflow checkpoints to PostgreSQL, so a review can wait for a person and resume later.
outcomes:
  - Screening agreed with the expected outcome on all 32 evaluation cases, with no alerts raised on the 8 clean cases.
  - The cases are synthetic and were written by the same team as the rules. They show the pipeline works, not that the ruleset is clinically complete.
note: PharmaLens is a software prototype. It is not clinically validated and must not be used for real medical decisions.
links:
  - { label: Source code, url: 'https://github.com/silham/teal-titans-uom' }
  - { label: Demo video, url: 'https://youtu.be/EkOqbe2sc9U' }
screenshots:
  - src: ../../assets/pharmalens/review.png
    alt: Pharmacist review screen showing a major allergy alert for amoxicillin, with the reason, advised action, highlighted prescription line and source.
    caption: Pharmacist review with a ranked alert and its source.
  - src: ../../assets/pharmalens/confirm.png
    alt: Staff confirmation screen with the prescription image and the medicine and strength fields highlighted for checking.
    caption: Staff confirm what was read before screening.
  - src: ../../assets/pharmalens/trace.png
    alt: Agent trace listing each workflow step and the tool it used.
    caption: Every review records how it was produced.
---
