from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings

# Mongo health
from app.db.mongo import get_mongo_db

# Postgres (crear tablas)
from app.db.postgres import engine, Base
from app.db.pg_models import Order, OrderItem  # noqa: F401 (solo para registrar modelos)

# Routers
from app.routers.products import router as products_router
from app.routers.orders import router as orders_router


app = FastAPI(title="E-commerce API", version="0.2.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.cors_origins],  # si settings.cors_origins es string, déjalo así
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------- Startup: crear tablas en Postgres ----------
@app.on_event("startup")
async def on_startup():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)


# ---------- Health ----------
@app.get("/health")
async def health():
    return {"status": "ok"}


@app.get("/health/mongo")
async def health_mongo():
    db = get_mongo_db()
    collections = await db.list_collection_names()
    return {"mongo": "ok", "collections": collections}


# ---------- Routers ----------
app.include_router(products_router)
app.include_router(orders_router)
