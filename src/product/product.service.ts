import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private productRepo: Repository<Product>,
  ) {}
  async create(createProductDto: CreateProductDto) {
    const existingProduct = await this.productRepo.findOne({
      where: { name: createProductDto.name },
    });

    if (existingProduct) {
      throw new UnauthorizedException('This product already exists');
    }

    const newProduct = this.productRepo.create(createProductDto);
    await this.productRepo.save(newProduct);

    return {
      message: 'Product created successfully',
      status: true,
      data: newProduct,
    };
  }
  async findAll() {
    const products = await this.productRepo.find();

    return {
      message: 'Product list fetched successfully',
      status: true,
      data: products,
    };
  }
  async findOne(id: number) {
    const product = await this.productRepo.findOne({
      where: { id },
    });

    if (!product) {
      throw new NotFoundException(`Product with ID ${id} not found`);
    }

    return {
      message: 'Product fetched successfully',
      status: true,
      data: product,
    };
  }
  async update(id: number, updateProductDto: UpdateProductDto) {
    const product = await this.productRepo.findOne({
      where: { id },
    });

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    const updatedProduct = this.productRepo.merge(
      product,
      updateProductDto,
    );

    await this.productRepo.save(updatedProduct);

    return {
      message: 'Product updated successfully',
      status: true,
      data: updatedProduct,
    };
  }
  async remove(id: number) {
    const product = await this.productRepo.findOne({
      where: { id },
    });

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    await this.productRepo.remove(product);

    return {
      message: 'Product deleted successfully',
      status: true,
    };
  }
}
