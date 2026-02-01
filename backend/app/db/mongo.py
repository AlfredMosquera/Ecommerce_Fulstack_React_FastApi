from motor.motor_asyncio import AsyncIOMotorClient
from app.core.config import settings

# Mongo usa auth en admin cuando se crea root user
MONGO_URI = (
    f"mongodb://{settings.mongo_root_user}:{settings.mongo_root_password}"
    f"@{settings.mongo_host}:{settings.mongo_port}/admin"
)

client = AsyncIOMotorClient(MONGO_URI)

def get_mongo_db():
    # Base de datos lógica para productos (flexibles)
    return client["products_db"]
