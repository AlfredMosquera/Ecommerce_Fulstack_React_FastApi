from typing import List, Optional
from bson import ObjectId
from fastapi import HTTPException

from app.db.mongo import get_mongo_db
from app.models.product import ProductCreate, ProductUpdate


COLLECTION = "products"


def _mongo_to_dict(doc: dict) -> dict:
    """
    Convierte el documento Mongo {_id: ObjectId} a {id: str}
    para enviarlo como JSON al frontend.
    """
    return {
        "id": str(doc["_id"]),
        "name": doc["name"],
        "description": doc.get("description"),
        "price": doc["price"],
        "stock": doc["stock"],
        "image_url": doc.get("image_url"),
        "attributes": doc.get("attributes", {}),
        "tags": doc.get("tags", []),
    }


async def list_products(limit: int = 50) -> List[dict]:
    db = get_mongo_db()
    cursor = db[COLLECTION].find().limit(limit)
    docs = await cursor.to_list(length=limit)
    return [_mongo_to_dict(d) for d in docs]


async def get_product(product_id: str) -> dict:
    if not ObjectId.is_valid(product_id):
        raise HTTPException(status_code=400, detail="Invalid product id")

    db = get_mongo_db()
    doc = await db[COLLECTION].find_one({"_id": ObjectId(product_id)})

    if not doc:
        raise HTTPException(status_code=404, detail="Product not found")

    return _mongo_to_dict(doc)


async def create_product(payload: ProductCreate) -> dict:
    db = get_mongo_db()
    data = payload.model_dump()

    result = await db[COLLECTION].insert_one(data)
    created = await db[COLLECTION].find_one({"_id": result.inserted_id})
    return _mongo_to_dict(created)


async def update_product(product_id: str, payload: ProductUpdate) -> dict:
    if not ObjectId.is_valid(product_id):
        raise HTTPException(status_code=400, detail="Invalid product id")

    db = get_mongo_db()
    updates = {k: v for k, v in payload.model_dump().items() if v is not None}

    if not updates:
        raise HTTPException(status_code=400, detail="No fields to update")

    res = await db[COLLECTION].update_one(
        {"_id": ObjectId(product_id)},
        {"$set": updates},
    )

    if res.matched_count == 0:
        raise HTTPException(status_code=404, detail="Product not found")

    doc = await db[COLLECTION].find_one({"_id": ObjectId(product_id)})
    return _mongo_to_dict(doc)


async def delete_product(product_id: str) -> dict:
    if not ObjectId.is_valid(product_id):
        raise HTTPException(status_code=400, detail="Invalid product id")

    db = get_mongo_db()
    res = await db[COLLECTION].delete_one({"_id": ObjectId(product_id)})

    if res.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Product not found")

    return {"deleted": True, "id": product_id}
