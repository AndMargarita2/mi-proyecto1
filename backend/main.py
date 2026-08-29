import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import Base, SessionLocal, engine, run_migrations
from routers import admin_router, auth_router, presentations_router

Base.metadata.create_all(bind=engine)
run_migrations()


def bootstrap_admin() -> None:
    """Crea el primer admin a partir de variables de entorno, si no hay ninguno.

    La base arranca vacía a propósito (sin datos de demo). Pero sin un admin
    nadie puede aprobar solicitudes, así que la app quedaría inutilizable: este
    es el único usuario que se crea solo, y solo si defines las dos variables.
    """
    email = os.environ.get("ADMIN_EMAIL")
    password = os.environ.get("ADMIN_PASSWORD")
    if not email or not password:
        return

    # Import diferido: auth valida JWT_SECRET al importarse.
    from auth import hash_password
    from models import User

    db = SessionLocal()
    try:
        if db.query(User).filter(User.is_admin.is_(True)).first():
            return
        db.add(
            User(
                email=email,
                display_name=os.environ.get("ADMIN_NAME", "Admin"),
                hashed_password=hash_password(password),
                is_admin=True,
                status="approved",
            )
        )
        db.commit()
    finally:
        db.close()


bootstrap_admin()

app = FastAPI(title="mi-proyecto1 API")

# Orígenes de desarrollo: la Mac (localhost) y cualquier equipo de la red local
# —el celular— entrando por la IP privada del router. Sin esto el navegador del
# teléfono bloquea las llamadas a la API por CORS.
# Rangos privados: 192.168.x.x, 10.x.x.x y 172.16-31.x.x, en cualquier puerto.
LAN_ORIGIN_REGEX = (
    r"http://(localhost|127\.0\.0\.1"
    r"|192\.168\.\d{1,3}\.\d{1,3}"
    r"|10\.\d{1,3}\.\d{1,3}\.\d{1,3}"
    r"|172\.(1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3})"
    r"(:\d+)?"
)

# Orígenes de producción: la URL de Cloudflare Pages. Se define en
# ALLOWED_ORIGINS separada por comas, p. ej.
#   https://mi-proyecto.pages.dev,https://midominio.com
_extra = [o.strip() for o in os.environ.get("ALLOWED_ORIGINS", "").split(",") if o.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=_extra,
    allow_origin_regex=LAN_ORIGIN_REGEX,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router.router, prefix="/auth", tags=["auth"])
app.include_router(presentations_router.router, prefix="/presentaciones", tags=["presentaciones"])
app.include_router(admin_router.router, prefix="/admin", tags=["admin"])


@app.get("/")
def read_root():
    return {"mensaje": "mi-proyecto1 API"}
