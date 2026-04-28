"""
SQLAlchemy ORM models.

Three models:
- Config         : stores Instagram API credentials (one row, singleton)
- Campaign       : a tracked post with keywords and auto-reply messages
- ProcessedComment: deduplication table — one row per handled comment
"""

from datetime import datetime, timezone
from sqlalchemy import Boolean, Column, DateTime, Integer, String, Text, func
from database import Base


class Config(Base):
    """
    Singleton configuration row for Instagram API credentials.
    Credentials are stored in the DB for convenience but the
    FACEBOOK_APP_SECRET and WEBHOOK_VERIFY_TOKEN are read from env only.
    """

    __tablename__ = "config"

    id: int = Column(Integer, primary_key=True, index=True, default=1)
    instagram_access_token: str = Column(
        Text,
        nullable=True,
        comment="Long-lived Instagram User Access Token",
    )
    instagram_business_account_id: str = Column(
        String(64),
        nullable=True,
        comment="Instagram Business or Creator Account ID",
    )
    page_id: str = Column(
        String(64),
        nullable=True,
        comment="Facebook Page ID linked to the Instagram account",
    )
    updated_at: datetime = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
    )


class Campaign(Base):
    """
    A campaign monitors a specific Instagram post for keyword comments
    and triggers automated public replies and DMs.
    """

    __tablename__ = "campaigns"

    id: int = Column(Integer, primary_key=True, index=True, autoincrement=True)
    post_id: str = Column(
        String(64),
        nullable=False,
        index=True,
        comment="Instagram media (post/reel/video) ID",
    )
    keywords: str = Column(
        Text,
        nullable=False,
        comment="Comma-separated keywords to watch for (case-insensitive)",
    )
    comment_reply_text: str = Column(
        Text,
        nullable=False,
        comment="Text to post as a public reply to the matching comment",
    )
    dm_message_text: str = Column(
        Text,
        nullable=False,
        comment="Text to send as a private DM to the commenter",
    )
    active: bool = Column(Boolean, default=True, nullable=False)

    # Cached post metadata fetched from Graph API for dashboard display
    post_thumbnail_url: str = Column(Text, nullable=True)
    post_caption: str = Column(Text, nullable=True)
    post_permalink: str = Column(Text, nullable=True)

    created_at: datetime = Column(
        DateTime(timezone=True), server_default=func.now()
    )
    updated_at: datetime = Column(
        DateTime(timezone=True), server_default=func.now(), onupdate=func.now()
    )

    @property
    def keyword_list(self) -> list[str]:
        """Return keywords as a list of stripped, lowercase strings."""
        return [k.strip().lower() for k in self.keywords.split(",") if k.strip()]

    def matches_keyword(self, comment_text: str) -> bool:
        """Return True if any keyword is a case-insensitive substring of the comment."""
        lower_comment = comment_text.lower()
        return any(kw in lower_comment for kw in self.keyword_list)


class ProcessedComment(Base):
    """
    Deduplication table. A row is written before any external API calls
    so we never process the same comment twice even on retry.
    """

    __tablename__ = "processed_comments"

    id: int = Column(Integer, primary_key=True, index=True, autoincrement=True)
    comment_id: str = Column(
        String(64),
        unique=True,
        nullable=False,
        index=True,
        comment="Instagram comment ID",
    )
    campaign_id: int = Column(Integer, nullable=True)
    processed_at: datetime = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False,
    )
    reply_sent: bool = Column(Boolean, default=False)
    dm_sent: bool = Column(Boolean, default=False)
    error_message: str = Column(Text, nullable=True)
