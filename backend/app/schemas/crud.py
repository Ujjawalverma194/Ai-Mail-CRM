from pydantic import BaseModel
from typing import Any


class PaginationQuery(BaseModel):
    page: int = 1
    limit: int = 10


class GenericPayload(BaseModel):
    data: dict[str, Any]
