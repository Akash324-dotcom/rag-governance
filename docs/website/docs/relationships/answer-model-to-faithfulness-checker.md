---
architecture: ../../../../architectures/rag-system.arch.json
relationship-id: answer-model-to-faithfulness-checker
id: "answer-model-to-faithfulness-checker"
title: "Answer Model To Faithfulness Checker"
---

# Answer Model To Faithfulness Checker

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>answer-model-to-faithfulness-checker</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>The answer model sends its answer to the faithfulness checker to be verified</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
answer-model["Answer Model (TinyLlama-1.1B)"] -- Connects --> faithfulness-checker["Faithfulness Checker (BART)"];
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>
