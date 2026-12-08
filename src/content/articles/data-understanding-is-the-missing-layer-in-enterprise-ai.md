---
title: "Data Understanding Is the Missing Layer in Enterprise AI"
date: 2026-09-18T08:25:19
updated: 2026-09-18T08:25:39
author: varun-k-sirohi
categories: ["email-interview"]
tags: ["september-2026"]
image: "/wp-content/uploads/2026/09/Patricia-Thaine.jpg"
imageAlt: "Data Understanding Is the Missing Layer in Enterprise AI"
excerpt: "In an exclusive interview with SMB AI Magazine, Patricia Thaine, Co-Founder, Chief AI Officer, and Chair of Limina, shares why privacy, data…"
seoTitle: "Data Understanding Is the Missing Layer in Enterprise AI – smbaimagazine.com"
seoDescription: "In an exclusive interview with SMB AI Magazine, Patricia Thaine, Co-Founder, Chief AI Officer, and Chair of Limina, shares why privacy, data…"
legacyId: 10764
---

*In an exclusive interview with SMB AI Magazine, Patricia Thaine, Co-Founder, Chief AI Officer, and Chair of Limina, shares why privacy, data understanding, and responsible governance are becoming essential foundations for enterprise AI adoption. With years of experience building machine learning systems for highly regulated industries, Patricia discusses the challenges organizations face when transforming sensitive information into usable AI capabilities.*

**Interview By Varun K Sirohi**

*Patricia Thaine is Co-Founder, Chief AI Ofﬁcer, and Chair of Limina (formerly Private AI), a Microsoft- backed AI company. For more than a decade, she has built and researched machine learning systems and worked with organizations applying AI and data in some of the world’s most highly regulated industries, including healthcare, ﬁnancial services, pharmaceuticals, government, and technology.*

*Today, Limina’s technology is used by global enterprises to build and deploy AI safely, including MUFG, Deloitte, and Boehringer Ingelheim. Limina has been recognized as a Gartner Cool Vendor in Privacy and was named the top global AI privacy tool by AI Magazine in 2026.*

*Patricia was named a World Economic Forum Technology Pioneer in 2023 and was included on the Maclean’s Power List 2024 as one of 100 Canadians shaping the country.*

---

**Why is data understanding—not model performance—the biggest barrier to enterprise AI adoption?**

The majority of enterprise data are unstructured, inconsistently labelled, and inherited, so AI projects rarely stall on model selection. Gartner predicts that through 2026, organizations will abandon 60% of artificial intelligence (AI) projects unsupported by AI-ready data. Statistics Canada, meanwhile, found that 13.4% of Canadian businesses named privacy or cybersecurity as an obstacle to AI, rising to 30.0% at firms with 100 or more employees.

An organization may want to fine-tune models on five years of claims notes, legal asks which identifiers and third party information those notes contain, but that inventory was never built, and the project gets rebuilt on synthetic records which tend to reflect the most common cases without the corner cases systems need in order to be tested thoroughly. Data quality and coverage are key to launching accurate models and one cannot use those data without appropriate understanding thereof followed by risk mitigation and compliance aligned measures.

![](/wp-content/uploads/2026/09/11-1024x576.jpg)
*Image Courtesy: Canva*

**Why is data residency alone not enough to protect sensitive enterprise data?**

Residency answers where data are stored. A sensitive workflow also has to tell you where the data are processed, who can access them, which representation of them crosses each boundary, what gets created along the way, and whether you could change provider or region without losing control.

A board document can sit in a Canadian storage account you fully control while its contents go to an embedding service, land in a vector store, get pulled into a prompt, and show up again in an observability trace. None of that shows up when you just ask where the file lives.

Location also says nothing about who can act on the data. A workload hosted in the “right” region can still depend on remote administrators, provider-side logging, have encryption key custody sitting with a third party, and can still rely on services you cannot move away from without a significant system rebuild. “Our data stay in region” is true and still leaves the actual exposure question unaddressed, because keeping data local does nothing to govern the prompts, embeddings, and logs that data produce when used.

---

**How does context-aware de-identification make regulated data usable for AI?**

Here is one line from a contact center transcript: “I’m calling about my mother, Jean, her account ends in 4127, and Dr. Ellis at the cardiology clinic said she needs the referral by Friday.” Swap “Jean”, “4127”, and “Ellis” for consistent surrogates and a model can still learn a family member placed the call, the type of clinic called, and that a referral is being requested. Chatbots can also safely be trained on these data. All without leaking identities and without sacrificing accuracy.

![](/wp-content/uploads/2026/09/12-1024x576.jpg)
*Image Courtesy: Canva*

**Why do many PII-detection tools perform well in demos but fail on real-world data?**

Demos run on clean data. Someone types “John Smith, 416-555-0142, john@example.com” into a text box, three entities light up, and it looks solved.

Now feed that same tool a real automated speech recognition (ASR) transcript, where the phone number arrives as “four one six five five five oh one four two,” or as “416, sorry, 647-555-0142,” or split across two turns because the agent interrupted. Scanned intake forms come through optical character recognition (OCR) with “rn” read as “m.” Names show up as nicknames, as misspellings, or in an order the model never trained on, a customer switches from English to Cantonese mid-sentence, and a clinical note names a referring physician who appears in no structured field anywhere in the chart.

Tackling such a task for large enterprises requires such a breadth of understanding, from different data types, different error types, different languages that solve for international organizations’ multilingual information flow, and then the required breadth of entity types across all of these complexities. That’s a lot of work and a lot of corner cases to account for.

---

**What should a regulated company do first before using customer or patient data in AI systems?**

First and foremost, build an honest picture of what is in your data.

Pull a representative sample from every source you plan to use, and include the ugly ones: call recordings, scanned faxes, free-text notes. Understand which identifiers you have collected, and even what your confidential company information (CCI) looks like and where it lives.

Then set your standard before you set your architecture. Under Quebec’s Law 25, decide whether you are de-identifying or anonymizing: de-identified data remain personal information, while only anonymized data, with identification irreversibly removed, take you out of scope.

This is where Limina helps: mapping your data, then acting as an enforcement layer for the policies you choose, all running directly within your own environment.

---

<strong><em>Disclaimer</em></strong><em>:The views and opinions expressed in this interview are those of the guest and do not necessarily reflect the views of SMB AI Magazine. This content is for informational and inspirational purposes only and is not intended as professional business, legal, or wellness advice.</em>
