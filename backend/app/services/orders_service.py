from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.db.pg_models import Order, OrderItem
from app.models.order import OrderCreate


async def list_orders(session: AsyncSession):
    result = await session.execute(
        select(Order)
        .options(selectinload(Order.items))
        .order_by(Order.id.desc())
    )
    return result.scalars().all()


async def get_order(session: AsyncSession, order_id: int):
    result = await session.execute(
        select(Order)
        .options(selectinload(Order.items))
        .where(Order.id == order_id)
    )
    return result.scalars().first()


async def create_order(session: AsyncSession, payload: OrderCreate):
    total = sum((it.price * it.qty) for it in payload.items)

    order = Order(status="created", total=total)
    session.add(order)
    await session.flush()  # obtiene order.id sin commit

    for it in payload.items:
        session.add(
            OrderItem(
                order_id=order.id,
                product_id=it.product_id,
                name=it.name,
                price=it.price,
                qty=it.qty,
            )
        )

    await session.commit()

    # Re-consulta con items cargados (evita MissingGreenlet)
    return await get_order(session, order.id)
