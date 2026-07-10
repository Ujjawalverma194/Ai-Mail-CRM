import json

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.dependencies import get_current_user, get_db, require_roles
from app.models.entities import AppSetting, User
from app.routers.utils import parse_json_text


router = APIRouter(prefix="/settings", tags=["Settings"])


@router.get("")
def get_all_settings(db: Session = Depends(get_db), _: User = Depends(get_current_user)):
    rows = db.query(AppSetting).all()
    data = {row.section: parse_json_text(row.payload_json, {}) for row in rows}
    return {"success": True, "data": data}


@router.get("/{section}")
def get_section_settings(section: str, db: Session = Depends(get_db), _: User = Depends(get_current_user)):
    row = db.query(AppSetting).filter(AppSetting.section == section).first()
    if not row:
        return {"success": True, "data": {}}
    return {"success": True, "data": parse_json_text(row.payload_json, {})}


@router.patch("/{section}")
def patch_settings(section: str, payload: dict, db: Session = Depends(get_db), _: User = Depends(require_roles("ADMIN"))):
    row = db.query(AppSetting).filter(AppSetting.section == section).first()
    if not row:
        row = AppSetting(section=section, payload_json=json.dumps(payload))
        db.add(row)
    else:
        existing = parse_json_text(row.payload_json, {})
        existing.update(payload)
        row.payload_json = json.dumps(existing)

    db.commit()
    db.refresh(row)
    return {"success": True, "data": parse_json_text(row.payload_json, {})}
