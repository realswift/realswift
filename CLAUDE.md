# Claude Code — Plugin Marketplace Setup

This repository is configured with the **`alirezarezvani/claude-skills`** marketplace, providing 9 domain skill bundles (346 production-ready skills) for Claude Code.

## Marketplace Source

| Field | Value |
|-------|-------|
| Marketplace name | `claude-code-skills` |
| Repository | `alirezarezvani/claude-skills` |
| Manifest | `.claude-plugin/marketplace.json` |
| Version | `2.10.3` |

Configuration is stored in `.claude/settings.json`.

---

## Installed Plugins

### 1. `engineering-skills` — Core Engineering (32 skills)
**Source:** `./engineering-team`

**Skills:**
- `senior-architect`, `senior-frontend`, `senior-backend`, `senior-fullstack`, `senior-qa`, `senior-devops`, `senior-secops`
- `code-reviewer`, `senior-security`, `aws-solution-architect`, `azure-cloud-architect`, `gcp-cloud-architect`
- `google-workspace-cli`, `ms365-tenant-manager`, `snowflake-development`
- `tdd-guide`, `tech-stack-evaluator`, `epic-design`, `a11y-audit` (WCAG 2.2)
- `stripe-integration-expert`
- `senior-data-scientist`, `senior-data-engineer`, `senior-ml-engineer`, `senior-prompt-engineer`, `senior-computer-vision`
- Security suite: `adversarial-reviewer`, `ai-security`, `cloud-security`, `incident-response`, `red-team`, `threat-detection`

**Agents:** `cs-fullstack-engineer`, `cs-frontend-engineer`, `cs-backend-engineer`

**Slash commands:** `/cs:fullstack-review`, `/cs:frontend-review`, `/cs:backend-review`, `/cs:engineer-grill`

---

### 2. `engineering-advanced-skills` — POWERFUL-Tier (37 skills)
**Source:** `./engineering`

**Skills:**
- `agent-designer`, `agenthub` (multi-agent DAG orchestration), `autoresearch-agent`
- `rag-architect`, `llm-wiki`, `llm-cost-optimizer`, `prompt-governance`
- `database-designer`, `schema-designer`, `sql-assistant`, `migration-architect`
- `observability-designer`, `slo-architect`
- `ci-cd-pipeline-builder`, `mcp-server-builder`
- `api-design-reviewer`, `api-test-suite-builder`
- `dependency-auditor`, `changelog-generator`, `tech-debt-tracker`
- `ship-gate` (pre-production 8-category audit)
- `kubernetes-operator`, `helm-chart-builder`, `terraform-patterns`, `chaos-engineering`
- `feature-flags-architect`, `docker-development`
- `handoff`, `workflow-builder`, `write-a-skill`
- `karpathy-coder`, `grill-me`, `grill-with-docs`, `caveman`
- `security-guidance`, `statistical-analyst`, `universal-scraping-architect`

---

### 3. `product-skills` — Product Management (13+ skills)
**Source:** `./product-team`

**Skills:**
`product-manager-toolkit`, `agile-product-owner`, `product-strategist`, `ux-researcher-designer`,
`ui-design-system`, `competitive-teardown`, `landing-page-generator`, `saas-scaffolder`,
`product-analytics`, `experiment-designer`, `product-discovery`, `roadmap-communicator`,
`code-to-prd`, `research-summarizer`, `apple-hig-expert`, `spec-to-repo`

**Agents:** `cs-product-manager`, `cs-agile-product-owner`, `cs-product-strategist`, `cs-ux-researcher`, `cs-product-analyst`

**Slash commands:** `/rice`, `/okr`, `/persona`, `/user-story`, `/competitive-matrix`, `/prd`, `/sprint-plan`, `/code-to-prd`

---

### 4. `marketing-skills` — Marketing (44 skills, 8 pods)
**Source:** `./marketing-skill`

**Pods:**
- **Content** — `content-production`, `content-strategy`
- **SEO + AEO** — `seo-audit`, `aeo` (Answer Engine Optimization)
- **CRO** — `page-cro`
- **Channels** — `x-twitter-growth`
- **Growth** — `pricing-strategy`
- **Intelligence** — `marketing-context`
- **Sales enablement** — proposal & collateral workflows
- **Marketing ops** — `marketing-ops` (routing orchestrator)

**Python tools:** 59 stdlib-only automation scripts

---

### 5. `ra-qm-skills` — Regulatory & Quality (14 skills)
**Source:** `./ra-qm-team`

**Skills:**
- Leadership: `regulatory-affairs-head`, `quality-manager-qmr`
- Quality systems: `quality-manager-qms-iso13485`, `capa-officer`, `quality-documentation-manager`
- Risk & security: `risk-management-specialist`, `information-security-manager-iso27001`
- Regulatory: `mdr-745-specialist`, `fda-consultant-specialist`
- Audit: `qms-audit-expert`, `isms-audit-expert`, `gdpr-dsgvo-expert`, `soc2-compliance`

**Frameworks:** ISO 13485, ISO 14971, MDR 2017/745, FDA 510(k)/PMA, ISO 27001, GDPR/DSGVO, SOC 2

---

### 6. `pm-skills` — Project Management (6+ skills)
**Source:** `./project-management`

**Skills:** `senior-pm`, `scrum-master`, `jira-expert`, `confluence-expert`, `atlassian-admin`, `atlassian-templates`

**Agent:** `cs-project-manager`

**Slash commands:** `/sprint-health`, `/project-health`, `/retro`

**Integration:** Atlassian Remote MCP Server (Jira + Confluence automation, OAuth handled automatically)

---

### 7. `c-level-skills` — C-Level Advisory (33+ skills)
**Source:** `./c-level-advisor`

**Role skills (15):** CEO, CTO, COO, CPO, CMO, CFO, CRO, CISO, CHRO, General Counsel, Chief Data Officer, Chief AI Officer, Chief Customer Officer, VP of Engineering, Executive Mentor

**Strategic tools:** board-deck-builder, scenario-war-room, competitive-intel, m-and-a-playbook, decision-logger, culture-frameworks

**Agents (15):**
`cs-ceo-advisor`, `cs-cto-advisor`, `cs-cfo-advisor`, `cs-cmo-advisor`, `cs-cro-advisor`,
`cs-cpo-advisor`, `cs-coo-advisor`, `cs-chro-advisor`, `cs-ciso-advisor`, `cs-chief-of-staff`,
`cs-general-counsel-advisor`, `cs-cdo-advisor`, `cs-caio-advisor`, `cs-cco-advisor`, `cs-vpe-advisor`

**Office hours:** `/cs:office-hours`, `/cs:cfo-review`, `/cs:cmo-review`, `/cs:cpo-review`, `/cs:cro-review`, `/cs:cto-review`, `/cs:ciso-review`, `/cs:gc-review`

**Strategic sprint:** `/cs:brief` → `/cs:boardroom` → `/cs:decide` → `/cs:execute` → `/cs:post-mortem`

**Meta:** `/cs:founder-mode`, `/cs:onboard`, `/cs:cross-eval`, `/cs:freeze`

**Executive Mentor:** `/em:challenge`, `/em:board-prep`, `/em:hard-call`, `/em:stress-test`, `/em:postmortem`

---

### 8. `business-growth-skills` — Business & Growth (5 skills)
**Source:** `./business-growth`

**Skills:** `customer-success-manager`, `sales-engineer`, `revenue-operations`, `contract-proposal-writer`

**Python tools (9):** Health Score Calculator, Churn Risk Analyzer, Expansion Opportunity Scorer, RFP Response Analyzer, Competitive Matrix Builder, POC Planner, Pipeline Analyzer, Forecast Accuracy Tracker, GTM Efficiency Calculator

---

### 9. `finance-skills` — Finance (3 skills)
**Source:** `./finance`

**Skills:** `financial-analyst`, `saas-metrics-coach`, `business-investment-advisor`

**Slash commands:** `/financial-health`, `/saas-health`

**Python tools (7):** Ratio Calculator, DCF Valuation, Budget Variance Analyzer, Forecast Builder, SaaS metrics suite

---

## Quick Start

Skills ship from the upstream repository. To use any skill, reference it by name and Claude will apply the skill's workflows, decision frameworks, and best practices.

**Example usage:**
- "Act as `senior-fullstack` and scaffold a Next.js + FastAPI project"
- "Run `/cs:founder-mode` to route my strategic question to the right C-suite advisor"
- "Use `slo-architect` to design SLOs and error budgets for my API"
- "Apply `ra-qm-skills/mdr-745-specialist` for EU MDR compliance review"
- "Run `/financial-health` on my P&L data"

## Updating

```
/plugin update engineering-skills@claude-code-skills
/plugin update --all
```

## References

- Marketplace source: https://github.com/alirezarezvani/claude-skills
- Full skill catalog: https://github.com/alirezarezvani/claude-skills/blob/main/README.md
- Installation docs: https://github.com/alirezarezvani/claude-skills/blob/main/INSTALLATION.md
