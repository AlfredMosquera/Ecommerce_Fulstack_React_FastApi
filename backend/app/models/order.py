from datetime import datetime
from pydantic import BaseModel, Field
from typing import List


class OrderItemCreate(BaseModel):
    product_id: str
    name: str = Field(..., min_length=1, max_length=160)
    price: float = Field(..., gt=0)
    qty: int = Field(..., ge=1)


class OrderCreate(BaseModel):
    items: List[OrderItemCreate]


class OrderItemOut(OrderItemCreate):
    id: int


class OrderOut(BaseModel):
    id: int
    status: str
    total: float
    created_at: datetime
    items: List[OrderItemOut]
