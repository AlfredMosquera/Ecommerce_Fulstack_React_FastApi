from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    # CORS
    cors_origins: str = "http://localhost:3000"

    # Postgres (host/port vienen por env desde compose)
    postgres_user: str = "app_user"
    postgres_password: str = "app_pass"
    postgres_db: str = "ecommerce_db"
    postgres_host: str = "postgres"
    postgres_port: int = 5432

    # Mongo
    mongo_root_user: str = "mongo_root"
    mongo_root_password: str = "mongo_pass"
    mongo_host: str = "mongo"
    mongo_port: int = 27017

    class Config:
        env_file = ".env"
        extra = "ignore"  # ignora vars extra que no usemos


settings = Settings()
