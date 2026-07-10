from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.dependencies import get_current_user, get_db
from app.models.entities import Template, User
from app.routers.utils import make_meta, parse_tags


router = APIRouter(prefix="/templates", tags=["Templates"])


def serialize_template(row: Template) -> dict:
    return {
        "id": row.id,
        "name": row.name,
        "subject": row.subject,
        "body": row.body,
        "tags": parse_tags(row.tags),
    }


@router.get("")
def get_templates(
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db),
    _: User = Depends(get_current_user),
):
    offset = (page - 1) * limit
    total = db.query(Template).count()
    rows = db.query(Template).offset(offset).limit(limit).all()
    return {"success": True, "data": [serialize_template(r) for r in rows], "meta": make_meta(page, limit, total)}


@router.get("/{template_id}")
def get_template(template_id: str, db: Session = Depends(get_db), _: User = Depends(get_current_user)):
    row = db.query(Template).filter(Template.id == template_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="Template not found")
    return {"success": True, "data": serialize_template(row)}


@router.post("")
def create_template(payload: dict, db: Session = Depends(get_db), _: User = Depends(get_current_user)):
    if not payload.get("name"):
        raise HTTPException(status_code=400, detail="Template name is required")

    tags = payload.get("tags", [])
    row = Template(
        name=payload["name"],
        subject=payload.get("subject", ""),
        body=payload.get("body", ""),
        tags=",".join(tags) if isinstance(tags, list) else str(tags),
    )
    db.add(row)
    db.commit()
    db.refresh(row)
    return {"success": True, "data": serialize_template(row)}


@router.put("/{template_id}")
def update_template(template_id: str, payload: dict, db: Session = Depends(get_db), _: User = Depends(get_current_user)):
    row = db.query(Template).filter(Template.id == template_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="Template not found")

    row.name = payload.get("name", row.name)
    row.subject = payload.get("subject", row.subject)
    row.body = payload.get("body", row.body)
    if "tags" in payload:
        tags = payload.get("tags", [])
        row.tags = ",".join(tags) if isinstance(tags, list) else str(tags)
    db.commit()
    db.refresh(row)
    return {"success": True, "data": serialize_template(row)}


@router.delete("/{template_id}")
def delete_template(template_id: str, db: Session = Depends(get_db), _: User = Depends(get_current_user)):
    row = db.query(Template).filter(Template.id == template_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="Template not found")
    db.delete(row)
    db.commit()
    return {"success": True}
