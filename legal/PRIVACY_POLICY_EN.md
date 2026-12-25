# Privacy Policy — Neomundi Research

**Version of 25 December 2026.** Canonical copy of the page published at `https://neomundi.org/en/privacy-policy`, rendered as text from the served page. **The French version prevails.**

---

### Introduction

Neomundi Research respects your privacy and is committed to protecting any
personal data you may provide through this website.

This policy covers two distinct sets of processing. On the one hand this
website, its forms and its analytics, described below. On the other hand the
**NeoMundi measurement service**, reachable over the MCP protocol and the
measurement API, described under “NeoMundi measurement service”. Neomundi
Research is an association governed by the French law of 1 July 1901.

### Data We Collect

We only collect data that you voluntarily provide:

- information submitted through our contact form;
- your email address when you subscribe to our newsletter.

Limited technical information (such as IP address, date and time of requests,
or browser-related information) may also be processed for security and abuse
prevention purposes.

### Purpose of Processing

The data collected is used solely to:

- respond to your inquiries;
- manage newsletter subscriptions;
- ensure the security and proper operation of the website;
- prevent spam, abuse, and malicious activity.

### Legal Basis

We process your data based on:

- your consent when you contact us or subscribe to our newsletter;
- our legitimate interest in ensuring the security and proper operation of
the website.

### Newsletter

The newsletter subscription form uses Infomaniak’s Newsletter service.

Subscriptions use a double opt-in process. No subscription is activated
unless the owner of the email address explicitly confirms it.

You may unsubscribe at any time using the unsubscribe link included in every
email.

### Spam Protection

Protection against automated submissions depends on the form: the embedded
newsletter form uses an ALTCHA mechanism provided by Infomaniak.

WP Armour relies on a honeypot-based technology that does not require
captchas and does not transmit data to third-party services.

### Analytics

We use Koko Analytics in a privacy-friendly configuration.

This analytics tool does not use cookies and does not allow individual
visitors to be identified.

The collected statistics are used solely to measure overall website traffic
and improve the site’s content.

### Data Sharing

We do not sell, rent, or commercially share personal data.

The email address entered in the newsletter form is transmitted to Infomaniak
to process the subscription and manage mailings.

### Data Retention

Personal data is retained only for as long as necessary to fulfill the
purpose for which it was collected, unless a longer retention period is
required by law.

### Security

We implement appropriate technical and organizational measures to protect
personal data against unauthorized access, loss, disclosure, or alteration.

### Your Rights

Under the General Data Protection Regulation (GDPR), you have the right to:

- access your personal data;
- request correction of inaccurate data;
- request deletion of your data;
- request restriction of processing;
- object to processing where applicable.

To exercise your rights, please contact us through our contact form:

[Open the contact form](https://neomundi.org/en/contact-us)

### Contact

For any questions regarding personal data protection, you may contact us
through our contact form:

[Open the contact form](https://neomundi.org/en/contact-us)

---

### NeoMundi measurement service

Neomundi Recherche offers an experimental measurement service through its API
and MCP connector. Depending on how you access it, see the [portal terms of
service](https://controltower.neomundi.io/terms) or the [MCP connector terms
of use](https://neomundi.org/en/terms-of-use). If you take part in a pilot,
also refer to your pilot agreement.

**We process the text you submit to perform a measurement.** Depending on the
analysis, service providers may receive some or all of it. Excerpts may
remain in your results and in some exports.

#### What the service receives

Depending on how you use the service, we may receive the following
information.

- the **prompt** submitted to the observed system;
- the **response** produced by that system;
- the **context excerpts and documents** you attach;
- **technical request information**, including the timestamp, request
identifier, HTTP method and path, IP address, text lengths, token counts and
response time.

These materials may contain personal data. Remove sensitive or unnecessary
information and never paste access keys into the texts you submit for
analysis. Automatic filtering cannot guarantee their removal.

#### From the connector to the measurement API

- The MCP connector forwards your request to the measurement API and returns
the results. The API computes the indicators.
- To analyse an existing response, the connector forwards the material you
supply. This does not require a model provider API key.
- To generate a response in real time, the connector sends the generation
parameters and the provider API key configured on the server to the
measurement API. The API uses that key to contact the selected provider.
- Your originating tool and the services that receive the request may retain
data according to their own settings.

#### Which providers receive the texts?

We calculate stability on our servers. Depending on the requested analysis,
we send some or all of the texts to **Infomaniak**’s inference service to
assess coherence, semantic risk, factuality or semantic instability.

Document analysis may send the question, response and document passages to
**Cohere**. If you ask the service to generate a response, the selected model
provider receives the request. Each provider’s retention periods depend on
its terms and the service configuration.

#### What results and exports may contain

- the indicators the service was able to measure,
- the status of each measurement and the reason given for any unavailable
measurement,
- evaluator identifiers, versions and fingerprints used to trace the
measurement,
- any associated decision and its basis,
- the lengths of the question and response,
- depending on the analysis, excerpts from submitted responses or documents,
quotations and explanations.

**An excerpt can reproduce a short text in full.** Measurements may therefore
contain personal data from the materials you submit. Avoid sending secrets or
personal information unnecessary for the analysis.

Results are tied to a **measurement version**. Two results produced under
diverging versions are not comparable, and the service says so. **An absence
of measurement is never presented as a favourable result**.

#### Technical logs

- Technical logs can record connection data such as the IP address,
timestamp, HTTP method and path, response code, user agent or referrer.
- These logs support troubleshooting and security. A review of a sample
cannot establish that all workflows and error paths exclude content.
- Retention depends on the log and the system involved.
- No uniform automatic deletion period has been established for container and
system logs.
- The MCP connector and the receiving services have separate log lifecycles.

#### Logs, content, measurements and scientific evidence

Processing a request, keeping measurement results, maintaining technical logs
and publishing research serve different purposes.

- **Technical logs** may contain connection data used for security.
- **Submitted content** is processed for measurement. Response and document
excerpts may remain in stored results.
- **Measurements** include signals, their status and provenance. They can
remain on record after an account is closed.
- Participation in a pilot does not authorise publication of its data. Any
publication depends on the pilot arrangements and applicable permissions.

#### NeoMundi’s own scientific campaigns

For its own experimental campaigns, Neomundi Recherche may retain questions
and responses in full when the protocol requires this to analyse, reproduce
or verify the results. Questions may belong to a versioned question set and
responses may be stored in the research register.

This applies only to exchanges produced for those experiments. It does not
authorise the reuse of exchanges from users, customers, pilots or other third
parties. Using the API or a public assistant does not make you a participant
in these campaigns. Publication of internal campaign results requires a
separate decision.

#### Retention

- The MCP connector forwards the material needed for analysis. The
originating tool may also retain a copy depending on its configuration.
- Web logs. Access files and their rotation are separate from measurement
content. No single retention period has been verified across all logs.
- Database backups may remain for more than 14 days. The retention period
depends on storage location, versioning and backup rotation.
- There is no uniform deadline for automatically deleting measurements and
excerpts. Retention depends on the need to trace an operation, verify
evidence or reproduce an experiment, as well as any applicable protocol or
agreement.
- System and container logs. Available checks do not establish a common
retention period.

Closing an account requires our team’s intervention. The time allowed to
withdraw your request does not set a deadline for erasing all your data.

Measurements, excerpts, evidence, audit logs, any accounting records and
backup copies may remain after closure. Closing an account does not guarantee
future access to reports. Keep your own copy of exported evidence.

#### Purposes and legal bases

- **Measuring submitted content.** To measure the behaviour of the observed
system, the association relies on its legitimate interest in the scientific
evaluation of its instrument and, where a participation agreement has been
signed, on performance of that agreement.
- **Retaining measurements, provenance and excerpts.** The association relies
on the same legitimate interest to trace measurements and verify their
scientific reproducibility.
- **Technical logs.** The association relies on its legitimate interest in
securing the service, diagnosing incidents and maintaining service
continuity.
- **Pilot access.** The association manages access and tracks participation
to perform the participation agreement.

You may object to processing based on legitimate interests. We will assess
your request in light of the grounds you give. The legal bases described here
remain under review.

#### Roles under the GDPR

**The qualification of roles depends on the processing at hand and on
effective responsibilities**, not on a blanket statement.

- For the website processing described above, Neomundi Research determines
the purposes and the means.
- For the measurement service, you choose the content and the purpose of your
request. The association determines how to perform the measurement, which
evaluators to use and what data to retain.

For each pilot, the agreement sets out the parties’ respective roles. Their
roles for other processing activities of the measurement service remain under
review.

#### Processing outside the European Union

Infomaniak Network SA hosts the measurement API in Switzerland, outside the
European Union. Depending on your request, processing may also involve
Infomaniak’s inference service, Cohere for document analysis or the selected
model provider for generation.

#### Exercising your rights over the measurement service

The rights described in this policy also apply to the measurement service.
The following points can help us review your request.

- Your request may concern your account, measurements or records retained by
the services used.
- If you know them, include the dates and identifiers of the requests
concerned. Do not send access keys.
- A change to the live database does not simultaneously change existing
backup copies.

Requests go through the [contact form](https://neomundi.org/en/contact-us).
You may also lodge a complaint with the French data protection authority
(CNIL).

#### What we cannot claim

- that all texts are processed exclusively on our servers,
- that no text remains in results, evidence or backups,
- that all data stay within the European Union,
- that all data are deleted after a single fixed period,
- that we can guarantee deletion of data held by each provider,
- that the service holds third-party certification or an attestation of
compliance.

#### Points still being consolidated

- retention periods by purpose and verification of how these periods apply to
excerpts, evidence and backups.
- rotation of container logs and the system journal;
- what the third-party inference service retains of the content it receives;
- the final qualification of roles, processing by processing.

This section states what is verified and names what is not. It will be
updated as these points are settled.

### Changes

We may update this Privacy Policy from time to time.

The most recent version will always be available on this page.

Last updated on 25 December 2026
