"""Where the tests find a browser (#77). One place, used by every runner in tests/.

Order: RB_CHROME (a path you set; the MCP App tests in mcp/ use it too), then Playwright's Chromium (`python -m playwright install chromium`, see requirements-dev.txt),
then Google Chrome on the PATH or in its usual Windows folders. Runners load this file by path (they run with python -I).
"""
import glob
import os
import shutil
import sys
from pathlib import Path


def _playwright_dirs():
    if os.environ.get("PLAYWRIGHT_BROWSERS_PATH") not in (None, "", "0"):
        yield Path(os.environ["PLAYWRIGHT_BROWSERS_PATH"])
    if os.environ.get("LOCALAPPDATA"):
        yield Path(os.environ["LOCALAPPDATA"]) / "ms-playwright"
    yield Path.home() / ".cache" / "ms-playwright"
    yield Path.home() / "Library" / "Caches" / "ms-playwright"


def _playwright_chromium():
    for d in _playwright_dirs():
        hits = sorted(glob.glob(str(d / "chromium-*" / "chrome-*" / "chrome.exe")) + glob.glob(str(d / "chromium-*" / "chrome-*" / "chrome"))
                      + glob.glob(str(d / "chromium-*" / "chrome-mac*" / "Chromium.app" / "Contents" / "MacOS" / "Chromium")))
        if hits:
            return hits[-1]  # the newest revision
    return None


def _system_chrome():
    for name in ("google-chrome", "google-chrome-stable", "chrome", "chrome.exe", "chromium", "chromium-browser"):
        if shutil.which(name):
            return shutil.which(name)
    for base in (os.environ.get("PROGRAMFILES"), os.environ.get("PROGRAMFILES(X86)"), os.environ.get("LOCALAPPDATA")):
        if base and (Path(base) / "Google" / "Chrome" / "Application" / "chrome.exe").exists():
            return str(Path(base) / "Google" / "Chrome" / "Application" / "chrome.exe")
    mac = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    return mac if Path(mac).exists() else None


def find_chrome():
    """The browser to run headless tests in; exits with how to get one when there is none."""
    own = os.environ.get("RB_CHROME")
    if own:
        if Path(own).exists():
            return own
        sys.exit(f"RB_CHROME is set but {own} does not exist")
    found = _playwright_chromium() or _system_chrome()
    if not found:
        sys.exit("No browser found for the tests: run `python -m pip install -r requirements-dev.txt` and `python -m playwright install chromium`, "
                 "or install Google Chrome, or set RB_CHROME to a Chrome or Chromium executable")
    return found


if __name__ == "__main__":
    print(find_chrome())
