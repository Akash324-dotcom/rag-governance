# STD-001: Faithfulness check for generated answers

**Status:** Draft

## Rule
Every generated answer must be checked, sentence by sentence, against the retrieved context before it is accepted. Any sentence not labelled "entailment" must be flagged to the user.

## Reason
The answer model can state facts the sources do not support. In project experiments, a stricter prompt did not stop invented attributions about who created PPO. The faithfulness check flagged a fabricated PPO claim as neutral (0.97).

## Scope
Applies to any system in this project where a model writes an answer using retrieved documents.

## Compliance check
- How to check: Run scripts/ask.py from RL-Paper-RAG without --check and look at the output under the answer.
- Pass: Every sentence in the answer shows a supported or FLAGGED label.
- Fail: Any sentence in the answer has no supported or FLAGGED label.

## Exceptions
- What: Sentences shorter than 16 characters are not checked.
- Why: Very short sentences often carry no fact.
- Risk: A short false claim can go unchecked.