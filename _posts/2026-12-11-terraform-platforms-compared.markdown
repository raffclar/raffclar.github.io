---
layout: single
classes: wide
title:  "HCP Terraform, Atlantis, ControlMonkey, Spacelift and TACOS compared"
date:   2026-12-11 14:00:00 +0000
categories: terraform infrastructure
---

I'm building TACOS, a self-hosted replacement for HCP Terraform. You change the hostname in your `cloud` block and nothing else. Terraform, OpenTofu, `terraform login`, go-tfe and the `hashicorp/tfe` provider keep working. This post compares it with the tools people move to today.

The timing matters. On 9 December 2026 HashiCorp suspended HCP Terraform after "unauthorized access within the HCP Terraform environment"<sup>[1]</sup>. Teams couldn't read their own state, so they couldn't apply or judge the blast radius. One person on Hacker News wrote that they "should never have let it leave buckets we control"<sup>[2]</sup>.

Key for every table:

* ✅ yes
* 🟡 partial, or only on a paid tier
* ❌ no

## The main comparison

| | HCP Terraform | Atlantis | ControlMonkey | Spacelift |
|---|:-:|:-:|:-:|:-:|
| Works with the `cloud` block and `terraform login` | ✅ | ❌ | ❌ | ❌ |
| Works with the `hashicorp/tfe` provider and go-tfe | ✅ | ❌ | ❌ own `cm` provider | ❌ |
| Self-hosted control plane | 🟡 TFE, by quote | ✅ | 🟡 claimed | 🟡 on request |
| State stays in storage you control | ❌ | ✅ | ✅ | ✅ |
| OpenTofu | ❌ | ✅ | ✅ | ✅ |
| Remote plan and apply | ✅ | ✅ | ✅ | ✅ |
| Plan output on the pull request | 🟡 status check and link | ✅ | 🟡 checks gate the merge | ✅ |
| Private module registry | ✅ | ❌ | ❌ | 🟡 Starter+ |
| Private provider registry | ✅ | ❌ | ❌ | 🟡 Business+ |
| Policy as code | 🟡 Sentinel, OPA, `tfpolicy` | ✅ Conftest | 🟡 built-in guardrails | 🟡 Rego, Starter+ |
| SSO (SAML or OIDC) | ✅ | ❌ | ✅ SAML | 🟡 SAML on Enterprise |
| SCIM | 🟡 Standard+ | ❌ | ❌ | 🟡 |
| Audit log | 🟡 Standard+ | ❌ | 🟡 claimed | 🟡 Enterprise |
| Drift detection | 🟡 top tier | 🟡 experimental | ✅ | 🟡 Business+ |
| Dynamic cloud credentials (OIDC) | ✅ | ❌ | ❌ | ✅ |
| Self-hosted agents | ✅ | ❌ runs on the server | ✅ | 🟡 Business+ |
| More than one server replica | ✅ | ❌ | ✅ SaaS on AWS | ✅ |
| Open source | ❌ | ✅ Apache-2.0 | ❌ | ❌ |
| What you pay for | Resources under management | Nothing | From $800/month<sup>[3]</sup> | Workers, from $399/month |

A few notes on the table:

* **ControlMonkey** keeps its docs behind a login. Its ❌ cells mean nothing public documents the feature: not its site, its AWS Marketplace listing, its trust centre or its own Terraform provider<sup>[7]</sup>. Its focus is drift remediation, code generation from existing cloud resources and cloud configuration backups. The $800 figure is from its own comparison page. Its pricing page only says "Contact Sales".
* **Atlantis** is a pull request bot, not a full platform. It has no state, no registry and no TFE API. It also stores locks and plans on local disk, so its docs recommend one replica<sup>[4]</sup>. SSO for its UI is its most upvoted open feature request after parallel plans, apply on merge and plugin cache fixes<sup>[5]</sup>.
* **Spacelift** keeps state in your own S3 if you want. That's why several people on Hacker News moved to it after the breach. It has its own object model (stacks, spaces, contexts), so you rewrite your setup instead of changing a hostname.
* **HCP Terraform** is the reference. Most of its 🟡 cells are features that depend on the Standard or Premium tier<sup>[6]</sup>.

## Other commercial platforms

| | env zero | Scalr | Harness IaCM | Firefly |
|---|:-:|:-:|:-:|:-:|
| Works with the `cloud` block | ✅ | ✅ | ❌ HTTP state backend only | ❌ |
| Self-hosted control plane | ❌ | ❌ | 🟡 | ❌ |
| State in your own bucket | 🟡 S3 only, through support | ✅ | ✅ | 🟡 |
| OpenTofu | ✅ | ✅ | ✅ | ✅ |
| Plan output on the pull request | ✅ | ✅ | ✅ | ✅ |
| Private module registry | ✅ | ✅ | ✅ | 🟡 on request |
| Private provider registry | ✅ | ✅ | 🟡 beta | ❌ |
| Policy as code | ✅ OPA | ✅ OPA | ✅ OPA | ✅ |
| SSO | ✅ | ✅ | ✅ | 🟡 Enterprise |
| SCIM | ✅ | 🟡 Enterprise | ✅ | 🟡 SAML only, users only |
| Audit log | ✅ | 🟡 Enterprise | ✅ | 🟡 Enterprise |
| Drift detection | ✅ | ✅ | ✅ | ✅ |
| Dynamic cloud credentials | ✅ | ✅ | 🟡 | ✅ |
| Self-hosted agents | ✅ | ✅ | ✅ | ✅ |
| What you pay for | Successful runs, from $1,000/month | Runs, $0.99 each | Active workspaces | Cloud assets |

Scalr is the closest to TACOS in spirit. It copies the HCP object model and its remote backend API. It's still SaaS, so the state custody question stays.

## Open-source and self-hosted projects

| | Atlantis | OTF | Terrakube | Terrapod | Digger / OpenTaco | Stategraph | Terramate |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| Model | PR bot | TFE clone | TFE-like platform | TFE-like platform | Runs in your CI | Runs in your CI | CLI in your CI |
| `cloud` block and `terraform login` | ❌ | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ |
| `hashicorp/tfe` provider | ❌ | 🟡 | ❌ | ❌ | ❌ | ❌ | ❌ |
| Stores state | ❌ | ✅ | ✅ | ✅ | 🟡 | ❌ | ❌ |
| Plan output on the pull request | ✅ | ❌ | ✅ | ✅ | ✅ | ✅ | 🟡 through CI |
| Policy as code | ✅ Conftest | ❌ | ✅ OPA | ✅ OPA | ✅ OPA | ✅ OPA | 🟡 Cloud only |
| More than one server replica | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ | ➖ |
| Licence | Apache-2.0 | MPL-2.0 | Apache-2.0 | MPL-2.0 | MIT + proprietary | MPL-2.0 + commercial | MPL-2.0 |
| Language | Go | Go | Java | Python | Go | OCaml | Go |

➖ means it doesn't apply. Terramate has no server.

OTF has the best TFE API fidelity of the open-source projects, but its last feature release was in June 2026. Terrakube is the most active full platform, but it only supports the part of the TFE API that the CLI uses. Nobody checks themselves against the go-tfe and `hashicorp/tfe` provider test suites, and that's what TACOS does.

## What TACOS does differently

* **Drop-in.** The go-tfe `v1.112.0` test suite and the `hashicorp/tfe` provider acceptance tests run against TACOS in CI. Every test has a recorded pass, fail or skip with a reason, so a regression fails the build.
* **Same auth.** API tokens have the HCP format and `terraform login` works. Teams, organisation tokens and the permission model match HCP.
* **Your state, your keys.** State lives in your own Postgres and disk, encrypted with AES-256-GCM. S3, GCS and Azure storage, cloud key managers and a full export with the server stopped are built and in review.
* **Outbound agents.** Agents long-poll the server, so no inbound port is opened into your network. Secrets are sealed to the agent with HPKE (hybrid public key encryption).
* **Terraform and OpenTofu.** Real end-to-end tests run on Terraform 1.17 and 1.10 and on OpenTofu 1.13 and 1.10. TACOS never bundles an engine. It downloads one and checks the signature.

## Where it stands

State, workspaces, projects, teams, tokens, variables, the private registry, agents and the core UI work on the main branch today. Remote runs, SSO and SCIM, dynamic credentials, the audit log, policy, VCS-driven runs and drift detection are in development. There's no release yet.

The breach changed what people ask for. Being able to read your own state when the vendor is down is now a requirement, not a nice-to-have.

1. **HCSEC-2026-64**, HashiCorp's security bulletin: <https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-9-2026/78844>
2. **Hacker News thread** on the suspension: <https://news.ycombinator.com/item?id=50825254>
3. **ControlMonkey's own comparison page** (vendor marketing): <https://controlmonkey.io/resource/spacelift-vs-terraform-cloud/>. Pricing page: <https://controlmonkey.io/pricing/>
4. **Atlantis deployment docs**: <https://www.runatlantis.io/docs/deployment.html>
5. **Atlantis issues by votes**: [#260](https://github.com/runatlantis/atlantis/issues/260), [#2172](https://github.com/runatlantis/atlantis/issues/2172), [#2242](https://github.com/runatlantis/atlantis/issues/2242), [#4452](https://github.com/runatlantis/atlantis/issues/4452)
6. **Pricing and tiers**: <https://developer.hashicorp.com/terraform/cloud-docs/overview>, <https://spacelift.io/pricing>, <https://www.envzero.com/pricing>, <https://scalr.com/pricing>
7. **ControlMonkey public sources**: <https://controlmonkey.io/integrations/>, <https://trust.controlmonkey.io/>, <https://aws.amazon.com/marketplace/pp/prodview-3cuadcjyrgj4q>, <https://github.com/control-monkey/terraform-provider-cm>
8. **Other vendor docs**: env zero [remote backend](https://docs.envzero.com/guides/admin-guide/remote-backend/login.md), [own S3 state](https://docs.envzero.com/guides/admin-guide/remote-backend/self-hosted-remote-state.md) and [provider registry](https://docs.envzero.com/guides/admin-guide/private-registry/providers.md). Harness [remote backends](https://developer.harness.io/infrastructure-as-code-management/use-iacm/remote-backends/use-backends.md). Firefly [module registry](https://docs.firefly.ai/detailed-guides/module-registry.md) and [SCIM](https://docs.firefly.ai/detailed-guides/sso-configuration/scim-provisioning.md). Terrapod [TFE surface](https://github.com/mattrobinsonsre/terrapod/blob/main/docs/tfe-cli-surface.md)
{: style="font-size: 0.85em"}
