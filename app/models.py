from sqlalchemy import Column, String, Float, Integer
from .database import Base

class Item(Base):
    __tablename__ = "items"

    id = Column(String, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    description = Column(String(200))
    price = Column(Float)
    quantity = Column(Integer)