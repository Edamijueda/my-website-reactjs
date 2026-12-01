---
date: '2025-01-20'
title: 'Open-Source Contributor'
company: 'Digital Sanctuary'
location: 'Remote'
range: 'Jan 2025 - Present'
url: 'https://www.digitalsanctuary.com/'
---

- Contributor to [Spring User Framework](https://github.com/devondragon/SpringUserFramework), an open-source Spring Boot user-management library, and its [demo app](https://github.com/devondragon/SpringUserFrameworkDemoApp). Six merged pull requests.
- <u>Why this work matters</u>: any product that lets people create accounts needs a sign-up and login layer, and it is the part attackers go for first. The framework is how a Spring Boot team gets that layer without building it themselves, so a fix made here is a fix for every product built on it, not just one company's codebase.
- Built the foundation of the framework's WebAuthn/passkey support. Signing in with a fingerprint or face instead of a password, which takes away the thing phishing attacks are after and the password resets that fill support queues. Database schema, configuration properties, entities, repositories, DTOs, service layer, REST controller and Spring Security integration. The maintainer built the shipped implementation on top of it. [#253](https://github.com/devondragon/SpringUserFramework/pull/253)
- Added a configurable password policy service to user registration, then wired it into the demo app's registration flow. [#217](https://github.com/devondragon/SpringUserFramework/pull/217), [#40](https://github.com/devondragon/SpringUserFrameworkDemoApp/pull/40)
- <a href="/letter-of-recommendation-digital-sanctuary.pdf" target="_blank" rel="noopener noreferrer">Letter of recommendation</a> from Devon Hillard, the framework's author and maintainer.
