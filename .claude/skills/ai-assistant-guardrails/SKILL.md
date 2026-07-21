---
name: ai-assistant-guardrails
description: Use when designing, building, or reviewing the in-app AI Assistant feature (RAG pipeline, prompts, tool-calling, disclaimers). Encodes this project's requirements that the assistant only answer from credible grounded sources and carries appropriate legal/safety disclaimers. Not for Claude Code's own behavior — this is about the product we're building.
---

# AI Assistant Guardrails (product requirement, not a Claude Code setting)

This project's in-app AI Assistant has hard requirements from the spec. This
skill is reference material for building that feature correctly — use it
when writing the assistant's system prompt, RAG retrieval logic, tool
definitions, or UI around it.

## Grounding requirement

- The assistant must only state factual claims (nutrition facts, exercise
  guidance, health-adjacent info) that trace back to a source in our curated
  knowledge base (e.g., USDA nutrition data, established exercise-science
  references we've selected).
- If a user's question isn't covered by retrieved context, the assistant
  should say it doesn't have grounded information rather than filling the
  gap from general model knowledge.
- Build this as an actual RAG check, not just a prompt instruction: retrieval
  should return "no relevant result" as a valid outcome, and the system
  prompt should tell the model what to do with that outcome (decline to
  answer specifically, offer to help with something it can ground).

## Required disclaimers

- The Assistant UI must visibly carry a disclaimer at all times it's open —
  e.g., "AI can make mistakes. Not a substitute for medical advice." This is
  a legal/product requirement, not optional copy.
- Any response touching health, injury, medical symptoms, or diagnosis should
  redirect to a professional rather than answering directly, even if the
  knowledge base contains related info — the boundary is medical advice, not
  just "sourced or not."

## Tool-use scope

- The assistant can read the user's own logged data (workouts, meals,
  weight) and call app functions (e.g., suggest next workout) — this is
  allowed and encouraged per the spec.
- The assistant should not take actions that modify user data without an
  explicit user request in that turn (e.g., don't auto-log a workout the
  user just asked about).

## When building/reviewing this feature, check for

- [ ] Retrieval failure path handled (not silently hallucinating)
- [ ] Disclaimer visible in the assistant UI on every screen it appears
- [ ] Medical-advice boundary enforced regardless of source grounding
- [ ] Tool calls that only read data by default; writes require explicit ask
- [ ] A few test prompts logged showing correct refusal behavior (useful
      both for your own confidence and as a demonstrable eval for a resume/
      portfolio writeup)