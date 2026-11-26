import type { GetProducts, Product, ProductPrice } from "./product.interface";
import type { GetProductsResponse, ProductPriceResponse, ProductResponse } from "./product.response";

export class ProductPriceMapper{
  static toDomain(price:ProductPriceResponse):ProductPrice{
    const {id, valueA, valueB, valueC, valueD, unitMeasure} = price;

    return{
      id,          
      valueA,
      valueB,
      valueC,
      valueD,
      unitMeasure,
    }
  }
}


export class ProductMapper{
  static toDomain(product:ProductResponse):Product{
    const {id, name, isActive, prices} = product;

    return{
      id,
      name,
      isActive,
      prices : prices.map(ProductPriceMapper.toDomain)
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

