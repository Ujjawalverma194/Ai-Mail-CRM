import smtplib
from email.message import EmailMessage
from typing import Any

from app.models.entities import SMTPProvider


def _plain_text_from_html(html: str) -> str:
    return html.replace("<br>", "\n").replace("<br/>", "\n").replace("<br />", "\n")


def verify_smtp_connection(provider: SMTPProvider) -> None:
    if provider.secure:
        with smtplib.SMTP_SSL(provider.host, provider.port, timeout=20) as server:
            server.ehlo()
            if provider.username:
                server.login(provider.username, provider.password)
    else:
        with smtplib.SMTP(provider.host, provider.port, timeout=20) as server:
            server.ehlo()
            server.starttls()
            server.ehlo()
            if provider.username:
                server.login(provider.username, provider.password)


def send_personal_smtp_email(
    provider: SMTPProvider,
    recipients: list[str],
    subject: str,
    html_body: str,
    text_body: str | None = None,
) -> dict[str, Any]:
    if not recipients:
        return {"sent": 0, "failed": []}

    sender_email = provider.from_email or provider.username
    sender_name = provider.from_name.strip()
    from_value = f"{sender_name} <{sender_email}>" if sender_name else sender_email

    plain_text = text_body or _plain_text_from_html(html_body)
    failures: list[dict[str, str]] = []
    sent_count = 0

    if provider.secure:
        server_ctx = smtplib.SMTP_SSL(provider.host, provider.port, timeout=20)
    else:
        server_ctx = smtplib.SMTP(provider.host, provider.port, timeout=20)

    with server_ctx as server:
        server.ehlo()
        if not provider.secure:
            server.starttls()
            server.ehlo()
        if provider.username:
            server.login(provider.username, provider.password)

        for recipient in recipients:
            msg = EmailMessage()
            msg["From"] = from_value
            msg["To"] = recipient
            msg["Subject"] = subject
            msg.set_content(plain_text)
            msg.add_alternative(html_body, subtype="html")

            try:
                server.send_message(msg)
                sent_count += 1
            except Exception as exc:
                failures.append({"recipient": recipient, "error": str(exc)})

    return {"sent": sent_count, "failed": failures}
