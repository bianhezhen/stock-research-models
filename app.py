"""Local preview of the stock research site with uvicorn app:app."""

from pathlib import Path

from starlette.applications import Starlette
from starlette.responses import HTMLResponse
from starlette.routing import Mount, Route
from starlette.staticfiles import StaticFiles

ROOT = Path(__file__).resolve().parent
PUBLIC_DIRS = ("assets", "coal", "data", "gold", "mining", "models", "oil", "shipping", "value")


async def local_logout(request):
    # The dashboard's lock button normally goes to Vercel middleware.
    return HTMLResponse(
        '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>本机预览</title>'
        '<p>本机预览未启用密码保护，无法锁定。请在终端按 Ctrl+C 停止服务。</p>'
        '<a href="/">返回总控台</a></html>'
    )


# Only expose the site's entry points at the repository root.
root_files = StaticFiles(directory=ROOT, html=True)
routes = [Route(path, root_files) for path in ("/", "/index.html", "/manifest.json", "/icon.svg")]
routes.append(Route("/__auth/logout", local_logout))
routes.extend(
    Mount(f"/{name}", app=StaticFiles(directory=ROOT / name, html=True))
    for name in PUBLIC_DIRS
)

app = Starlette(routes=routes)
