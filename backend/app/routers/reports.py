import json

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.dependencies import get_current_user, get_db
from app.models.entities import Report, User
from app.routers.utils import make_meta, parse_json_text


router = APIRouter(prefix="/reports", tags=["Reports"])


def serialize_report(row: Report) -> dict:
    return {
        "id": row.id,
        "name": row.name,
        "type": row.report_type,
        "config": parse_json_text(row.config_json, {}),
    }


@router.get("")
def get_reports(
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db),
    _: User = Depends(get_current_user),
):
    offset = (page - 1) * limit
    total = db.query(Report).count()
    rows = db.query(Report).offset(offset).limit(limit).all()
    return {"success": True, "data": [serialize_report(r) for r in rows], "meta": make_meta(page, limit, total)}


@router.get("/{report_id}")
def get_report(report_id: str, db: Session = Depends(get_db), _: User = Depends(get_current_user)):
    row = db.query(Report).filter(Report.id == report_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="Report not found")
    return {"success": True, "data": serialize_report(row)}


@router.post("/generate")
def generate_report(payload: dict, db: Session = Depends(get_db), _: User = Depends(get_current_user)):
    row = Report(
        name=payload.get("name", "Generated Report"),
        report_type=payload.get("type", "CAMPAIGN"),
        config_json=json.dumps(payload),
    )
    db.add(row)
    db.commit()
    db.refresh(row)
    return {"success": True, "data": serialize_report(row)}


@router.delete("/{report_id}")
def delete_report(report_id: str, db: Session = Depends(get_db), _: User = Depends(get_current_user)):
    row = db.query(Report).filter(Report.id == report_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="Report not found")
    db.delete(row)
    db.commit()
    return {"success": True}
