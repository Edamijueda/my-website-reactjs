---
# `date` is a sort key only, never rendered. Tabs sort by date DESC, so the
# value here just has to be the highest to put this entry first.
date: '2026-12-01'
title: 'Full Stack Software Engineer'
company: 'Data Fidelity'
location: 'Lagos, NG'
range: 'Aug 2023 - Present'
url: 'https://datafidelity.ng/'
---

- Full stack engineer at Data Fidelity Limited, building its API marketplace. A platform where one company lists an API for sale and other companies subscribe to it, call it and are billed for what they use. Over 240 merged pull requests across six repositories since July 2025, from the seller onboarding flow to the gateway to provider payouts.
- <u>Why this work matters</u>: a company that sells access to its data has to trust that every request is counted correctly, because that count is the invoice. Both sides are watching it. The buyer will not accept being overcharged, and the seller will not accept being underpaid. Getting that number right is the business.
- Every paid request runs through one service that decides whether to serve it, and a wrong decision is either lost revenue or an unpaid bill. One of the lead engineers building and delivering that service: key authentication, a rate limiter written as a Redis Lua script, provider credential injection, and a usage outbox that never drops a billable call.
- A seller earns nothing until their API is described well enough for a stranger to call it correctly, and describing one by hand is slow enough to lose them. Built the listing flow so a provider imports an OpenAPI or Swagger specification and the endpoints are read from it, with versioning, editing after publication, and four subscription plans with usage bands.
- Before the marketplace, built the company's Nigerian postcode service, searchable by state, city, town and street. Delivered as a public website with an API behind it, including the hydration service on Spring Batch that keeps the search index in step with the database. It is the first API the company plans to list on its own marketplace.
- <a href="/data-fidelity-contributions.pdf" target="_blank" rel="noopener noreferrer">Record of contributions</a> at Data Fidelity, with dates and the systems involved.
