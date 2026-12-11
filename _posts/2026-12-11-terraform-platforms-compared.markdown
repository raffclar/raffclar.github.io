---
layout: single
classes: wide
title:  "Terraform platforms compared, December 2026"
date:   2026-12-11 14:00:00 +0000
categories: terraform infrastructure
---

<link rel="stylesheet" href="/assets/vendor/tabulator-6.7.1/tabulator_midnight.min.css">
<link rel="stylesheet" href="/assets/terraform/platforms.css">
<script src="/assets/vendor/tabulator-6.7.1/tabulator.min.js" defer></script>
<script src="/assets/terraform/platforms.js" defer></script>

As we're all aware, On 9 December 2026 HashiCorp suspended HCP Terraform after "unauthorized access within the HCP Terraform environment"<sup>[1]</sup>.
The lack of communication from HCP has made me question whether to stick with them so this a table showing HCP Cloud alternatives.

If you see anything wrong, please email me.

* ✅ yes!
* 🟡 partial, or only on a paid tier.
* ❌ no, or not in the public docs that I can see.
* ➖ doesn't apply (the tool runs inside your own CI).

<div class="platforms-table" markdown="1">

| | `cloud` block and `terraform login` | `hashicorp/tfe` provider | Self-hosted control plane | State stays in storage you control | OpenTofu | Runs plan and apply for you | Plan output on the pull request | Private module registry | Private provider registry | Policy as code | SSO (SAML or OIDC) | SCIM | Audit log | Drift detection | Dynamic cloud credentials (OIDC) | Self-hosted agents | More than one server replica | Licence | What you pay for |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| [HCP Terraform](https://www.hashicorp.com/en/products/terraform)<sup>[3]</sup> | ✅ | ✅ | 🟡 TFE, by quote | ❌ | ❌ | ✅ | 🟡 status check and link | ✅ | ✅ | 🟡 Sentinel, OPA, `tfpolicy` | ✅ | 🟡 Standard+ | 🟡 Standard+ | 🟡 top tier | ✅ | ✅ | ✅ | Proprietary | Resources under management |
| [Atlantis](https://www.runatlantis.io/)<sup>[4]</sup> | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ | ✅ Conftest | ❌ | ❌ | ❌ | 🟡 experimental | ❌ | ❌ runs on the server | ❌ | Apache-2.0 | Nothing |
| [ControlMonkey](https://controlmonkey.io/)<sup>[5]</sup> | ❌ | ❌ | 🟡 claimed | ✅ | ✅ | ✅ | 🟡 checks gate the merge | ❌ | ❌ | 🟡 built-in guardrails | ✅ SAML | ❌ | 🟡 claimed | ✅ | ❌ | ✅ | ✅ | Proprietary | From $800/month |
| [Spacelift](https://spacelift.io/)<sup>[6]</sup> | ❌ | ❌ | 🟡 on request | ✅ | ✅ | ✅ | ✅ | 🟡 Starter+ | 🟡 Business+ | 🟡 Rego, Starter+ | 🟡 SAML on Enterprise | 🟡 | 🟡 Enterprise | 🟡 Business+ | ✅ | 🟡 Business+ | ✅ | Proprietary | Workers, from $399/month |
| [env zero](https://www.envzero.com/)<sup>[7]</sup> | ✅ | ❌ | ❌ | 🟡 S3, through support | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ OPA | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | Proprietary | Successful runs, from $1,000/month |
| [Scalr](https://scalr.com/)<sup>[8]</sup> | ✅ | ❌ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ OPA | ✅ | 🟡 Enterprise | 🟡 Enterprise | ✅ | ✅ | ✅ | ✅ | Proprietary | Runs, $0.99 each |
| [Harness IaCM](https://www.harness.io/products/infrastructure-as-code-management)<sup>[9]</sup> | ❌ HTTP state backend | ❌ | 🟡 | ✅ | ✅ | ✅ | ✅ | ✅ | 🟡 beta | ✅ OPA | ✅ | ✅ | ✅ | ✅ | 🟡 | ✅ | ✅ | Proprietary | Active workspaces |
| [Firefly](https://www.firefly.ai/)<sup>[10]</sup> | ❌ | ❌ | ❌ | 🟡 | ✅ | ✅ | ✅ | 🟡 on request | ❌ | ✅ | 🟡 Enterprise | 🟡 SAML only, users only | 🟡 Enterprise | ✅ | ✅ | ✅ | ✅ | Proprietary | Cloud assets |
| [OTF](https://github.com/leg100/otf)<sup>[11]</sup> | ✅ | 🟡 | ✅ | ✅ | ✅ | ✅ | ❌ commit status | ✅ | ❌ | ❌ | ✅ OIDC | ❌ | ❌ | ❌ | ✅ | ✅ | ✅ | MPL-2.0 | Nothing |
| [Terrakube](https://terrakube.io/)<sup>[12]</sup> | ✅ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ OPA | ✅ through Dex | ❌ | 🟡 mentioned, no docs | ✅ | ✅ | ✅ | ✅ | Apache-2.0 | Nothing |
| [Terrapod](https://github.com/mattrobinsonsre/terrapod)<sup>[13]</sup> | ✅ | ❌ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ OPA | ✅ | ❌ | ✅ | ✅ | 🟡 Kubernetes only | ✅ | ✅ | MPL-2.0 | Nothing |
| [Digger / OpenTaco](https://opentaco.dev/)<sup>[14]</sup> | ✅ | ❌ | ✅ | ✅ | ✅ | 🟡 in your CI | ✅ | ❌ | ❌ | ✅ OPA | 🟡 WorkOS | ❌ | ❌ | ✅ | 🟡 from your CI | ➖ | ✅ | MIT and proprietary `ee/` | Nothing, or the enterprise edition |
| [Stategraph](https://stategraph.com/)<sup>[15]</sup> | ❌ | ❌ | ✅ | ✅ | ✅ | 🟡 in your CI | ✅ | ❌ | ❌ | ✅ OPA | ✅ OIDC | ❌ | ✅ | ✅ | ✅ | ➖ | ✅ | MPL-2.0 and commercial | Nothing, or Pro |
| [Terramate](https://terramate.io/)<sup>[16]</sup> | ❌ | ❌ | 🟡 CLI only | ✅ | ✅ | 🟡 in your CI | 🟡 through CI | ❌ | ❌ | 🟡 Cloud only | ❌ | ❌ | ❌ | ✅ Cloud | ❌ | ➖ | ➖ | MPL-2.0 CLI, paid Cloud | Nothing, or Terramate Cloud |

</div>

A few things stand out:

* **So far, only HCP Terraform supports the `hashicorp/tfe` provider fully.** OTF says it does, but it doesn't run the provider's tests and has open issues for `tfe_team_access` and `tfe_registry_module`<sup>[11]</sup>. If you manage your organisation with that provider, every other option basically means a rewrite.
* **The `cloud` block works with env zero, Scalr, OTF, Terrakube, Terrapod and Digger.** That looks like cheapest move for your CLI if that's your main concern. The rest of your setup (teams, variable sets, policies, etc) still has to be rebuilt.
* **Atlantis is a pull request bot, not a full platform.** It does not manage state, it has no registry and no SSO. It keeps locks and plans on a local disk<sup>[4]</sup>.
* **ControlMonkey is mainly a cloud resilience product.** Its focus is drift remediation, code generation from existing resources and configuration backups. Its docs need a login so I've been unable to get much further on this one<sup>[5]</sup>.
* **OTF development has slowed down.** Its last feature release was v0.6.3 in June 2026<sup>[11]</sup>.

1. **HashiCorp security bulletin HCSEC-2026-64**, updated 9 December 2026. <https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-9-2026/78844>
2. **Hacker News thread on the suspension**. <https://news.ycombinator.com/item?id=50825254>
3. **HCP Terraform docs and changelog**, for tiers, the policy languages and SCIM. <https://developer.hashicorp.com/terraform/cloud-docs/overview>, <https://developer.hashicorp.com/terraform/cloud-docs/changelog>, <https://developer.hashicorp.com/terraform/policy/compare>
4. **Atlantis docs and issues**. Deployment and replicas: <https://www.runatlantis.io/docs/deployment.html>. Locking: <https://www.runatlantis.io/docs/locking.html>. Policy: <https://www.runatlantis.io/docs/policy-checking.html>. SSO request [#4452](https://github.com/runatlantis/atlantis/issues/4452), HA request [#1571](https://github.com/runatlantis/atlantis/issues/1571). Drift detection behind an experiment flag in v0.50.0: <https://github.com/runatlantis/atlantis/releases>
5. **ControlMonkey public pages**, because the product docs need a login... Integrations and SSO: <https://controlmonkey.io/integrations/>. Pricing and the self-hosted agent: <https://controlmonkey.io/pricing/>. Trust centre: <https://trust.controlmonkey.io/>. AWS Marketplace listing: <https://aws.amazon.com/marketplace/pp/prodview-3cuadcjyrgj4q>. Its own Terraform provider, `cm`: <https://github.com/control-monkey/terraform-provider-cm>. The $800/month figure and the self-hosted claim are from their comparison page, which is vendor marketing: <https://controlmonkey.io/resource/spacelift-vs-terraform-cloud/>
6. **Spacelift pricing and docs**, for tiers, state, self-hosting and policy. <https://spacelift.io/pricing>, <https://docs.spacelift.io/concepts/policy>, <https://docs.spacelift.io/self-hosted/latest/installing-spacelift/reference-architecture>
7. **env zero docs**. Remote backend and `terraform login`: <https://docs.envzero.com/guides/admin-guide/remote-backend/login.md>. State in your own S3: <https://docs.envzero.com/guides/admin-guide/remote-backend/self-hosted-remote-state.md>. Provider registry: <https://docs.envzero.com/guides/admin-guide/private-registry/providers.md>. SCIM and audit endpoints: <https://docs.envzero.com/_llms/api-reference.txt>. Pricing: <https://www.envzero.com/pricing>
8. **Scalr docs and pricing**. Remote backend: <https://docs.scalr.io/docs/remote-backends.md>. Its own provider: <https://docs.scalr.io/docs/provider_overview.md>. Audit logs: <https://docs.scalr.io/docs/audit-logs.md>. SCIM: <https://docs.scalr.io/docs/okta-scim.md>. Pricing: <https://scalr.com/pricing>
9. **Harness IaCM docs**. Remote backends and state: <https://developer.harness.io/infrastructure-as-code-management/use-iacm/remote-backends/use-backends.md>. CLI integration through an HTTP backend: <https://developer.harness.io/infrastructure-as-code-management/platform/workspaces/cli-integration.md>
10. **Firefly docs**. Module registry on request: <https://docs.firefly.ai/detailed-guides/module-registry.md>. SCIM: <https://docs.firefly.ai/detailed-guides/sso-configuration/scim-provisioning.md>. Docs index: <https://docs.firefly.ai/llms.txt>
11. **OTF repo and docs**. <https://github.com/leg100/otf>, <https://docs.otf.ninja/>. Provider issues [#953](https://github.com/leg100/otf/issues/953) and [#991](https://github.com/leg100/otf/issues/991). Releases: <https://github.com/leg100/otf/releases>
12. **Terrakube repo and docs**. <https://github.com/terrakube-io/terrakube>, <https://docs.terrakube.io/>. Drift detection: <https://docs.terrakube.io/govern/drift-detection.md>
13. **Terrapod repo and docs**. <https://github.com/mattrobinsonsre/terrapod>. The `hashicorp/tfe` provider is out of scope: <https://github.com/mattrobinsonsre/terrapod/blob/main/docs/tfe-cli-surface.md>. Authentication: <https://github.com/mattrobinsonsre/terrapod/blob/main/docs/authentication.md>
14. **Digger / OpenTaco repo and docs**. Digger became OpenTaco on 7 November 2025. <https://github.com/diggerhq/digger>, <https://docs.opentaco.dev/>. Drift: <https://docs.opentaco.dev/ce/drift/overview.md>. Docs index, including the WorkOS SSO page: <https://docs.opentaco.dev/llms.txt>
15. **Stategraph (formerly Terrateam) repo and docs**. <https://github.com/stategraph/stategraph>. Editions, audit trail and drift: <https://stategraph.com/docs/get-started/editions>. Sign-in: <https://stategraph.com/docs/admin/access-control>
16. **Terramate docs**. <https://terramate.io/docs>. User management: <https://terramate.io/docs/cloud/organization/user-management>. Settings: <https://terramate.io/docs/cloud/organization/settings>
{: style="font-size: 0.85em"}
