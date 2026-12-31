
from app.database.database import Base, engine

# Import models so SQLAlchemy registers them
from app.models.document import Document


def create_tables():

    Base.metadata.create_all(bind=engine)

    print("Database tables created successfully!")


if __name__ == "__main__":
    create_tables()
