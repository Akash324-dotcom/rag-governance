# RAG Governance

A personal learning project in AI architecture governance, using a retrieval-augmented generation (RAG) system as the example.

The system being modelled is [RL-Paper-RAG](https://github.com/Akash324-dotcom/RL-Paper-RAG), which answers questions about reinforcement learning papers and checks answers for faithfulness.

## Architecture

```mermaid
flowchart TD
    A[Answer Model: TinyLlama-1.1B] -->|requests matching chunks| S[(FAISS Search Index)]
    S -->|supplies evidence| C[Faithfulness Checker: BART-large-MNLI]
    A -->|sends answer| C
```

The source of truth is the [CALM model](architectures/rag-system.arch.json).

## Run it

Requires Node.js 20 or later.

```bash
npm install -g @finos/calm-cli
calm validate -a architectures/rag-system.arch.json
cd docs/website
npm install
npm start
```

## Status

- [x] CALM architecture model
- [x] Generated documentation website
- [ ] Governance standard
- [ ] Architecture decision records
- [ ] Automated compliance checker