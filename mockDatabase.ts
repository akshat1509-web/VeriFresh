// Mock Database Service - Simulates backend operations with localStorage
// In a real application, this would connect to Supabase or another backend

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  origin: string;
  blockchainId: string;
  lastVerified: string;
  certifications: any[];
  journey: any[];
  environmentalImpact: any;
  ethicalData: any;
  ingredients?: Ingredient[];
  status: 'active' | 'in-transit' | 'completed';
  producerId?: string;
}

export interface Ingredient {
  id: string;
  name: string;
  origin: string;
  farmerId: string;
  farmerName: string;
  harvestDate: string;
  quantity: string;
  image: string;
  blockchainId: string;
  journey: any[];
}

export interface BlockchainBlock {
  blockNumber: number;
  timestamp: string;
  hash: string;
  previousHash: string;
  transactions: Transaction[];
  validator: string;
}

export interface Transaction {
  txHash: string;
  productId: string;
  productName: string;
  action: string;
  timestamp: string;
  verifiedBy: string;
  location: string;
}

export interface LiveUpdate {
  id: string;
  productId: string;
  productName: string;
  status: string;
  location: string;
  timestamp: string;
  temperature?: string;
  coordinates?: string;
}

class MockDatabase {
  private static instance: MockDatabase;

  private constructor() {
    this.initializeData();
  }

  public static getInstance(): MockDatabase {
    if (!MockDatabase.instance) {
      MockDatabase.instance = new MockDatabase();
    }
    return MockDatabase.instance;
  }

  private initializeData() {
    if (!localStorage.getItem('blockchain_blocks')) {
      const initialBlocks = this.generateInitialBlocks();
      localStorage.setItem('blockchain_blocks', JSON.stringify(initialBlocks));
    }

    if (!localStorage.getItem('live_updates')) {
      const initialUpdates = this.generateInitialUpdates();
      localStorage.setItem('live_updates', JSON.stringify(initialUpdates));
    }
  }

  private generateInitialBlocks(): BlockchainBlock[] {
    return [
      {
        blockNumber: 1247893,
        timestamp: '2025-11-01T14:23:45Z',
        hash: '0x7f3c4a9e2d1b8f6e5a4c3d2e1f0a9b8c7d6e5f4a',
        previousHash: '0x6e2c3a8d1c0b7f5e4a3c2d1e0f9a8b7c6d5e4f3a',
        transactions: [
          {
            txHash: '0x7f3c...5f4a',
            productId: 'coffee-001',
            productName: 'Ethiopian Coffee',
            action: 'Harvest Recorded',
            timestamp: '2025-11-01T14:23:45Z',
            verifiedBy: 'Yirgacheffe Farmers Cooperative',
            location: 'Yirgacheffe, Ethiopia'
          }
        ],
        validator: 'Node-EU-042'
      },
      {
        blockNumber: 1247894,
        timestamp: '2025-11-01T14:28:12Z',
        hash: '0x8a4d5b9f3e2c1d7f6b5a4c3d2e1f0a9b8c7d6e5f',
        previousHash: '0x7f3c4a9e2d1b8f6e5a4c3d2e1f0a9b8c7d6e5f4a',
        transactions: [
          {
            txHash: '0x2a8d...9c3f',
            productId: 'kissan-jam-001',
            productName: 'Kissan Mixed Fruit Jam',
            action: 'Strawberry Harvest',
            timestamp: '2025-11-01T14:28:12Z',
            verifiedBy: 'Maharashtra Strawberry Farm',
            location: 'Mahabaleshwar, India'
          }
        ],
        validator: 'Node-ASIA-015'
      },
      {
        blockNumber: 1247895,
        timestamp: '2025-11-01T14:32:58Z',
        hash: '0x9b5e6c1f4d3e2a8f7c6b5a4d3e2f1a0b9c8d7e6f',
        previousHash: '0x8a4d5b9f3e2c1d7f6b5a4c3d2e1f0a9b8c7d6e5f',
        transactions: [
          {
            txHash: '0x5b9e...7d2a',
            productId: 'pharma-001',
            productName: 'Essential Vaccine',
            action: 'Cold Chain Transit',
            timestamp: '2025-11-01T14:32:58Z',
            verifiedBy: 'MedAir Logistics',
            location: 'In Transit'
          }
        ],
        validator: 'Node-EU-089'
      }
    ];
  }

  private generateInitialUpdates(): LiveUpdate[] {
    return [
      {
        id: 'update-1',
        productId: 'kissan-jam-001',
        productName: 'Kissan Mixed Fruit Jam',
        status: 'Manufacturing',
        location: 'HUL Food Factory, Pune',
        timestamp: new Date().toISOString(),
        temperature: '22°C',
        coordinates: '18.5204°N, 73.8567°E'
      },
      {
        id: 'update-2',
        productId: 'coffee-001',
        productName: 'Ethiopian Coffee',
        status: 'In Transit',
        location: 'Distribution Center',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        temperature: '18°C',
        coordinates: '52.5200°N, 13.4050°E'
      }
    ];
  }

  // Products
  public getProduct(id: string): Product | null {
    const products = this.getAllProducts();
    return products.find(p => p.id === id) || null;
  }

  public getAllProducts(): Product[] {
    const productsJson = localStorage.getItem('all_products');
    if (productsJson) {
      return JSON.parse(productsJson);
    }
    return [];
  }

  public addProduct(product: Product): void {
    const products = this.getAllProducts();
    products.push(product);
    localStorage.setItem('all_products', JSON.stringify(products));
  }

  public updateProduct(id: string, updates: Partial<Product>): void {
    const products = this.getAllProducts();
    const index = products.findIndex(p => p.id === id);
    if (index !== -1) {
      products[index] = { ...products[index], ...updates };
      localStorage.setItem('all_products', JSON.stringify(products));
    }
  }

  // Blockchain Blocks
  public getBlocks(): BlockchainBlock[] {
    const blocksJson = localStorage.getItem('blockchain_blocks');
    return blocksJson ? JSON.parse(blocksJson) : [];
  }

  public addBlock(block: BlockchainBlock): void {
    const blocks = this.getBlocks();
    blocks.push(block);
    localStorage.setItem('blockchain_blocks', JSON.stringify(blocks));
  }

  public getLatestBlock(): BlockchainBlock | null {
    const blocks = this.getBlocks();
    return blocks.length > 0 ? blocks[blocks.length - 1] : null;
  }

  // Live Updates
  public getLiveUpdates(): LiveUpdate[] {
    const updatesJson = localStorage.getItem('live_updates');
    return updatesJson ? JSON.parse(updatesJson) : [];
  }

  public addLiveUpdate(update: LiveUpdate): void {
    const updates = this.getLiveUpdates();
    updates.unshift(update);
    // Keep only last 50 updates
    if (updates.length > 50) {
      updates.splice(50);
    }
    localStorage.setItem('live_updates', JSON.stringify(updates));
  }

  // QR Code Generation
  public generateQRData(productId: string): string {
    return `VF-${productId}-${Date.now()}`;
  }

  // Simulate blockchain transaction
  public recordBlockchainTransaction(
    productId: string,
    productName: string,
    action: string,
    location: string,
    verifiedBy: string
  ): string {
    const latestBlock = this.getLatestBlock();
    const txHash = `0x${Math.random().toString(16).substr(2, 40)}`;
    
    const newBlock: BlockchainBlock = {
      blockNumber: latestBlock ? latestBlock.blockNumber + 1 : 1000000,
      timestamp: new Date().toISOString(),
      hash: `0x${Math.random().toString(16).substr(2, 40)}`,
      previousHash: latestBlock?.hash || '0x0000000000000000000000000000000000000000',
      transactions: [
        {
          txHash,
          productId,
          productName,
          action,
          timestamp: new Date().toISOString(),
          verifiedBy,
          location
        }
      ],
      validator: `Node-${['EU', 'ASIA', 'US'][Math.floor(Math.random() * 3)]}-${String(Math.floor(Math.random() * 100)).padStart(3, '0')}`
    };

    this.addBlock(newBlock);
    return txHash;
  }
}

export const db = MockDatabase.getInstance();
