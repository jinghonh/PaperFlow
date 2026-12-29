# Provider Backends

PaperFlow's `paperflow.providers` package supports text generation, embeddings
and optional [typed decisions](#decision-models). Each has independent settings.

## Why a provider abstraction

- **Reproducibility.** Tests and offline experiments must run without API
  credentials. The deterministic `mock` LLM and `hash` embedding fall back
  automatically when keys are missing or look like placeholders.
- **Cost control.** Switch between OpenAI, Anthropic, and local Ollama
  models without touching any agent code.
- **Latency control.** Use sentence-transformers locally for embeddings while
  keeping a remote LLM for generation.

## Configuration

The desktop settings panel saves provider choices to the runtime `.env` file.
The CLI reads the same variables.

```env
PAPERFLOW_LLM_PROVIDER=openai
PAPERFLOW_EMBED_PROVIDER=hash
PAPERFLOW_DECISION_ENABLED=false
```

`PAPERFLOW_*` variables are the canonical names for public configuration.
Legacy aliases such as `EMBEDDING_PROVIDER` remain accepted by older agent
paths, but new `.env` files should use `PAPERFLOW_*` consistently.

Each backend reads its own credentials. See
[configuration.md](configuration.md) for the full table.

Quick check:

```bash
paperflow doctor          # prints the resolved provider config
paperflow demo            # exercises both providers with deterministic input
```

Provider choice should follow the intended run mode:

| Run mode | LLM provider | Embedding provider | Notes |
| --- | --- | --- | --- |
| Install / GUI preview | `mock` | `hash` | No API calls and no model downloads |
| Normal API usage | `openai` or `anthropic` | `openai` | Recommended first production setup |
| Fully local usage | `ollama` | `ollama` or `sentence_transformers` | Requires local services or model weights |
| High-quality local embedding | any | `sentence_transformers` | `BAAI/bge-m3` downloads about 2.3GB first time |

`hash` is intentionally the no-download default. It keeps setup predictable,
but it is not a semantic embedding model.

## LLM backends

### OpenAI (`PAPERFLOW_LLM_PROVIDER=openai`)

```env
PAPERFLOW_LLM_PROVIDER=openai
PAPERFLOW_LLM_MODEL=gpt-4o-mini       # default
OPENAI_API_KEY=sk-...
OPENAI_BASE_URL=                      # any OpenAI-compatible gateway
OPENAI_API_TIMEOUT=60
```

Works with OpenAI proper, Azure OpenAI, DashScope, vLLM gateways, and any
service that speaks the OpenAI Chat Completions API.

### Anthropic (`PAPERFLOW_LLM_PROVIDER=anthropic`)

```env
PAPERFLOW_LLM_PROVIDER=anthropic
PAPERFLOW_LLM_MODEL=claude-haiku-4-5-20251001    # default
ANTHROPIC_API_KEY=sk-ant-...
ANTHROPIC_BASE_URL=                   # leave empty for default
ANTHROPIC_API_TIMEOUT=60
```

The Anthropic backend uses the Messages API and concatenates text content
blocks into a single string response.

### Ollama (`PAPERFLOW_LLM_PROVIDER=ollama`)

```env
PAPERFLOW_LLM_PROVIDER=ollama
PAPERFLOW_LLM_MODEL=qwen2.5:7b-instruct           # default
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_API_TIMEOUT=120
```

Calls `POST /api/generate` with `stream=false`. Make sure the model has been
pulled (`ollama pull qwen2.5:7b-instruct`) before running PaperFlow.

### Mock (`PAPERFLOW_LLM_PROVIDER=mock`)

Used automatically when an API-based provider is configured but credentials are
missing. Returns a deterministic SHA256-derived snippet:

```text
[mock-llm:8019ef425562] <first 120 chars of prompt>
```

Useful for CI, regression tests, and dry-runs where we only care that the
pipeline executes end-to-end.

## Embedding backends

### Hash (`PAPERFLOW_EMBED_PROVIDER=hash`)

```env
PAPERFLOW_EMBED_PROVIDER=hash
PAPERFLOW_EMBED_DIMENSIONS=768
```

Default for first-run demos and offline reproduction. It is a deterministic
SHA256-derived bit-pattern, unit-normalized to the configured dimension. It
does not download model weights and does not require credentials. It is not
semantically meaningful, so use OpenAI/Ollama/sentence-transformers for real
ranking quality.

### OpenAI (`PAPERFLOW_EMBED_PROVIDER=openai`)

```env
PAPERFLOW_EMBED_PROVIDER=openai
PAPERFLOW_EMBED_MODEL=text-embedding-3-small      # default
PAPERFLOW_EMBED_DIMENSIONS=1536
OPENAI_API_KEY=sk-...
```

When the model name starts with `text-embedding-3`, PaperFlow passes the
`dimensions` parameter so OpenAI's truncation matches your configured size.

### Ollama (`PAPERFLOW_EMBED_PROVIDER=ollama`)

```env
PAPERFLOW_EMBED_PROVIDER=ollama
PAPERFLOW_EMBED_MODEL=nomic-embed-text            # default
PAPERFLOW_EMBED_DIMENSIONS=768
OLLAMA_BASE_URL=http://localhost:11434
```

### sentence-transformers (`PAPERFLOW_EMBED_PROVIDER=sentence_transformers`)

```env
PAPERFLOW_EMBED_PROVIDER=sentence_transformers
PAPERFLOW_EMBED_MODEL=BAAI/bge-m3                 # high-quality local option
PAPERFLOW_EMBED_DIMENSIONS=1024
```

Multilingual, runs locally, and needs no embedding API key. This mode downloads
model weights the first time it is used. `BAAI/bge-m3` is about 2.3GB, so it is
better suited to stable local workstations than quick demos. Models from the
Qwen and BAAI families are loaded with `trust_remote_code=True` so custom model
classes work.

## Recommendation vectors

The daily pipeline embeds profile topics and papers with the configured
embedding service. With a hosted provider, the topic text is sent to that
provider along with requests for paper embeddings. When the model or vector
dimension changes, the next daily run rebuilds the interest vector from the
profile topics. Selections from other models still supply topic feedback.
`PAPERFLOW_EMBED_DIMENSIONS` takes precedence over the older `EMBEDDING_DIMENSIONS`.

## Vector resizing

If a backend returns a vector whose length differs from
`PAPERFLOW_EMBED_DIMENSIONS`, PaperFlow resizes it:

- **Smaller** → zero-pad on the right.
- **Larger** → bucket-average and unit-normalize.

This lets you swap embedding models without invalidating downstream code that
expects a fixed dimension. Note: **the embedding cache keys on content hash
plus model name**, so changing the embedding model effectively invalidates
the cache.

## Programmatic use

```python
from paperflow.providers import (
    load_provider_config,
    build_llm_provider,
    build_embedding_provider,
)

config = load_provider_config()
print(config.describe())
# llm=openai:gpt-4o-mini embed=hash:hash(768)

llm = build_llm_provider(config)
embed = build_embedding_provider(config)

response = llm.generate(
    "Summarize this paper:",
    system="You are a concise research assistant.",
    temperature=0.0,
    max_tokens=512,
)
print(response.text, response.prompt_tokens, response.completion_tokens)

vectors = embed.embed_batch(["paper title 1", "paper title 2"])
```

## Adding a new backend

1. Implement the protocol in `paperflow/providers/llm.py` or
   `paperflow/providers/embedding.py`. Keep the heavy SDK import local to the
   class constructor.
2. Add normalization in `paperflow/providers/config.py` so the backend name
   is recognized.
3. Register a default model and dimension if it's an embedding backend.
4. Wire it into `build_llm_provider` / `build_embedding_provider`.

The protocol-based design keeps the surface tiny — typically a 30–60 line
class plus one entry in each of the three places above.

## Decision models

Open **Settings → Decision model**. Select a provider, set the endpoint and
model if needed, then click **Test connection**. The test sends a fixed example
using the draft configuration, including when disabled. It does not save changes.
Check **Enable**, select features and click **Save decision settings**. These
settings apply to all users of this instance. Restart separate long-running
processes to pick up changes. Refresh a cached daily list to request new rankings.

| `PAPERFLOW_DECISION_PROVIDER` | Default model | Default base URL or required input |
| --- | --- | --- |
| `clef` | `clef-flash` | `http://127.0.0.1:11434/v1` for [local Ollama](https://docs.ollama.com/capabilities/decision) |
| `jev` | `jev-latest` | `https://api.typesafe.ai/v1` for [TypeSafe System One](https://docs.typesafe.ai/primitives/choice) |
| `openai` | `gpt-6-luna` | `https://api.openai.com/v1` for [OpenAI Decisions](https://developers.openai.com/api/docs/guides/decisions) |
| `systemone` | Required | Enter the base URL of a compatible server, including its API version |

Set `PAPERFLOW_DECISION_MODEL` and `PAPERFLOW_DECISION_BASE_URL` to override defaults.
PaperFlow appends `/systemone` or `/decisions` unless already present. For
[Cloudflare Workers AI](https://developers.cloudflare.com/workers-ai/models/clef-flash/)
use `clef` with the complete endpoint
`https://api.cloudflare.com/client/v4/accounts/<account_id>/ai/run/@cf/cloudflare/clef-flash`
and the matching model name. Put the token in `PAPERFLOW_DECISION_API_KEY`.
Local Ollama needs a running decision-capable server and a downloaded model.
No model is downloaded by PaperFlow. Leave the key empty for a keyless local
service. Use HTTPS for remote endpoints. Re-enter or clear the key when
changing providers or endpoints. Keep the runtime `.env` private.

### Feature and data controls

`PAPERFLOW_DECISION_ENABLED` defaults to `false`. When enabled,
`PAPERFLOW_DECISION_FEATURES` is a comma-separated list. The default is
`route,ranking,reading`. Set `none` to disable all tasks. Each selected task
sends its evidence to the configured endpoint.

| Feature | Evidence and effect |
| --- | --- |
| `route` | Classifies chat text as general, local Wiki or recent reading. Explicit mentions and user-selected scopes take precedence. |
| `ranking` | Rates titles and abstract excerpts against top profile topics. Changes the ranking score by at most 0.10 after eligibility filtering. Keeps must-read priority, original match scores, source constraints and topic diversity. |
| `reading` | Uses the same evidence to add reading advice to daily cards and adjust new report labels by at most one level. User-requested reading still runs. |
| `retrieval` | Reranks up to ten visible Wiki excerpts against the question. Pinned references stay first. |
| `intent` | Checks free-text preference requests in the coordinator, including temporary constraints. Existing topic names and aliases ground suggested changes. |
| `profile` | Checks inferred directions against cold-start descriptions. Explicit matches and manual edits are preserved. |
| `drift` | Compares short- and long-term topics when a shift is detected. Scales the temporary ranking bonus only. |
| `review` | Compares new report claims against limited abstract and PDF excerpts. Flags possible gaps for verification. This is a partial evidence check. |
| `notes` | When note sync review is enabled, assesses a staged Markdown diff excerpt for loss. Advisory only. Existing deletion checks remain in force. |

`PAPERFLOW_DECISION_LIMIT` sets the number of non-mandatory daily candidates
to assess per ranking pass (1–32, default 12, batches of four).
`PAPERFLOW_DECISION_TIMEOUT` is the HTTP timeout per call (1–60 seconds, default 8).
`PAPERFLOW_DECISION_THRESHOLD` defaults to 0.7 (0.5–1). Choice and score use
provider confidence. Binary questions use the larger of the two probabilities.
Tune this threshold against labeled examples. It does not measure observed accuracy.

By default `PAPERFLOW_DECISION_FALLBACK=existing` keeps the existing flow on
uncertainty, refusal, invalid responses or outages. With `llm`, low-confidence
judgments also send the evidence to the configured text LLM for an independent
vote. Only agreeing votes are accepted. This can add cost and latency.
Refusals and missing answers are never submitted for a second vote.
