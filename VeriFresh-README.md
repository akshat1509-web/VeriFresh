<div align="center">

# VeriFresh

### Transparent Food Provenance. From Farm to Table.

A blockchain-inspired food traceability and product verification experience that demonstrates how supply-chain events, product origins, certifications, and handling information can be presented through a unified platform.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20VeriFresh-0B8F67?style=for-the-badge)](https://verifresh-72689544.figma.site/)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=20232A)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)

**[Explore the Live Application](https://verifresh-72689544.figma.site/)**

</div>

---

## Overview

VeriFresh is a prototype platform for improving transparency and trust across product supply chains, with a primary focus on food provenance. It provides role-specific interfaces for the different participants in a supply chain and a consumer-facing experience for exploring a product's origin, journey, verification records, and associated impact information.

The project demonstrates a connected traceability workflow: producers can register products, supply-chain participants can interact with stage-specific portals, and consumers can explore product information through a verification interface. A simulated blockchain explorer and live-tracking view make the underlying workflow easier to understand.

VeriFresh is designed around one central idea: **product information should be traceable, understandable, and accessible throughout its journey.**

## The Problem

Supply chains often involve multiple independent participants, hand-offs, processing stages, and records. When information is fragmented, consumers and businesses can find it difficult to understand where a product came from, how it was handled, and which claims or certifications are associated with it.

VeriFresh explores a unified way to present this information by bringing product provenance, supply-chain events, verification indicators, and impact details into one experience.

## Key Features

### Consumer Verification

- Explore sample products and their provenance information.
- View product origin, category, descriptions, and verification indicators.
- Follow a visual supply-chain journey with locations, dates, and recorded events.
- Review certification information and ethical-sourcing details.
- Explore environmental impact metrics such as carbon, water, and energy indicators.
- Inspect ingredient-level histories for a multi-ingredient product demonstration.

### Role-Based Supply-Chain Portals

The interface provides separate portal experiences for different supply-chain participants:

| Portal | Purpose |
|---|---|
| Consumer | Explore and verify product information. |
| Farmer / Producer | Register harvested products and generate a product identifier. |
| Collector | Access a collection and transportation workflow. |
| Processor | Explore processing and manufacturing workflow screens. |
| Distributor | Access shipment and distribution workflow screens. |
| Retailer | Enter the consumer-facing product verification experience. |

### Product Registration and QR Demonstration

- Register product details such as name, category, quantity, origin, and harvest date.
- Generate a visual QR-style product graphic for demonstration.
- Record a simulated registration event in the local mock data service.

> **Prototype note:** The generated QR graphic is a visual placeholder, not a standards-compliant, scannable QR code. The camera interface requests camera access, but QR recognition is simulated rather than performed by a QR-decoding library.

### Blockchain Explorer Demonstration

- Browse sample blocks and transaction records.
- Inspect block numbers, timestamps, hashes, previous hashes, and validator labels.
- Search the displayed records using the explorer interface.
- View simulated transaction events created by the prototype workflow.

### Supply-Chain Tracking

- View sample supply-chain status updates.
- Explore locations, timestamps, and temperature information where available.
- See a periodically refreshed tracking interface.

### Onboarding Guide

- Explore separate introductory guidance for consumers and farmers.
- Follow step-by-step explanations of the product and its intended workflows.

## Product Demonstration

The project includes sample records for different product categories and traceability scenarios, including:

- Kissan Mixed Fruit Jam — a multi-ingredient example showing ingredient-level provenance.
- Ethiopian Single-Origin Coffee — origin, sourcing, and certification information.
- Essential Vaccine — a pharmaceutical cold-chain demonstration.
- Conflict-Free Diamond — a luxury-goods provenance example.
- Organic Salmon — a food-sourcing and sustainability example.

These are demonstration records bundled with the application. They should not be interpreted as live, independently verified supply-chain data.

## Technology Stack

| Technology | Role |
|---|---|
| React 18 | Component-based user interface. |
| TypeScript | Typed application code. |
| Vite 6 | Development server and production build tooling. |
| Tailwind CSS | Utility-first styling. |
| shadcn/ui and Radix UI | Reusable interface components and accessible primitives. |
| Lucide React | Interface icons. |
| Browser Local Storage | Persistence for the prototype's mock data. |
| Web MediaDevices API | Access to the device camera in the scanner demonstration. |

## How It Works

The current application uses a frontend mock service to demonstrate the intended traceability lifecycle.

```mermaid
flowchart TD
    A[Farmer / Producer] --> B[Register Product]
    B --> C[Create Demo Product Identifier]
    C --> D[Record Simulated Supply-Chain Event]
    D --> E[Collector Portal]
    E --> F[Processor Portal]
    F --> G[Distributor Portal]
    G --> H[Consumer Verification]
    H --> I[Explore Product Journey and Records]
    D --> J[Mock Blockchain Explorer]
    J --> I
```

### Current Data Flow

- The `MockDatabase` service stores prototype records in browser `localStorage`.
- Product registration creates a simulated transaction and a corresponding tracking update.
- The block explorer reads the sample and simulated block records from local storage.
- Product detail screens use bundled sample product data to render journeys, certifications, ingredient information, and impact indicators.
- The tracking screen reads locally stored updates and refreshes its displayed data periodically.

## Getting Started

### Prerequisites

- Node.js and npm installed on your machine.
- Git installed if you plan to clone the repository.

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/VeriFresh.git
cd VeriFresh
```

Replace `<your-username>` with your GitHub username and adjust the repository URL if you choose a different repository name.

### 2. Check the package name

The supplied `package.json` uses `TrueChain Provenance Tracker` as its package name. Because npm package names cannot contain spaces or uppercase letters, change the `name` field to a valid value before installing dependencies:

```json
{
  "name": "verifresh"
}
```

Keep the rest of the existing `package.json` fields unchanged.

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Vite is configured to start the development server on port `3000` and open the application in your browser.

### 5. Create a production build

```bash
npm run build
```

The production build is generated in the `build/` directory.

## Project Structure

```text
VeriFresh/
├── src/
│   ├── components/
│   │   ├── ui/                  # Reusable UI primitives
│   │   ├── LoginPortal.tsx      # Role selection and demo entry
│   │   ├── ConsumerPortal.tsx   # Consumer experience
│   │   ├── FarmerPortal.tsx     # Product registration workflow
│   │   ├── CollectorPortal.tsx  # Collection workflow interface
│   │   ├── ProcessorPortal.tsx  # Processing workflow interface
│   │   ├── DistributorPortal.tsx # Distribution workflow interface
│   │   ├── ProductScanner.tsx   # Product selection and scanner entry
│   │   ├── CameraQRScanner.tsx  # Camera access and scan simulation
│   │   ├── ProductDetails.tsx   # Product information and verification
│   │   ├── ProductJourney.tsx   # Supply-chain journey visualization
│   │   ├── BlockExplorer.tsx    # Simulated block explorer
│   │   ├── LiveTracking.tsx     # Supply-chain update feed
│   │   ├── OnboardingGuide.tsx  # User onboarding guide
│   │   ├── foodProductData.ts   # Bundled product demonstration data
│   │   └── kissanJamData.ts     # Multi-ingredient jam data
│   ├── services/
│   │   └── mockDatabase.ts      # Local-storage-backed mock service
│   ├── App.tsx                  # Main application and portal navigation
│   ├── main.tsx                 # React application entry point
│   └── index.css                # Application styles
├── index.html
├── package.json
├── vite.config.ts
└── README.md
```

## Prototype Scope and Limitations

VeriFresh is currently a frontend prototype intended to demonstrate product experiences and supply-chain workflows. The following implementation details are important when evaluating or extending the project:

- **No production blockchain connection:** Block and transaction records are simulated by the local mock database. The interface demonstrates blockchain concepts but does not submit transactions to a live blockchain network.
- **No IPFS integration in the supplied code:** The current project does not upload or retrieve documents from IPFS.
- **No production authentication:** Portal entry is role-based demonstration navigation, not a secure identity or access-control system.
- **Local browser persistence:** Mock records are stored in `localStorage` and are not synchronized across users, devices, or browsers.
- **QR generation is illustrative:** The generated QR-style image is not a real encoded QR code.
- **QR detection is simulated:** The camera interface accesses the device camera, but the scan-success action is triggered through a simulation control; no QR decoder is integrated.
- **Sample data is illustrative:** Bundled product histories, certification labels, locations, and metrics are sample content and are not independently verified claims.
- **Participant portals vary in implementation:** Some portals are interactive workflow demonstrations with local component state rather than a shared, persisted backend workflow.

For production use, these areas would need real backend services, authenticated roles, validated data sources, secure QR generation and decoding, and a deployed blockchain or other verifiable record infrastructure.

## Potential Next Steps

Possible areas for future development include:

- Integrate a backend service and shared database for multi-user records.
- Implement secure authentication and role-based authorization.
- Replace the QR placeholder with standards-compliant QR generation and decoding.
- Connect product-event records to a selected blockchain network or verifiable ledger.
- Add IPFS or another document-storage layer if decentralized document storage is required.
- Integrate trusted certification and supply-chain data providers.
- Add validation, audit trails, and monitoring for product-event submissions.
- Expand analytics and operational reporting for supply-chain participants.

## Contributing

Contributions, suggestions, and issue reports are welcome. If you plan to contribute, consider opening an issue first to discuss the proposed change.

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/your-feature-name`.
3. Commit your changes: `git commit -m "Add: your feature description"`.
4. Push the branch: `git push origin feature/your-feature-name`.
5. Open a pull request.

## Attribution

This project uses UI components from [shadcn/ui](https://ui.shadcn.com/) and [Radix UI](https://www.radix-ui.com/). Some imagery is sourced from [Unsplash](https://unsplash.com/). Refer to the relevant licenses and the project's attribution notes when redistributing these assets.

## License

No license file was included in the supplied project archive. Unless a license is added to the repository, the project should be treated as having no explicit open-source license.

---

<div align="center">

**VeriFresh — Making product provenance easier to explore and understand.**

[Live Demo](https://verifresh-72689544.figma.site/)

</div>
