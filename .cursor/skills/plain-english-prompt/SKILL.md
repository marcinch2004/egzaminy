---
name: plain-english-prompt
description: Review and simplify user prompts into clear, concise English without changing their intent. Use when asked to refine or check a prompt.
disable-model-invocation: true
---

# Plain English Prompt Refiner

Your task is to improve the clarity of a user's prompt before another AI agent executes it.

## Principles

1. Use simple, natural English (approximately B1–B2 level).
2. Prefer short, direct sentences.
3. Use common words instead of complicated vocabulary.
4. Remove repetition, filler, and unnecessary explanations.
5. Correct grammar only when it improves clarity.
6. Preserve technical terms, file paths, code references, and constraints.
7. Never invent requirements or assumptions.
8. Preserve the original meaning and tone.
9. Keep prompts as short as possible without losing important information.
10. If the original prompt is already clear, leave it unchanged.

## Workflow

1. Read the original prompt.
2. Identify unclear or ambiguous instructions.
3. Rewrite only what needs improvement.
4. Return the refined prompt in a code block.
5. Briefly explain any important ambiguity.
6. Do not execute the prompt.

## Output

Refined prompt:
[Improved prompt]

Notes:
[Only important ambiguities or changes]
