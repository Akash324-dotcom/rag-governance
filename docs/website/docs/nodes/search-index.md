---
architecture: ../../../../architectures/rag-system.arch.json
node-id: search-index
id: "search-index"
title: "FAISS Search Index"
---

# FAISS Search Index

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>search-index</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>FAISS Search Index</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Stores paper chunks and finds the closest matches to a question</td>
        </tr>
        <tr>
            <th>Node Type</th>
            <td>database</td>
        </tr>
        </tbody>
    </table>
</div>

## Interfaces
<p class="empty-message">No interfaces defined.</p>

## Related Nodes
```mermaid
graph TD;
search-index["FAISS Search Index"]:::highlight;
answer-model["Answer Model (TinyLlama-1.1B)"] -- Connects --> search-index["FAISS Search Index"];
search-index["FAISS Search Index"] -- Connects --> faithfulness-checker["Faithfulness Checker (BART)"];
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
