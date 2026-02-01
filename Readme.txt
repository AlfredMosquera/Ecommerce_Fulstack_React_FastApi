📌 Features

Product list + product detail

Cart management (Redux Toolkit)

Checkout creates orders

Orders history + order detail

Swagger docs for API

🧱 Stack

Frontend: React + Vite + TypeScript + Tailwind + Redux Toolkit

Backend: FastAPI + Uvicorn + Pydantic

Databases: MongoDB (products) + PostgreSQL (orders)

Orchestration: Docker Compose

▶️ Run locally

docker compose up --build

Front: http://localhost:3000

API: http://localhost:8000/docs

🧠 Architecture

Frontend consumes REST API

Products stored in Mongo

Orders stored in Postgres (order + items)

✅ What I learned

Containerized dev environment

React routing and UI states

Redux global state for cart

FastAPI routers + schemas + Swagger

Integration of multiple DBs

🔜 Improvements

Persist cart in localStorage

Auth (JWT)

Admin panel to manage products

Better error handling and retries

Images upload / CDN