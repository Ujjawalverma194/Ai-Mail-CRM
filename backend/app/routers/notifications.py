from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.dependencies import get_current_user, get_db
from app.models.entities import Notification, User
from app.routers.utils import make_meta


router = APIRouter(prefix="/notifications", tags=["Notifications"])


def serialize_notification(row: Notification) -> dict:
    return {
        "id": row.id,
        "title": row.title,
        "message": row.message,
        "isRead": row.is_read,
        "level": row.level,
        "createdAt": row.created_at.isoformat() if row.created_at else None,
    }


@router.get("")
def get_notifications(
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db),
    _: User = Depends(get_current_user),
):
    offset = (page - 1) * limit
    total = db.query(Notification).count()
    rows = db.query(Notification).order_by(Notification.created_at.desc()).offset(offset).limit(limit).all()
    return {"success": True, "data": [serialize_notification(r) for r in rows], "meta": make_meta(page, limit, total)}


@router.patch("/{notification_id}/read")
def mark_as_read(notification_id: str, db: Session = Depends(get_db), _: User = Depends(get_current_user)):
    row = db.query(Notification).filter(Notification.id == notification_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="Notification not found")
    row.is_read = True
    db.commit()
    return {"success": True}


@router.post("/mark-all-read")
def mark_all_as_read(db: Session = Depends(get_db), _: User = Depends(get_current_user)):
    db.query(Notification).filter(Notification.is_read.is_(False)).update({"is_read": True})
    db.commit()
    return {"success": True}
