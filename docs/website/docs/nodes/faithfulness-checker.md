---
architecture: ../../../../architectures/rag-system.arch.json
node-id: faithfulness-checker
id: "faithfulness-checker"
title: "Faithfulness Checker (BART)"
---

# Faithfulness Checker (BART)

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>faithfulness-checker</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Faithfulness Checker (BART)</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>BART-large-MNLI model that compares a paper chunk (evidence) with the model&#x27;s answer (claim) and returns entailment (supported), neutral (not shown either way) or contradiction, each with a score</td>
        </tr>
        <tr>
            <th>Node Type</th>
            <td>model</td>
        </tr>
        </tbody>
    </table>
</div>

## Interfaces
<p class="empty-message">No interfaces defined.</p>

## Related Nodes
```mermaid
graph TD;
faithfulness-checker["Faithfulness Checker (BART)"]:::highlight;
answer-model["Answer Model (TinyLlama-1.1B)"] -- Connects --> faithfulness-checker["Faithfulness Checker (BART)"];
search-index["FAISS Search Index"] -- Connects --> faithfulness-checker["Faithfulness Checker (BART)"];
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
