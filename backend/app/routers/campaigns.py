from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.dependencies import get_current_user, get_db
from app.models.entities import Campaign, Contact, SMTPProvider, User
from app.routers.utils import make_meta
from app.services.smtp_service import send_personal_smtp_email


router = APIRouter(prefix="/campaigns", tags=["Campaigns"])


def serialize_campaign(row: Campaign) -> dict:
    return {
        "id": row.id,
        "name": row.name,
        "status": row.status,
        "sentCount": row.sent_count,
        "openCount": row.open_count,
        "clickCount": row.click_count,
        "subject": row.subject,
        "content": row.content,
        "smtpProviderId": row.smtp_provider_id,
    }


@router.get("")
def get_campaigns(
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db),
    _: User = Depends(get_current_user),
):
    offset = (page - 1) * limit
    total = db.query(Campaign).count()
    rows = db.query(Campaign).offset(offset).limit(limit).all()
    return {"success": True, "data": [serialize_campaign(r) for r in rows], "meta": make_meta(page, limit, total)}


@router.get("/{campaign_id}")
def get_campaign(campaign_id: str, db: Session = Depends(get_db), _: User = Depends(get_current_user)):
    row = db.query(Campaign).filter(Campaign.id == campaign_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="Campaign not found")
    return {"success": True, "data": serialize_campaign(row)}


@router.post("")
def create_campaign(payload: dict, db: Session = Depends(get_db), _: User = Depends(get_current_user)):
    if not payload.get("name"):
        raise HTTPException(status_code=400, detail="Campaign name is required")

    row = Campaign(
        name=payload["name"],
        status=payload.get("status", "DRAFT"),
        subject=payload.get("subject", ""),
        content=payload.get("content", ""),
        smtp_provider_id=payload.get("smtpProviderId"),
    )
    db.add(row)
    db.commit()
    db.refresh(row)
    return {"success": True, "data": serialize_campaign(row)}


@router.put("/{campaign_id}")
def update_campaign(campaign_id: str, payload: dict, db: Session = Depends(get_db), _: User = Depends(get_current_user)):
    row = db.query(Campaign).filter(Campaign.id == campaign_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="Campaign not found")

    row.name = payload.get("name", row.name)
    row.status = payload.get("status", row.status)
    row.subject = payload.get("subject", row.subject)
    row.content = payload.get("content", row.content)
    row.smtp_provider_id = payload.get("smtpProviderId", row.smtp_provider_id)
    db.commit()
    db.refresh(row)
    return {"success": True, "data": serialize_campaign(row)}


@router.delete("/{campaign_id}")
def delete_campaign(campaign_id: str, db: Session = Depends(get_db), _: User = Depends(get_current_user)):
    row = db.query(Campaign).filter(Campaign.id == campaign_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="Campaign not found")
    db.delete(row)
    db.commit()
    return {"success": True, "message": "Campaign deleted successfully"}


@router.post("/{campaign_id}/send")
def send_campaign(
    campaign_id: str,
    payload: dict | None = None,
    db: Session = Depends(get_db),
    _: User = Depends(get_current_user),
):
    payload = payload or {}

    row = db.query(Campaign).filter(Campaign.id == campaign_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="Campaign not found")

    provider_id = payload.get("smtpProviderId") or row.smtp_provider_id
    provider = None
    if provider_id:
        provider = db.query(SMTPProvider).filter(SMTPProvider.id == provider_id).first()
    if not provider:
        provider = db.query(SMTPProvider).filter(SMTPProvider.is_default.is_(True)).first()
    if not provider:
        provider = db.query(SMTPProvider).first()
    if not provider:
        raise HTTPException(status_code=400, detail="No SMTP provider configured")

    recipients = payload.get("recipients")
    if recipients and isinstance(recipients, list):
        target_recipients = [str(email).strip() for email in recipients if str(email).strip()]
    else:
        contacts = db.query(Contact).filter(Contact.status == "SUBSCRIBED").all()
        target_recipients = [contact.email for contact in contacts if contact.email]

    if not target_recipients:
        raise HTTPException(status_code=400, detail="No recipients available to send campaign")

    send_result = send_personal_smtp_email(
        provider,
        recipients=target_recipients,
        subject=row.subject or row.name,
        html_body=row.content or "<p>Campaign message</p>",
        text_body=payload.get("textBody"),
    )

    row.smtp_provider_id = provider.id
    row.status = "SENT" if not send_result["failed"] else "PARTIAL"
    row.sent_count += send_result["sent"]
    db.commit()
    return {
        "success": True,
        "message": "Campaign send completed",
        "data": {
            "providerId": provider.id,
            "requested": len(target_recipients),
            "sent": send_result["sent"],
            "failed": send_result["failed"],
        },
    }
