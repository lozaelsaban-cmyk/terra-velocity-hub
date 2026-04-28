"""
Instagram Comment-to-DM Automation Tool
Main application entry point.
"""

import os
import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from dotenv import load_dotenv

from database import engine, Base
from routes.webhook import router as webhook_router
from routes.dashboard import router as dashboard_router
from routes.api import router as api_router

# ---------------------------------------------------------------------------
# Logging
# ---------------------------------------------------------------------------
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
)
logger = logging.getLogger(__name__)

# Load environment variables from .env file
load_dotenv()


# ---------------------------------------------------------------------------
# Lifespan: create DB tables on startup
# ---------------------------------------------------------------------------
@asynccontextmanager
async def lifespan(app: FastAPI):
    """Create all tables on startup if they don't already exist."""
    logger.info("Starting up — initialising database tables…")
    Base.metadata.create_all(bind=engine)
    logger.info("Database ready.")
    yield
    logger.info("Shutting down.")


# ---------------------------------------------------------------------------
# App factory
# ---------------------------------------------------------------------------
app = FastAPI(
    title="Instagram Comment-to-DM Automation Tool",
    description="Automate Instagram comment replies and DMs using the official Graph API.",
    version="1.0.0",
    lifespan=lifespan,
)

# Static files and templates
app.mount("/static", StaticFiles(directory="static"), name="static")
templates = Jinja2Templates(directory="templates")

# Register routers
app.include_router(webhook_router, prefix="/webhook", tags=["Webhook"])
app.include_router(dashboard_router, prefix="/dashboard", tags=["Dashboard"])
app.include_router(api_router, prefix="/api", tags=["API"])


@app.get("/health", tags=["Health"])
async def health() -> dict:
    """Health check endpoint for deployment platforms."""
    return {"status": "ok"}


@app.get("/", include_in_schema=False)
async def root():
    """Redirect root to dashboard."""
    from fastapi.responses import RedirectResponse
    return RedirectResponse(url="/dashboard")
