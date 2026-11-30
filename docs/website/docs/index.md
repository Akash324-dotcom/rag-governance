---
architecture: ../../../architectures/rag-system.arch.json
id: index
title: Welcome to CALM Documentation
sidebar_position: 1
slug: /
---

# Welcome to CALM Documentation

This documentation is generated from the **CALM Architecture-as-Code** model.

## High Level Architecture
```mermaid
---
config:
  theme: base
  themeVariables:
    fontFamily: -apple-system, BlinkMacSystemFont, 'Segoe WPC', 'Segoe UI', system-ui, 'Ubuntu', sans-serif
    darkMode: false
    fontSize: 14px
    edgeLabelBackground: '#d5d7e1'
    lineColor: '#000000'
---
%%{init: {"layout": "elk", "flowchart": {"htmlLabels": false}}}%%
flowchart TB
classDef boundary fill:#e1e4f0,stroke:#204485,stroke-dasharray: 5 4,stroke-width:1px,color:#000000;
classDef node fill:#eef1ff,stroke:#007dff,stroke-width:1px,color:#000000;
classDef iface fill:#f0f0f0,stroke:#b6b6b6,stroke-width:1px,font-size:10px,color:#000000;
classDef highlight fill:#fdf7ec,stroke:#f0c060,stroke-width:1px,color:#000000;


    answer-model["Answer Model (TinyLlama-1.1B)"]:::node
    search-index["FAISS Search Index"]:::node
    faithfulness-checker["Faithfulness Checker (BART)"]:::node

    answer-model -->|"The answer step gets matching chunks from the search index"| search-index
    answer-model -->|"The answer model sends its answer to the faithfulness checker to be verified"| faithfulness-checker
    search-index -->|"The search index supplies paper chunks to the faithfulness checker as evidence"| faithfulness-checker



```

## Nodes
- [FAISS Search Index](nodes/search-index.md)
- [Answer Model (TinyLlama-1.1B)](nodes/answer-model.md)
- [Faithfulness Checker (BART)](nodes/faithfulness-checker.md)

## Relationships
- [Model To Index](relationships/model-to-index.md)
- [Answer Model To Faithfulness Checker](relationships/answer-model-to-faithfulness-checker.md)
- [Search Index To Faithfulness Checker](relationships/search-index-to-faithfulness-checker.md)

## Flows
_No flows defined._

## Metadata
<p class="empty-message">No metadata defined.</p>

## ADRs
_No ADRs defined._
