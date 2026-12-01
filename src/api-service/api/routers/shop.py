"""A mock cheese shop: a fixed catalog, and orders that are priced but never stored, charged or shipped.

GET  /api/shop/products   the catalog
POST /api/shop/orders     {items: [{product_id, quantity}]} -> the order, priced here, not by the browser
"""

import secrets
from datetime import UTC, datetime

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

router = APIRouter()

SHIPPING_CENTS = 800
FREE_SHIPPING_FROM_CENTS = 7500  # orders of $75 or more ship free

PRODUCTS = [
    {
        "id": "comte",
        "name": "Comté, 18 months",
        "milk": "cow",
        "origin": "Jura, France",
        "weight": "250 g",
        "price_cents": 1450,
        "description": "Nutty, brothy and a little sweet, with crunchy crystals.",
    },
    {
        "id": "brie-de-meaux",
        "name": "Brie de Meaux",
        "milk": "cow",
        "origin": "Île-de-France, France",
        "weight": "300 g",
        "price_cents": 1600,
        "description": "Buttery and mushroomy under a bloomy white rind.",
    },
    {
        "id": "cheddar",
        "name": "Clothbound Cheddar",
        "milk": "cow",
        "origin": "Somerset, England",
        "weight": "250 g",
        "price_cents": 1350,
        "description": "Sharp and savoury, with an earthy rind.",
    },
    {
        "id": "gouda",
        "name": "Aged Gouda",
        "milk": "cow",
        "origin": "North Holland, Netherlands",
        "weight": "250 g",
        "price_cents": 1200,
        "description": "Caramel and butterscotch, firm enough to shave.",
    },
    {
        "id": "chevre",
        "name": "Fresh Chèvre",
        "milk": "goat",
        "origin": "Loire Valley, France",
        "weight": "150 g",
        "price_cents": 850,
        "description": "Bright, lemony and spreadable.",
    },
    {
        "id": "garrotxa",
        "name": "Garrotxa",
        "milk": "goat",
        "origin": "Catalonia, Spain",
        "weight": "250 g",
        "price_cents": 1500,
        "description": "Mild and nutty under a velvety grey rind.",
    },
    {
        "id": "manchego",
        "name": "Manchego, 12 months",
        "milk": "sheep",
        "origin": "La Mancha, Spain",
        "weight": "250 g",
        "price_cents": 1300,
        "description": "Firm, rich and nutty, with a zigzag rind.",
    },
    {
        "id": "roquefort",
        "name": "Roquefort",
        "milk": "sheep",
        "origin": "Aveyron, France",
        "weight": "150 g",
        "price_cents": 1150,
        "description": "Creamy and salty, with sharp blue veins.",
    },
    {
        "id": "pecorino",
        "name": "Pecorino Romano",
        "milk": "sheep",
        "origin": "Lazio, Italy",
        "weight": "200 g",
        "price_cents": 1000,
        "description": "Salty and sharp, made for grating over pasta.",
    },
]
PRODUCTS_BY_ID = {product["id"]: product for product in PRODUCTS}


class OrderItem(BaseModel):
    product_id: str
    quantity: int = Field(ge=1, le=20)


class Order(BaseModel):
    items: list[OrderItem] = Field(min_length=1)


@router.get("/products")
def get_products():
    return PRODUCTS


@router.post("/orders")
def place_order(order: Order):
    # The same cheese twice is one line; prices come from the catalog, never from the browser
    quantities: dict[str, int] = {}
    for item in order.items:
        if item.product_id not in PRODUCTS_BY_ID:
            raise HTTPException(422, f"There is no cheese called {item.product_id!r} in the shop")
        quantities[item.product_id] = quantities.get(item.product_id, 0) + item.quantity

    lines = []
    for product_id, quantity in quantities.items():
        product = PRODUCTS_BY_ID[product_id]
        lines.append(
            {
                "product_id": product_id,
                "name": product["name"],
                "quantity": quantity,
                "price_cents": product["price_cents"],
                "line_cents": product["price_cents"] * quantity,
            }
        )
    subtotal = sum(line["line_cents"] for line in lines)
    shipping = 0 if subtotal >= FREE_SHIPPING_FROM_CENTS else SHIPPING_CENTS

    return {
        "order_id": f"FM-{secrets.token_hex(3).upper()}",
        "placed_at": datetime.now(UTC).isoformat(timespec="seconds"),
        "items": lines,
        "subtotal_cents": subtotal,
        "shipping_cents": shipping,
        "total_cents": subtotal + shipping,
        "message": "Order placed. This is a demo shop: nothing is charged or shipped.",
    }
