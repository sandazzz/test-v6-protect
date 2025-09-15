import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';
import { promises as fs } from 'fs';
import { join } from 'path';

type DbShape = { products: Product[] };

@Injectable()
export class ProductService {
  //json path
  private readonly dbPath = join(process.cwd(), 'db.json');

  //to be sure that the json exist
  private async ensureDb(): Promise<void> {
    try {
      await fs.access(this.dbPath);
    } catch {
      console.error("Il n'y a pas de json");
      // const initial: DbShape = { products: [] };
      // await fs.writeFile(
      //   this.dbPath,
      //   JSON.stringify(initial, null, 2),
      //   'utf-8',
      // );
    }
  }

  //return all the data in the json
  private async readDB(): Promise<DbShape> {
    await this.ensureDb();
    const raw = await fs.readFile(this.dbPath, 'utf-8');
    return JSON.parse(raw);
  }

  //write the the new data base
  private async writeDB(db: DbShape): Promise<void> {
    await this.ensureDb();
    await fs.writeFile(this.dbPath, JSON.stringify(db, null, 2), 'utf-8');
  }

  //calulate the new id
  private nextId(products: Product[]): number {
    return products.length ? Math.max(...products.map((p) => p.id)) + 1 : 1;
  }

  async findAll(): Promise<Product[]> {
    const db = await this.readDB();
    return db.products;
  }

  async create(createProductDto: CreateProductDto) {
    const db = await this.readDB();
    const newProduct: Product = {
      id: this.nextId(db.products),
      ...createProductDto,
    };
    db.products.push(newProduct);
    await this.writeDB(db);
    return { succues: true, message: newProduct };
  }

  async remove(id: number) {
    const db = await this.readDB();
    const before = db.products.length;
    db.products = db.products.filter((p) => p.id !== id);

    if (db.products.length === before) {
      throw new Error(`Product this id=${id} is not found`);
    }
    await this.writeDB(db);
    return { succes: true, message: 'the product has been deleted' };
  }
}
