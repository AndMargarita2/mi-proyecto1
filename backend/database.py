import os

from sqlalchemy import create_engine, inspect, text
from sqlalchemy.orm import declarative_base, sessionmaker

# En local se usa SQLite; en producción se define DATABASE_URL (Postgres).
# El disco de los planes gratuitos suele ser efímero: con SQLite ahí, la base
# se borra en cada redespliegue. Para algo que deba persistir, Postgres.
SQLALCHEMY_DATABASE_URL = os.environ.get("DATABASE_URL", "sqlite:///./app.db")

# Render y varios proveedores entregan la URL con el esquema antiguo
# "postgres://", que SQLAlchemy 2 ya no reconoce.
if SQLALCHEMY_DATABASE_URL.startswith("postgres://"):
    SQLALCHEMY_DATABASE_URL = SQLALCHEMY_DATABASE_URL.replace("postgres://", "postgresql://", 1)

_is_sqlite = SQLALCHEMY_DATABASE_URL.startswith("sqlite")

engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    # check_same_thread solo aplica a SQLite; Postgres falla si se le pasa.
    connect_args={"check_same_thread": False} if _is_sqlite else {},
    pool_pre_ping=not _is_sqlite,
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def run_migrations() -> None:
    """Altera tablas ya existentes para columnas nuevas: Base.metadata.create_all
    solo crea tablas que faltan, no agrega columnas a las que ya existen."""
    inspector = inspect(engine)
    if "presentations" not in inspector.get_table_names():
        return
    columns = {col["name"] for col in inspector.get_columns("presentations")}
    if "category" not in columns:
        with engine.begin() as conn:
            conn.execute(
                text("ALTER TABLE presentations ADD COLUMN category VARCHAR NOT NULL DEFAULT 'tech'")
            )
