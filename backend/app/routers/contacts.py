from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.dependencies import get_current_user, get_db
from app.models.entities import Contact, User
from app.routers.utils import make_meta, parse_tags


router = APIRouter(prefix="/contacts", tags=["Contacts"])


def serialize_contact(row: Contact) -> dict:
    return {
        "id": row.id,
        "email": row.email,
        "firstName": row.first_name,
        "lastName": row.last_name,
        "status": row.status,
        "tags": parse_tags(row.tags),
    }


@router.get("")
def get_contacts(
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db),
    _: User = Depends(get_current_user),
):
    offset = (page - 1) * limit
    total = db.query(Contact).count()
    rows = db.query(Contact).offset(offset).limit(limit).all()
    return {
        "success": True,
        "data": [serialize_contact(r) for r in rows],
        "meta": make_meta(page, limit, total),
    }


@router.get("/{contact_id}")
def get_contact(contact_id: str, db: Session = Depends(get_db), _: User = Depends(get_current_user)):
    row = db.query(Contact).filter(Contact.id == contact_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="Contact not found")
    return {"success": True, "data": serialize_contact(row)}


@router.post("")
def create_contact(payload: dict, db: Session = Depends(get_db), _: User = Depends(get_current_user)):
    email = payload.get("email")
    if not email:
        raise HTTPException(status_code=400, detail="Email is required")

    if db.query(Contact).filter(Contact.email == email).first():
        raise HTTPException(status_code=400, detail="Contact already exists")

    tags = payload.get("tags", [])
    row = Contact(
        email=email,
        first_name=payload.get("firstName", ""),
        last_name=payload.get("lastName", ""),
        status=payload.get("status", "SUBSCRIBED"),
        tags=",".join(tags) if isinstance(tags, list) else str(tags),
    )
    db.add(row)
    db.commit()
    db.refresh(row)
    return {"success": True, "data": serialize_contact(row)}


@router.put("/{contact_id}")
def update_contact(contact_id: str, payload: dict, db: Session = Depends(get_db), _: User = Depends(get_current_user)):
    row = db.query(Contact).filter(Contact.id == contact_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="Contact not found")

    row.first_name = payload.get("firstName", row.first_name)
    row.last_name = payload.get("lastName", row.last_name)
    row.status = payload.get("status", row.status)
    if "tags" in payload:
        tags = payload.get("tags", [])
        row.tags = ",".join(tags) if isinstance(tags, list) else str(tags)
    db.commit()
    db.refresh(row)
    return {"success": True, "data": serialize_contact(row)}


@router.delete("/{contact_id}")
def delete_contact(contact_id: str, db: Session = Depends(get_db), _: User = Depends(get_current_user)):
    row = db.query(Contact).filter(Contact.id == contact_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="Contact not found")
    db.delete(row)
    db.commit()
    return {"success": True, "message": "Contact deleted successfully"}
