import json

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.dependencies import get_current_user, get_db
from app.models.entities import Automation, User
from app.routers.utils import make_meta, parse_json_text


router = APIRouter(prefix="/automations", tags=["Automations"])


def serialize_automation(row: Automation) -> dict:
    return {
        "id": row.id,
        "name": row.name,
        "status": row.status,
        "triggerType": row.trigger_type,
        "config": parse_json_text(row.config_json, {}),
    }


@router.get("")
def get_automations(
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db),
    _: User = Depends(get_current_user),
):
    offset = (page - 1) * limit
    total = db.query(Automation).count()
    rows = db.query(Automation).offset(offset).limit(limit).all()
    return {"success": True, "data": [serialize_automation(r) for r in rows], "meta": make_meta(page, limit, total)}


@router.get("/{automation_id}")
def get_automation(automation_id: str, db: Session = Depends(get_db), _: User = Depends(get_current_user)):
    row = db.query(Automation).filter(Automation.id == automation_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="Automation not found")
    return {"success": True, "data": serialize_automation(row)}


@router.post("")
def create_automation(payload: dict, db: Session = Depends(get_db), _: User = Depends(get_current_user)):
    if not payload.get("name"):
        raise HTTPException(status_code=400, detail="Automation name is required")

    row = Automation(
        name=payload["name"],
        status=payload.get("status", "ACTIVE"),
        trigger_type=payload.get("triggerType", "MANUAL"),
        config_json=json.dumps(payload.get("config", {})),
    )
    db.add(row)
    db.commit()
    db.refresh(row)
    return {"success": True, "data": serialize_automation(row)}


@router.put("/{automation_id}")
def update_automation(automation_id: str, payload: dict, db: Session = Depends(get_db), _: User = Depends(get_current_user)):
    row = db.query(Automation).filter(Automation.id == automation_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="Automation not found")

    row.name = payload.get("name", row.name)
    row.status = payload.get("status", row.status)
    row.trigger_type = payload.get("triggerType", row.trigger_type)
    if "config" in payload:
        row.config_json = json.dumps(payload.get("config", {}))
    db.commit()
    db.refresh(row)
    return {"success": True, "data": serialize_automation(row)}


@router.delete("/{automation_id}")
def delete_automation(automation_id: str, db: Session = Depends(get_db), _: User = Depends(get_current_user)):
    row = db.query(Automation).filter(Automation.id == automation_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="Automation not found")
    db.delete(row)
    db.commit()
    return {"success": True}
