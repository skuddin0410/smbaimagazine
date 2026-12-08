---
title: "Securing AI for the Quantum Era"
date: 2026-04-16T10:11:37
updated: 2026-06-15T03:21:55
author: varun-k-sirohi
categories: ["email-interview"]
tags: []
image: "/wp-content/uploads/2026/04/Jeremy-Samuelson.jpg"
imageAlt: "Securing AI for the Quantum Era"
excerpt: "In an exclusive interview with AI Business Review Magazine, Jeremy Samuelson, Executive Vice President of AI and Innovation at IQT, breaks down the…"
seoTitle: "Securing AI for the Quantum Era – smbaimagazine.com"
seoDescription: "In an exclusive interview with AI Business Review Magazine, Jeremy Samuelson, Executive Vice President of AI and Innovation at IQT, breaks down the…"
legacyId: 9515
---

*In an exclusive interview with AI Business Review Magazine, Jeremy Samuelson, Executive Vice President of AI and Innovation at IQT, breaks down the growing risks surrounding modern AI systems and what organizations must do next to stay ahead. This conversation explores how AI is shifting from a tool to a critical business asset, making it a prime target for extraction, exposure, and misuse.*

**Interview By Varun K Sirohi**

*Jeremy Samuelson, Executive Vice President of AI and Innovation at IQT, is the Inventor of the AIQu™ platform and product VEIL™. By trade he is a data scientist and mathematician. Samuelson is former Equifax and while there, he served as the Principal Data and AI Scientist for Digital Identity Engineering. He’s also held senior AI leadership roles at Mastercard and VICI Capital Partners, and led large-scale optimization at a Coca-Cola subsidiary. Currently he teaches graduate-level executive programs in AI and management at leading institutions, including John Hopkins and the University of Texas.*

---

<strong><em>Recent “distillation” attacks like those disclosed by Anthropic show models can be probed and partially replicated. What did those incidents reveal about how vulnerable today’s AI systems really are?</em></strong>

The Anthropic distillation story made one thing very clear: many AI systems are still easy to study from the outside. If a model can be queried at scale, it can often be mapped, imitated, and in some cases partially replicated. That is not just an LLM issue. It applies more broadly to AI systems that expose valuable behaviour through APIs and production workflows, including the classical ML and deep learning models already running fraud detection, risk scoring, forecasting, and other business processes today.

For business leaders, the lesson is practical. AI models are no longer just tools; they are operating assets that may embody proprietary know-how, sensitive data patterns, and competitive advantage. Yet most were built for accuracy and scale, not for hostile environments.

What these incidents revealed is that the industry has moved faster on adoption than on protection. Perimeter security is not enough if the model itself can be probed, or if downstream workflows still expose raw inputs. The next phase of enterprise AI has to be about both performance and resilience.

![](/wp-content/uploads/2026/04/8-1024x576.jpg)
*Image Courtesy: Canva*

<strong><em>Why are model-extraction and training-data exposure becoming such big targets for attackers, especially in regulated industries like finance and healthcare?</em></strong>

Model extraction and training-data exposure are attractive because they target the most valuable layer of the AI stack: the intelligence itself. In finance and healthcare, models do not just automate tasks. They encode risk logic, operational judgment, and patterns learned from highly sensitive data. If an attacker can infer that behaviour, they may be able to copy years of tuning, expose confidential information, or identify where an organization is weakest.

This matters especially in regulated sectors because the downside is not only technical. It can become a privacy breach, a compliance issue, a reputational event, and a business continuity problem all at once.

It is also important to remember that the AI footprint in these sectors is much broader than GenAI. Many of the systems in production today are classical ML and deep learning models used for credit, fraud, claims, triage, and forecasting. Those systems are often connected to APIs, applications, and decision workflows, which makes them valuable and reachable targets. As adoption expands, attackers are naturally following the value.

---

<strong><em>Many companies rely on encryption, but VEIL uses anonymization via ICA instead. In simple terms, what’s the key difference for protecting data inside AI workflows?</em></strong>

Encryption remains essential for protecting data at rest and in transit. The challenge is that, in a typical AI workflow, the data eventually has to be decrypted so the model can use it. At that point, the raw information is back in the pipeline and potentially exposed.

VEIL approaches the problem differently. With ICA, the raw input is transformed before the downstream model ever sees it. The model works on a latent encoding that preserves the signal needed for machine learning while reducing direct exposure of the original sensitive data.

That difference matters operationally. Encryption protects the package while it is moving or stored. ICA changes what is inside the package before it enters the AI workflow. So instead of asking, “How do we protect raw data everywhere it travels?” the question becomes, “How do we avoid distributing raw data in the first place?”

For organizations trying to scale AI responsibly, that is a meaningful shift.

![](/wp-content/uploads/2026/04/9-1024x576.jpg)
*Image Courtesy: Canva*

<strong><em>How can organizations start preparing their AI infrastructure now for emerging post-quantum threats, without having to rebuild all their existing pipelines from scratch?</em></strong>

The biggest mistake organizations can make is treating post-quantum preparation as a future project that starts later. They do not need to rebuild their AI stack now, but they do need to reduce unnecessary exposure now.

A practical first step is to map where raw data is exposed across training and inference workflows: where it is decrypted, copied, cached, logged, or sent to models and APIs. If you reduce those exposure points today, you improve security immediately, and you also reduce what could be vulnerable in a harvest-now, decrypt-later scenario tomorrow.

From there, the smartest path is layered modernization. Keep the pipelines that work. Add stronger access controls, monitoring, and abuse detection. Introduce architectures that let downstream models operate on protected representations rather than raw sensitive inputs wherever possible. Then plan the cryptographic migration separately, based on asset sensitivity and business priority.

That is a much more realistic path for Canadian enterprises.

---

<strong><em>What practical first steps would you recommend to Canadian enterprises that want to use AI more aggressively this year, but are worried about privacy, compliance, and future quantum risks?</em></strong>

My advice is to start with discipline, not fear. Canadian enterprises should absolutely move faster on AI this year, but they should do it with clear rules around data, ownership, and acceptable use.

First, prioritize use cases where the business value is measurable and the workflow is well understood. In many organizations, the most important AI systems in operation today are not chatbots. They are classical ML and deep learning models used for fraud detection, risk assessment, forecasting, quality control, and operations.

Second, map where sensitive data enters those workflows and minimize how often raw data is exposed downstream. The fewer places raw data travels, the easier privacy, compliance, and security become to manage.

Third, put basic governance in place early: approved tools, vendor review, human accountability for high-impact outcomes, and clear escalation paths when something looks wrong.

Quantum risk should be part of that roadmap, but it should not be a reason to delay adoption.

---

<em><strong><em>Disclaimer</em></strong><em>: The views and opinions expressed in this interview are those of the guest and do not necessarily reflect the views of SMB AI Magazine. This content is for informational and inspirational purposes only and is not intended as professional business, legal, or wellness advice.</em></em>
