---
architecture: ../../../../architectures/rag-system.arch.json
relationship-id: search-index-to-faithfulness-checker
id: "search-index-to-faithfulness-checker"
title: "Search Index To Faithfulness Checker"
---

# Search Index To Faithfulness Checker

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>search-index-to-faithfulness-checker</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>The search index supplies paper chunks to the faithfulness checker as evidence</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
search-index["FAISS Search Index"] -- Connects --> faithfulness-checker["Faithfulness Checker (BART)"];
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
