from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.dependencies import get_current_user, get_db, require_roles
from app.models.entities import SMTPProvider, User
from app.services.smtp_service import send_personal_smtp_email, verify_smtp_connection


router = APIRouter(prefix="/smtp", tags=["SMTP"])


def serialize_provider(row: SMTPProvider) -> dict:
    return {
        "id": row.id,
        "name": row.name,
        "host": row.host,
        "port": row.port,
        "username": row.username,
        "secure": row.secure,
        "providerType": row.provider_type,
        "fromName": row.from_name,
        "fromEmail": row.from_email,
        "isDefault": row.is_default,
    }


@router.get("/providers")
def get_providers(db: Session = Depends(get_db), _: User = Depends(get_current_user)):
    rows = db.query(SMTPProvider).all()
    return {"success": True, "data": [serialize_provider(r) for r in rows]}


@router.post("/providers")
def create_provider(
    payload: dict,
    db: Session = Depends(get_db),
    _: User = Depends(require_roles("ADMIN")),
):
    required = ["name", "host", "port", "username", "password"]
    missing = [key for key in required if not payload.get(key)]
    if missing:
        raise HTTPException(status_code=400, detail=f"Missing required fields: {', '.join(missing)}")

    is_default = bool(payload.get("isDefault", False))
    if is_default:
        db.query(SMTPProvider).update({"is_default": False})

    row = SMTPProvider(
        name=payload["name"],
        host=payload["host"],
        port=int(payload["port"]),
        username=payload["username"],
        password=payload["password"],
        secure=bool(payload.get("secure", True)),
        provider_type=str(payload.get("providerType", "PERSONAL")).upper(),
        from_name=payload.get("fromName", ""),
        from_email=payload.get("fromEmail", payload["username"]),
        is_default=is_default,
    )
    db.add(row)
    db.commit()
    db.refresh(row)
    return {"success": True, "data": serialize_provider(row)}


@router.put("/providers/{provider_id}")
def update_provider(
    provider_id: str,
    payload: dict,
    db: Session = Depends(get_db),
    _: User = Depends(require_roles("ADMIN")),
):
    row = db.query(SMTPProvider).filter(SMTPProvider.id == provider_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="SMTP provider not found")

    if "isDefault" in payload and bool(payload.get("isDefault")):
        db.query(SMTPProvider).update({"is_default": False})

    row.name = payload.get("name", row.name)
    row.host = payload.get("host", row.host)
    row.port = int(payload.get("port", row.port))
    row.username = payload.get("username", row.username)
    row.password = payload.get("password", row.password)
    row.secure = bool(payload.get("secure", row.secure))
    row.provider_type = str(payload.get("providerType", row.provider_type)).upper()
    row.from_name = payload.get("fromName", row.from_name)
    row.from_email = payload.get("fromEmail", row.from_email)
    row.is_default = bool(payload.get("isDefault", row.is_default))
    db.commit()
    db.refresh(row)
    return {"success": True, "data": serialize_provider(row)}


@router.delete("/providers/{provider_id}")
def delete_provider(
    provider_id: str,
    db: Session = Depends(get_db),
    _: User = Depends(require_roles("ADMIN")),
):
    row = db.query(SMTPProvider).filter(SMTPProvider.id == provider_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="SMTP provider not found")
    db.delete(row)
    db.commit()
    return {"success": True}


@router.post("/providers/{provider_id}/set-default")
def set_default_provider(
    provider_id: str,
    db: Session = Depends(get_db),
    _: User = Depends(require_roles("ADMIN")),
):
    row = db.query(SMTPProvider).filter(SMTPProvider.id == provider_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="SMTP provider not found")

    db.query(SMTPProvider).update({"is_default": False})
    row.is_default = True
    db.commit()
    db.refresh(row)
    return {"success": True, "data": serialize_provider(row)}


@router.post("/providers/{provider_id}/test")
def test_provider(
    provider_id: str,
    payload: dict | None = None,
    db: Session = Depends(get_db),
    _: User = Depends(require_roles("ADMIN")),
):
    payload = payload or {}

    row = db.query(SMTPProvider).filter(SMTPProvider.id == provider_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="SMTP provider not found")

    try:
        verify_smtp_connection(row)
        test_email = payload.get("testEmail")
        if test_email:
            send_result = send_personal_smtp_email(
                row,
                recipients=[test_email],
                subject=payload.get("subject", "AI Mail CRM SMTP Test"),
                html_body=payload.get("html", "<h3>SMTP test successful</h3><p>Your personal SMTP is connected.</p>"),
                text_body=payload.get("text", "SMTP test successful. Your personal SMTP is connected."),
            )
            return {
                "success": True,
                "message": "Connection successful and test email attempted",
                "data": send_result,
            }

        return {"success": True, "message": "Connection successful"}
    except Exception as exc:
        raise HTTPException(status_code=400, detail=f"SMTP test failed: {exc}") from exc
