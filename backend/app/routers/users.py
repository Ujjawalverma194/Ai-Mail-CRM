from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.core.security import hash_password
from app.dependencies import get_current_user, get_db, require_roles
from app.models.entities import User
from app.routers.utils import make_meta


router = APIRouter(prefix="/users", tags=["Users"])


@router.get("")
def get_users(
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db),
    _: User = Depends(get_current_user),
):
    offset = (page - 1) * limit
    total = db.query(User).count()
    rows = db.query(User).offset(offset).limit(limit).all()

    data = [
        {
            "id": row.id,
            "email": row.email,
            "firstName": row.first_name,
            "lastName": row.last_name,
            "role": row.role,
            "organizationId": row.organization_id,
        }
        for row in rows
    ]
    return {"success": True, "data": data, "meta": make_meta(page, limit, total)}


@router.get("/{user_id}")
def get_user(user_id: str, db: Session = Depends(get_db), _: User = Depends(get_current_user)):
    row = db.query(User).filter(User.id == user_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="User not found")
    return {
        "success": True,
        "data": {
            "id": row.id,
            "email": row.email,
            "firstName": row.first_name,
            "lastName": row.last_name,
            "role": row.role,
            "organizationId": row.organization_id,
        },
    }


@router.post("")
def create_user(payload: dict, db: Session = Depends(get_db), _: User = Depends(require_roles("ADMIN"))):
    email = payload.get("email")
    password = payload.get("password", "ChangeMe123")
    if not email:
        raise HTTPException(status_code=400, detail="Email is required")
    if db.query(User).filter(User.email == email).first():
        raise HTTPException(status_code=400, detail="Email already exists")

    row = User(
        email=email,
        first_name=payload.get("firstName", ""),
        last_name=payload.get("lastName", ""),
        role=payload.get("role", "MARKETING_MANAGER"),
        organization_id=payload.get("organizationId") or payload.get("organization_id") or "org_default",
        password_hash=hash_password(password),
        is_verified=True,
    )
    db.add(row)
    db.commit()
    db.refresh(row)
    return {"success": True, "data": {"id": row.id, "email": row.email, "role": row.role}}


@router.put("/{user_id}")
def update_user(user_id: str, payload: dict, db: Session = Depends(get_db), _: User = Depends(require_roles("ADMIN"))):
    row = db.query(User).filter(User.id == user_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="User not found")

    row.first_name = payload.get("firstName", row.first_name)
    row.last_name = payload.get("lastName", row.last_name)
    row.role = payload.get("role", row.role)
    if payload.get("password"):
        row.password_hash = hash_password(payload["password"])
    db.commit()
    db.refresh(row)

    return {"success": True, "data": {"id": row.id, "email": row.email, "role": row.role}}


@router.delete("/{user_id}")
def delete_user(user_id: str, db: Session = Depends(get_db), _: User = Depends(require_roles("ADMIN"))):
    row = db.query(User).filter(User.id == user_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="User not found")
    db.delete(row)
    db.commit()
    return {"success": True}
