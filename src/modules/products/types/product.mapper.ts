import type { GetProducts, Product, ProductPrice } from "./product.interface";
import type { GetProductsResponse, ProductPriceResponse, ProductResponse } from "./product.response";

export class ProductPriceMapper{
  static toDomain(price:ProductPriceResponse):ProductPrice{
    const {id, priceLow, priceNormal, priceHigh, unitMeasure} = price;

    return{
      id,          
      priceLow,
      priceNormal,
      priceHigh,
      unitMeasure,
    }
  }
}


export class ProductMapper{
  static toDomain(product:ProductResponse):Product{
    const {id, name, isActive, price} = product;

    return{
      id,
      name,
      isActive,
      price : ProductPriceMapper.toDomain(price)
    }
  }
}


export class GetProductsMapper{
  static toDomain(getProduct:GetProductsResponse):GetProducts{
    const {data, page, size, total} = getProduct;

    return{
      data: data.map(ProductMapper.toDomain),
      page,
      size,
      total
    }
  }
}

