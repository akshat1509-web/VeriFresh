
# VeriFresh — Blockchain-Powered Food Traceability Platform

<p align="center">
  <strong>Making food transparency, authenticity, and product provenance easier to verify.</strong>
  <br />
  <br />
  <a href="https://verifresh-72689544.figma.site/">VeriFresh</a>
</p>

---

## Overview

VeriFresh is a food traceability and product authentication platform that uses blockchain-inspired technology to bring greater transparency and trust to the food supply chain.

I built VeriFresh to address a growing problem in the food industry: consumers often have limited visibility into where their food comes from, how it moves through the supply chain, and whether the products they purchase are authentic.

The platform provides a structured way to track product journeys, maintain verification records, and make product information accessible through QR-based authentication.

My goal with VeriFresh is to make food provenance easier to explore and understand while creating a foundation for a more transparent and accountable food ecosystem.

---

## Key Features

### 1. Product Traceability
Track food products throughout their supply-chain journey and access relevant product information from origin to destination.

### 2. QR-Based Product Verification
Use QR-based verification to access product information and check its associated authenticity records.

### 3. Product Provenance
Explore product origins, ownership records, and supply-chain information through a centralized interface.

### 4. Blockchain-Inspired Verification
Demonstrate how blockchain concepts can support transparent and tamper-evident product records.

### 5. Verification Records
Maintain structured product verification information and associated records for improved traceability.

### 6. Supply Chain Transparency
Bring product-related information together to make the movement of goods easier to understand and verify.

---

## How It Works

VeriFresh follows a product-centric verification workflow:

1. **Product Registration:** Product information is entered into the platform.
2. **Record Creation:** Product details and relevant supply-chain information are recorded.
3. **Traceability:** Product journey information is maintained as the product moves through the supply chain.
4. **QR Code Access:** A QR-based interface provides access to the associated product information.
5. **Verification:** Consumers can explore product details and available verification records.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend development and UI components |
| TypeScript | Type safety and application logic |
| Vite | Development environment and build tooling |
| Tailwind CSS | Styling and responsive UI |
| Browser Storage | Local data persistence |
| Mock Database | Demonstration of product and verification workflows |

---

## System Architecture

The application is structured around a product traceability and verification workflow.

```mermaid
flowchart TD
    A[Product Registration] --> B[Product Information]
    B --> C[Verification Records]
    C --> D[Supply Chain Tracking]
    D --> E[QR Code Access]
    E --> F[Product Verification]
    F --> G[Consumer]
```

The current implementation demonstrates the verification workflow through a simulated data environment, providing a foundation for integrating production blockchain infrastructure in the future.

---

## Getting Started

Follow these steps to run VeriFresh locally.

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Git

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/akshat1509-web/VeriFresh.git
```

**2. Navigate to the project directory**

```bash
cd VeriFresh
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the application**

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

---

## Project Vision

I envision VeriFresh as a step toward a food ecosystem where product information is accessible, verifiable, and transparent.

The broader vision is to build a platform that connects consumers, manufacturers, suppliers, and distributors through a shared product-traceability infrastructure.

By combining product provenance, QR-based authentication, and blockchain technology, VeriFresh aims to make trust and transparency an integral part of the food supply chain.

---

## License

Copyright © 2026 Akshat Kumar Taank. All rights reserved.

No permission is granted to copy, modify, redistribute, or commercially use this source code without prior written consent.

