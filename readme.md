# Curity Identity Server – Scripts & Event Handlers

This repository contains reusable scripts, event handlers, and supporting code for extending the **Curity Identity Server**.

It is intended as a central place to store and share:
- Script-based event listeners
- Token and authentication procedures
- Utility scripts and reusable logic
- Example integrations and patterns
- Plugin-related helpers (where scripting alone is insufficient)

---

## 📦 Overview

The Curity Identity Server provides multiple extensibility mechanisms:

- **Scripting (JavaScript)** – lightweight customization for authentication, token issuance, and event handling  
- **Event Listeners** – react to server events such as logins or account creation  
- **Plugins (Java/Kotlin)** – advanced extensions using the SDK  

Scripts in this repository primarily target the scripting layer, which allows rapid iteration without server restarts in many cases.  [oai_citation:0‡Curity](https://curity.io/docs/identity-server/facilities/event-listeners/)

---
