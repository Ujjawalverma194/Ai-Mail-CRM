from datetime import datetime
import secrets

from sqlalchemy import String, Integer, Text, DateTime, Boolean, func
from sqlalchemy.orm import Mapped, mapped_column

from app.db.session import Base


class TimestampMixin:
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())


def make_prefixed_id(prefix: str) -> str:
    return f"{prefix}_{secrets.token_hex(8)}"


class User(Base, TimestampMixin):
    __tablename__ = "users"

    id: Mapped[str] = mapped_column(String(40), primary_key=True, default=lambda: make_prefixed_id("usr"))
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True)
    first_name: Mapped[str] = mapped_column(String(100))
    last_name: Mapped[str] = mapped_column(String(100))
    role: Mapped[str] = mapped_column(String(50), default="ADMIN")
    organization_id: Mapped[str] = mapped_column(String(40), default=lambda: make_prefixed_id("org"))
    password_hash: Mapped[str] = mapped_column(String(255))
    is_verified: Mapped[bool] = mapped_column(Boolean, default=False)
    otp_code: Mapped[str | None] = mapped_column(String(10), nullable=True)


class Contact(Base, TimestampMixin):
    __tablename__ = "contacts"

    id: Mapped[str] = mapped_column(String(40), primary_key=True, default=lambda: make_prefixed_id("c"))
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True)
    first_name: Mapped[str] = mapped_column(String(120), default="")
    last_name: Mapped[str] = mapped_column(String(120), default="")
    status: Mapped[str] = mapped_column(String(50), default="SUBSCRIBED")
    tags: Mapped[str] = mapped_column(Text, default="")


class Campaign(Base, TimestampMixin):
    __tablename__ = "campaigns"

    id: Mapped[str] = mapped_column(String(40), primary_key=True, default=lambda: make_prefixed_id("camp"))
    name: Mapped[str] = mapped_column(String(255), index=True)
    status: Mapped[str] = mapped_column(String(50), default="DRAFT")
    sent_count: Mapped[int] = mapped_column(Integer, default=0)
    open_count: Mapped[int] = mapped_column(Integer, default=0)
    click_count: Mapped[int] = mapped_column(Integer, default=0)
    subject: Mapped[str] = mapped_column(String(255), default="")
    content: Mapped[str] = mapped_column(Text, default="")
    smtp_provider_id: Mapped[str | None] = mapped_column(String(40), nullable=True)


class Template(Base, TimestampMixin):
    __tablename__ = "templates"

    id: Mapped[str] = mapped_column(String(40), primary_key=True, default=lambda: make_prefixed_id("tpl"))
    name: Mapped[str] = mapped_column(String(255), index=True)
    subject: Mapped[str] = mapped_column(String(255), default="")
    body: Mapped[str] = mapped_column(Text, default="")
    tags: Mapped[str] = mapped_column(Text, default="")


class SMTPProvider(Base, TimestampMixin):
    __tablename__ = "smtp_providers"

    id: Mapped[str] = mapped_column(String(40), primary_key=True, default=lambda: make_prefixed_id("smtp"))
    name: Mapped[str] = mapped_column(String(120), index=True)
    host: Mapped[str] = mapped_column(String(255))
    port: Mapped[int] = mapped_column(Integer)
    username: Mapped[str] = mapped_column(String(255))
    password: Mapped[str] = mapped_column(String(255), default="")
    secure: Mapped[bool] = mapped_column(Boolean, default=True)
    provider_type: Mapped[str] = mapped_column(String(40), default="PERSONAL")
    from_name: Mapped[str] = mapped_column(String(120), default="")
    from_email: Mapped[str] = mapped_column(String(255), default="")
    is_default: Mapped[bool] = mapped_column(Boolean, default=False)


class Automation(Base, TimestampMixin):
    __tablename__ = "automations"

    id: Mapped[str] = mapped_column(String(40), primary_key=True, default=lambda: make_prefixed_id("auto"))
    name: Mapped[str] = mapped_column(String(255), index=True)
    status: Mapped[str] = mapped_column(String(50), default="ACTIVE")
    trigger_type: Mapped[str] = mapped_column(String(80), default="MANUAL")
    config_json: Mapped[str] = mapped_column(Text, default="{}")


class Report(Base, TimestampMixin):
    __tablename__ = "reports"

    id: Mapped[str] = mapped_column(String(40), primary_key=True, default=lambda: make_prefixed_id("rep"))
    name: Mapped[str] = mapped_column(String(255))
    report_type: Mapped[str] = mapped_column(String(100), default="CAMPAIGN")
    config_json: Mapped[str] = mapped_column(Text, default="{}")


class Notification(Base, TimestampMixin):
    __tablename__ = "notifications"

    id: Mapped[str] = mapped_column(String(40), primary_key=True, default=lambda: make_prefixed_id("noti"))
    title: Mapped[str] = mapped_column(String(255))
    message: Mapped[str] = mapped_column(Text)
    is_read: Mapped[bool] = mapped_column(Boolean, default=False)
    level: Mapped[str] = mapped_column(String(50), default="INFO")


class AppSetting(Base, TimestampMixin):
    __tablename__ = "app_settings"

    id: Mapped[str] = mapped_column(String(40), primary_key=True, default=lambda: make_prefixed_id("set"))
    section: Mapped[str] = mapped_column(String(120), unique=True, index=True)
    payload_json: Mapped[str] = mapped_column(Text, default="{}")
