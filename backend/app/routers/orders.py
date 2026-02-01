from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.postgres import get_session
from app.models.order import OrderCreate, OrderOut
from app.services.orders_service import list_orders, get_order, create_order

router = APIRouter(prefix="/orders", tags=["orders"])

@router.get("", response_model=list[OrderOut])
async def list_orders_route(session: AsyncSession = Depends(get_session)):
    return await list_orders(session)

@router.get("/{order_id}", response_model=OrderOut)
async def get_order_route(order_id: int, session: AsyncSession = Depends(get_session)):
    order = await get_order(session, order_id)
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    return order

@router.post("", response_model=OrderOut, status_code=201)
async def create_order_route(payload: OrderCreate, session: AsyncSession = Depends(get_session)):
    return await create_order(session, payload)
