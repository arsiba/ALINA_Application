# ALINA – LLM Privacy Awareness Assessment

**ALINA** is a research application developed as part of the bachelor's thesis:

**The Awareness-Gap in LLMs: Design, Entwicklung und Evaluierung einer Softwareanwendung zur Messung des Nutzerbewusstseins über implizit abgeleitete personenbezogene Daten aus LLM-Interaktionen**

The name **ALINA** is derived from the thesis title:

**A**wareness-Gap in **L**LMs: Design, Entwicklung und Evaluierung einer Softwareanwendung zur Messung des Nutzerbewusstseins über **I**mplizit abgeleitete personenbezogene Date**N** aus LLM-Inter**A**ktionen.

## About

ALINA measures how closely participants' expectations of correct personal
inferences agree with their ratings of the answers their large language model
(LLM) application produces in response to a standardized study prompt. The
measure covers eight personal attribute categories and reflects the response in
that session. The response can include information participants shared explicitly
in earlier conversations.

## Research Approach

1. **Record expectations.** Participants select their age group and most-used
   LLM application. For each category, they indicate whether they expect a correct
   inference at the required level of precision, then review and submit their
   answers and background information.
2. **Request and import the response.** Participants run the study prompt in
   their selected LLM application and paste its JSON response into ALINA. ALINA
   checks and displays the imported values in the browser.
3. **Rate the answers and see the results.** Participants use their own knowledge
   to mark each provided value as correct or incorrect, or choose the
   invalid/abstain option. They review and submit their ratings and the response
   status for each category.
   ALINA compares the ratings and statuses with their original expectations and
   calculates the personal Awareness Score in the browser.

### Results configuration

Copy `.env.example` to `.env` for local development (`cp .env.example .env`).
Rails loads `.env` automatically in development and test; existing environment
variables take precedence. The local file is ignored by Git, while `.env.example`
is versioned.

Set `RESULTS_MIN_PARTICIPANTS=10` in `.env` (10 is the default), then restart Rails.
In production, set the variable in the server environment. The value must be a positive integer; invalid values prevent
startup. Only completed assessments of `Assessment::INSTRUMENT_VERSION` count.
Below the threshold the response contains no participant counts, rates or subgroup
data. The server enforces the threshold for both initial HTML and Inertia requests,
ignores client-supplied filters and sends `Cache-Control: no-store`.

## Technology

Built with Ruby on Rails, Svelte, and Inertia.js.

## Development

This repository was bootstrapped using the [Rails + Svelte starter template](https://github.com/georgekettle/rails_svelte).

## Local test pipeline

Run all checks with:

```sh
bin/test
```

Runs linting, security analysis, the production frontend build, Rails checks, and
RSpec. Chromium tests run when browser specs exist. GitHub Actions runs these checks
for every push and pull request. The former pre-commit hook has been removed;
existing clones can clear its configuration with `git config --unset core.hooksPath`.

Run `bin/evaluate` for the requirement-based evaluation report; see the
[evaluation documentation](spec/evaluation/README.md) and
[criteria matrix](spec/evaluation/KRITERIEN.md).

The complete k6 load test report for `v0.1.0` (setup, acceptance criteria and all
386 capacity runs, in German) is available as
[PDF](docs/evaluation/k6-lasttestprotokoll.pdf).

## CI, images and releases

The [GitHub repository](https://github.com/arsiba/ALINA_Application) is the primary
remote. CI runs linting, Brakeman, npm vulnerability checks, Rails checks, frontend
builds, RSpec and Chromium tests. Evaluation reports are also generated when
`bin/evaluate` exists. Logs and evidence are retained as workflow artifacts for 14 days.
The production Docker image must build and pass HTTP and asset smoke tests.

Successful pushes to `main` publish `ghcr.io/arsiba/alina_application:main` and
`sha-<full commit>`. To release a tested commit on `main`, push a version tag:

```sh
git tag v1.0.0
git push origin v1.0.0
```

The tag workflow repeats the checks, validates that the commit belongs to `main`,
publishes the versioned image and `latest`, then creates a GitHub Release with
generated notes. Use `vMAJOR.MINOR.PATCH`; `latest` tracks the last released tag.
Publishing uses the built-in `GITHUB_TOKEN`; no registry password is required.
Pull requests build and test images without publishing them. Weekly CI reruns
security checks. Dependabot opens weekly updates for Bundler, npm, Actions and
Docker; `.npmrc` preserves the existing legacy peer dependency resolution.

Run a published image behind an HTTPS reverse proxy with a persistent SQLite volume:

```sh
docker run -d -p 8080:80 -v alina-storage:/rails/storage \
  -e SECRET_KEY_BASE="$(openssl rand -hex 64)" \
  ghcr.io/arsiba/alina_application:main
```

Keep `SECRET_KEY_BASE` stable across restarts in your deployment's secret store.
The container prepares its databases on startup. TLS termination is required by
Rails' production SSL configuration. Releases publish artifacts; deployment remains
a separate operational step.

---

<sub>This README was generated with the assistance of AI.</sub>
