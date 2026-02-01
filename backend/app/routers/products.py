from fastapi import APIRouter
from typing import List

from app.models.product import ProductCreate, ProductUpdate, ProductOut
from app.services import products_service

router = APIRouter(prefix="/products", tags=["products"])


@router.get("", response_model=List[ProductOut])
async def list_products():
    return await products_service.list_products()


@router.get("/{product_id}", response_model=ProductOut)
async def get_product(product_id: str):
    return await products_service.get_product(product_id)


@router.post("", response_model=ProductOut, status_code=201)
async def create_product(payload: ProductCreate):
    return await products_service.create_product(payload)


@router.put("/{product_id}", response_model=ProductOut)
async def update_product(product_id: str, payload: ProductUpdate):
    return await products_service.update_product(product_id, payload)


@router.delete("/{product_id}")
async def delete_product(product_id: str):
    return await products_service.delete_product(product_id)
