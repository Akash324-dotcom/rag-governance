---
architecture: ../../../../architectures/rag-system.arch.json
node-id: answer-model
id: "answer-model"
title: "Answer Model (TinyLlama-1.1B)"
---

# Answer Model (TinyLlama-1.1B)

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>answer-model</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Answer Model (TinyLlama-1.1B)</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>A model that takes a question and a set of paper chunks and returns an answer</td>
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
answer-model["Answer Model (TinyLlama-1.1B)"]:::highlight;
answer-model["Answer Model (TinyLlama-1.1B)"] -- Connects --> search-index["FAISS Search Index"];
answer-model["Answer Model (TinyLlama-1.1B)"] -- Connects --> faithfulness-checker["Faithfulness Checker (BART)"];
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
