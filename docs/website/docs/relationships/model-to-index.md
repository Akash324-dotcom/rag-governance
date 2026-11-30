---
architecture: ../../../../architectures/rag-system.arch.json
relationship-id: model-to-index
id: "model-to-index"
title: "Model To Index"
---

# Model To Index

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>model-to-index</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>The answer step gets matching chunks from the search index</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
answer-model["Answer Model (TinyLlama-1.1B)"] -- Connects --> search-index["FAISS Search Index"];
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
