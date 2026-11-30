from api.routers import shop


def order(client, *items):
    return client.post("/api/shop/orders", json={"items": [dict(item) for item in items]})


def test_catalog_has_all_three_milks(client):
    products = client.get("/api/shop/products").json()
    assert {product["milk"] for product in products} == {"cow", "goat", "sheep"}
    assert len({product["id"] for product in products}) == len(products)
    assert all(product["price_cents"] > 0 for product in products)


def test_order_is_priced_by_the_server(client):
    # The browser's price is ignored: the catalog says what a cheese costs
    response = order(
        client,
        {"product_id": "comte", "quantity": 2, "price_cents": 1},
        {"product_id": "chevre", "quantity": 1},
    )
    assert response.status_code == 200
    placed = response.json()
    assert placed["order_id"].startswith("FM-")
    assert [(line["product_id"], line["line_cents"]) for line in placed["items"]] == [
        ("comte", 2 * 1450),
        ("chevre", 850),
    ]
    assert placed["subtotal_cents"] == 3750
    assert placed["shipping_cents"] == shop.SHIPPING_CENTS
    assert placed["total_cents"] == 3750 + shop.SHIPPING_CENTS


def test_big_orders_ship_free(client):
    placed = order(client, {"product_id": "brie-de-meaux", "quantity": 5}).json()
    assert placed["subtotal_cents"] == 8000
    assert placed["shipping_cents"] == 0
    assert placed["total_cents"] == 8000


def test_the_same_cheese_twice_is_one_line(client):
    placed = order(
        client, {"product_id": "manchego", "quantity": 1}, {"product_id": "manchego", "quantity": 2}
    ).json()
    assert [(line["product_id"], line["quantity"]) for line in placed["items"]] == [("manchego", 3)]


def test_every_order_gets_its_own_number(client):
    numbers = {order(client, {"product_id": "gouda", "quantity": 1}).json()["order_id"] for _ in range(5)}
    assert len(numbers) == 5


def test_bad_orders_are_refused(client):
    assert client.post("/api/shop/orders", json={"items": []}).status_code == 422
    assert order(client, {"product_id": "plastic-cheese", "quantity": 1}).status_code == 422
    assert order(client, {"product_id": "comte", "quantity": 0}).status_code == 422
    assert order(client, {"product_id": "comte", "quantity": 21}).status_code == 422
