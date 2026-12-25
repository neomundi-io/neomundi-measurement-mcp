# Terms of Use — NeoMundi MCP measurement service

**Version 1.1 — effective from 25 December 2026.**

These terms apply **from their entry into force** and **do not operate
retroactively**.

**The French version prevails.** This translation is provided for information
and is not a separate legal instrument.

---

## Preamble

These terms of use (the “**Terms**”) govern access to the measurement service
available at `mcp.neomundi.org` (the “**Service**”), published by **Neomundi
Recherche**.

The Service is made available **free of charge**, **on authorisation**, and
**as part of a scientific qualification programme**. It is not a commercial
product, and nothing here is to be read as an offer of professional services.

**Being free and scientific removes neither the Publisher's obligations nor
all liability.**

---

## Article 1 — Publisher

**Neomundi Recherche**, an association governed by the French law of
1 July 1901
RNA number: **W563015824**
Registered office: 29 rue Tronchet, 75008 Paris, France
Publication director: **Sébastien FAVRE**
Contact: form at `https://neomundi.org/contact`

Hosting of the Service: **Infomaniak Network SA**, Rue Eugène-Marziano 25,
1227 Les Acacias (GE), Switzerland.

---

## Article 2 — Purpose

These Terms set out the conditions under which the Publisher makes the Service
available to an authorised Participant, and the resulting mutual obligations.

The Service transmits an **already-performed AI execution** — or a generation
to be observed — to a measurement infrastructure, and returns **measured
signals together with their metrological context**.

---

## Article 3 — Definitions

“**Participant**”: a person or organisation **expressly authorised** by the
Publisher to access the Service as part of a pilot.

“**Connector**”: the software component exposing the Service over the MCP
protocol. **It computes no signal.**

“**Measurement instrument**”: the infrastructure that produces the signals. It
is **distinct from the Connector** and is not published by these Terms.

Depending on the mode used, **Submitted content** includes the prompt, system
instructions, the response to be analysed, context excerpts, documents and
metadata that the Participant transmits.

“**Signal**”: an indicator produced by the measurement instrument.

“**Measurement**”: the set of signals and metadata returned for one submission.

“**Measurement version**”: a version identifier attached to a Measurement,
determining its comparability with other Measurements.

---

## Article 4 — Scope and acceptance

These Terms apply to any access to the Service.

**Access requires the Publisher's prior authorisation.** There is no open
sign-up and no self-service account creation.

**Acceptance of these Terms is collected by an explicit written act, prior to
the issuing of access.**

The Participant declares in writing that it accepts a **specific version** of
these Terms, identified by its **version number** and by the **SHA-256
fingerprint of its text**. The Publisher records that acceptance — signatory
identity, date, version and fingerprint accepted, acceptance method — and
**issues the access credential only afterwards**.

**Neither silence, nor absence of reply, nor mere use of the Service
constitutes acceptance.**

**Version 1.1 requires fresh written acceptance.** Acceptance of version 1.0
remains tied to that version’s text and fingerprint. Neither signing in to the
Service nor authorising a software application to connect constitutes
acceptance of these Terms. The reference texts and their fingerprints are
listed in the [version
register](https://github.com/neomundi-io/neomundi-measurement-mcp/blob/main/legal/cgu-versions.json).

Where these Terms conflict with a signed participation agreement, **the latter
prevails**.

---

## Article 5 — Intended audience

The Service is intended for **researchers, institutions, organisations and
professionals** taking part in a pilot authorised by the Publisher.

Since access is issued only on prior authorisation and after written
acceptance, **no access opens by merely viewing the Service or its public
listing**.

---

## Article 6 — Access and credentials

The Publisher authorises access to the Service. Depending on the access method,
the Participant may authorise an application to connect on their behalf via
OAuth or use a technical credential issued by the Publisher.

The Participant protects their credentials and remains responsible for their
use. They must inform the Publisher without delay of any suspected disclosure.

An individual authorisation can be revoked separately. If several authorised
users rely on the same technical credential, suspending it may interrupt access
for all of them. A shared credential alone cannot identify the person who made
a request.

---

## Article 7 — Description of the Service

The Connector provides one tool to submit an existing response or request live
generation. The measurement instrument computes the signals. The Connector
returns the Measurement to the Participant’s application.

The Connector does not provide a Measurement history, report exports or
tracking over time. The measurement instrument, service providers and the
Participant’s application may retain data as described in Article 10. The
portal’s functions are governed by its own [terms of
service](https://controltower.neomundi.io/terms).

These Terms provide no plan or contractual quota. The Publisher does not
guarantee the future availability of any feature.

---

## Article 8 — Nature of measurements and results

Results are **observations and contextualised signals** relative to a defined
protocol. They **in no case constitute** a certification, a verdict, an
approval, or a warranty of compliance, security, stability, factuality or
lawfulness of the observed system.

The Service **does not warrant** that an observed system is accurate in all
circumstances, free from bias, stable over time, compliant with any
regulation, or suitable to ground a high-impact decision.

**A measurement is not an execution permission.**

### 8.1 Measured, unmeasured, degraded, unavailable

The Service explicitly distinguishes a **measured** signal from an
**unmeasured** one, and **names the cause** of each non-measurement. A decision
reached without any check having been performed is **flagged as such**.

**An absence of measurement is never presented as a favourable result.**

### 8.2 Comparability

Each Measurement is tied to a **measurement version**. **Two Measurements
produced under diverging versions are not comparable**, and the Service says
so. The Participant refrains from building a series or a trend from
Measurements that are not comparable.

### 8.3 Unmodelled fields

The Service may return fields it **does not model**. These are **named as
such**, and are neither interpreted nor discarded.

### 8.4 Evolving methods

Calculation methods, thresholds and protocols **may change**. A change
affecting comparability is reflected in the measurement version.

---

## Article 9 — Participant responsibilities

The Participant is solely responsible for:

- the AI system it submits for observation;
- **the right to transmit the submitted content**, including where it contains
  third-party data;
- the legal basis for any processing of personal data for which the Participant is responsible;
- submitting only **what is necessary** for the measurement;
- any decision, action or omission based on a Measurement;
- effective human oversight of the systems it operates;
- how it cites or publishes a Measurement (Article 11);
- respecting third-party rights and any sector-specific requirements.

**The Service verifies none of these technically.** These obligations rest on
the Participant's own declaration, and the Publisher has no means of checking
compliance.

---

## Article 10 — Submitted content, transmission and retention

### 10.1 What the Participant warrants

The Participant warrants that it holds the rights and authorisations required
to transmit the submitted content, and undertakes to include **only data
strictly necessary** for its use case.

### 10.2 What the Service does with it

**Transmission to the measurement instrument.** The Connector forwards the
items needed for analysis. In observation mode, it sends the existing response
and the material supplied to assess it. In generation mode, it sends the
generation parameters and the provider API key configured on the server to the
measurement API. The API uses that key to contact the selected model provider.
The Participant must never include keys or other secrets in submitted texts,
documents or metadata.

**Service providers.** Infomaniak hosts the measurement API in Switzerland.
Stability is calculated on the Publisher’s servers. Depending on the requested
analysis, Infomaniak’s inference service may receive some or all of the texts
to assess coherence, semantic risk, factuality or semantic instability.
Document analysis may send the question, response and document passages to
Cohere. For generation, the selected model provider receives the request.
Processing locations and retention periods at these providers depend on the
services used and their configuration.

**Results and excerpts.** Results stored by the measurement instrument and some
exports may include provenance information, excerpts from responses or
documents, quotations and explanations. A short text may appear in full. The
Participant’s application may also keep a copy depending on its settings.

**Retention periods.** Retention depends on the need to trace an operation,
verify evidence or reproduce an experiment, as well as any applicable protocol
or agreement. There is no uniform deadline for automatically deleting
Measurements or excerpts. Technical logs may contain connection data.
Measurements, excerpts, evidence, logs and backups may remain after access ends
or an account is closed and may allow identification. Participants should keep
any evidence they need. Its future availability is not guaranteed.

**Internal experiments.** Neomundi Recherche may retain questions and responses
produced for its own scientific campaigns in full when the protocol requires
it. This excludes exchanges from users, customers, pilots and other third
parties. Using the Service does not enrol the Participant in these experiments.
Publishing the results of an internal campaign requires a separate decision.

### 10.3 Sensitive data

The Participant **must not** transmit identifying health data, professional
secrets, banking, biometric or criminal-offence data, data concerning minors,
classified data, or data subject to any specific sector obligation.

**No technical control enforces this prohibition**: it is declarative. It may
be lifted by a specific written agreement and a suitable architecture.

---

## Article 11 — Use and publication of results

The Participant may use Measurements for its own purposes and for its
scientific publications.

**Any publication of a Measurement:**

- must not present it as a **certification** or a warranty of compliance;
- must state the **measurement version** and the **declared limitations**,
  including unmeasured signals;
- must not present as comparable Measurements that are not.

Conditions for publishing a dataset arising from a pilot are set by the
participation agreement. **Taking part in a pilot does not, in itself,
authorise publication of its dataset.**

---

## Article 12 — Prohibited uses

The following are prohibited in particular: any unlawful use; any unauthorised
access to the Publisher's systems; any deliberate overloading of the
infrastructure; introducing malicious software; attempting to extract the code
or reverse-engineer it; falsifying a Measurement or any traceability object;
sharing the access credential with an unauthorised third party; presenting a
Measurement as a certification; reselling or making the Service available to a
third party.

---

## Article 13 — Availability, suspension and discontinuation

**No service level is guaranteed.** The Service is provided **as is**, as part
of a scientific qualification programme, and may be **interrupted, modified or
discontinued at any time**, including without notice.

The Publisher may **suspend access** in the event of a security risk, unlawful
use, harm to the infrastructure, breach of these Terms, or an order from a
competent authority.

Depending on the access method described in Article 6, suspension may affect an
individual authorisation or all users of a shared credential.

---

## Article 14 — Intellectual property

The Participant or the third parties concerned retain their rights in the
submitted content.

The Participant authorises the Publisher to transmit, process and return the
submitted content to perform the Measurement. This authorisation also covers
retention of the portions of content included in results and evidence, only to
the extent and for the time necessary for the purposes described in Article
10.2. It grants no right to exploit the content commercially, use it to improve
models or the Service, or reuse it in the Publisher’s internal scientific
campaigns.

**The measurement instrument, the Connector, the “NeoMundi” mark and the
documentation remain the property of their respective holders.** The Publisher
exploits them under a **non-exclusive licence**, **without transfer of
ownership**. These Terms **effect no assignment** and grant the Participant no
right over those elements.

Third-party components remain governed by their respective licences.

---

## Article 15 — Liability

The Service is provided **as is**, without warranty of accuracy, availability
or fitness for a particular purpose.

**The Participant remains solely responsible** for its content, its decisions
and its use of Measurements.

The Publisher shall not be liable for indirect damage, nor for a decision
taken on the basis of a Measurement in contradiction with the limitations set
out in Article 8.

**Nothing above limits the Publisher's liability in cases of gross negligence
or wilful misconduct, nor where the law forbids such limitation.** Absent any
contrary stipulation, the parties' liability is governed by the general law.

---

## Article 16 — Data protection

The [privacy policy](https://neomundi.org/en/privacy-policy) describes the
purposes of processing, the legal bases, recipients, retention criteria and
individual rights. Article 10 explains which data may be transmitted or
retained during a Measurement.

To exercise your rights or ask a question, use [Neomundi Recherche’s contact
form](https://neomundi.org/en/contact-us). If known, include the dates and
identifiers of the requests concerned. Do not send access keys. You may also
lodge a complaint with the French data protection authority (CNIL).

---

## Article 17 — Changes to these Terms

The Publisher may amend these Terms.

Each version is identified by a **version number** and by the **SHA-256
fingerprint of its text**. A **substantial change** calls for a **fresh
acceptance** under Article 4: an acceptance in force covers a determined text
and **remains attached to it** until a fresh acceptance is collected.

A Participant who does not accept a new version **ceases to use the Service**,
without penalty.

---

## Article 18 — Governing law and jurisdiction

These Terms are governed by **French law**.

Failing amicable resolution, disputes fall to the **competent French courts**,
subject to applicable mandatory rules.
