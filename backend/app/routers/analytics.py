from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.dependencies import get_current_user, get_db
from app.models.entities import Campaign, Contact, User


router = APIRouter(prefix="/analytics", tags=["Analytics"])


@router.get("/kpis")
def get_kpis(db: Session = Depends(get_db), _: User = Depends(get_current_user)):
    total_subscribers = db.query(Contact).count()
    active_campaigns = db.query(Campaign).filter(Campaign.status.in_(["DRAFT", "SCHEDULED", "SENDING"])).count()
    sent_campaigns = db.query(Campaign).filter(Campaign.sent_count > 0).all()

    if sent_campaigns:
        open_rates = [(c.open_count / c.sent_count) * 100 for c in sent_campaigns if c.sent_count > 0]
        click_rates = [(c.click_count / c.sent_count) * 100 for c in sent_campaigns if c.sent_count > 0]
        avg_open = round(sum(open_rates) / len(open_rates), 2) if open_rates else 0
        avg_click = round(sum(click_rates) / len(click_rates), 2) if click_rates else 0
    else:
        avg_open = 0
        avg_click = 0

    return {
        "success": True,
        "data": {
            "totalSubscribers": total_subscribers,
            "activeCampaigns": active_campaigns,
            "avgOpenRate": avg_open,
            "avgClickRate": avg_click,
        },
    }


@router.get("/campaigns/{campaign_id}")
def get_campaign_performance(campaign_id: str, db: Session = Depends(get_db), _: User = Depends(get_current_user)):
    row = db.query(Campaign).filter(Campaign.id == campaign_id).first()
    if not row:
        raise HTTPException(status_code=404, detail="Campaign not found")

    delivered = max(row.sent_count - int(row.sent_count * 0.01), 0)
    bounces = max(row.sent_count - delivered, 0)

    return {
        "success": True,
        "data": {
            "sent": row.sent_count,
            "delivered": delivered,
            "opens": row.open_count,
            "clicks": row.click_count,
            "bounces": bounces,
        },
    }
