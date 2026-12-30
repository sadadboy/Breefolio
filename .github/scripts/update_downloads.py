#!/usr/bin/env python3
"""Refresh the portable download count shown on the Breefolio site.

Sums the release asset download counts of sadadboy/Breefolio and the earlier
sadadboy/BreezePDF-Reader releases, then writes:

  downloads.json  the fallback the site reads when the GitHub API is unavailable
  index.html      the number and date shown without JavaScript (.dl-total, .dl-date)

downloads.json's updated_at only moves when the numbers change, so a run with no
new downloads leaves the tree untouched and the workflow commits nothing.
"""

import json
import os
import re
import sys
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DOWNLOADS_JSON = ROOT / "downloads.json"
INDEX_HTML = ROOT / "index.html"

REPOS = ["sadadboy/Breefolio", "sadadboy/BreezePDF-Reader"]
SCOPE = ("GitHub Releases asset downloads (Breefolio and earlier portable releases). "
         "Microsoft Store installs are not included.")
KST = timezone(timedelta(hours=9))
API = os.environ.get("GITHUB_API_URL", "https://api.github.com").rstrip("/")
USER_AGENT = "breefolio-site-download-counter/1.0"

DATE_TEXT = {
    "ko": "{d} 기준",
    "en": "as of {d}",
    "ja": "{d} 時点",
    "zh-CN": "截至 {d}",
}
DL_TOTAL_RE = re.compile(r'(<span class="dl-total"[^>]*>)[^<]*(</span>)')
DL_DATE_RE = re.compile(r'(<span class="dl-date"[^>]*\bdata-lang=")([^"]+)("[^>]*>)[^<]*(</span>)')


def fetch_json(url, token):
    headers = {
        "Accept": "application/vnd.github+json",
        "User-Agent": USER_AGENT,
        "X-GitHub-Api-Version": "2022-11-28",
    }
    if token:
        headers["Authorization"] = "Bearer " + token
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.load(resp)


def fetch_releases(repo, token=None):
    releases = []
    for page in range(1, 11):
        batch = fetch_json(f"{API}/repos/{repo}/releases?per_page=100&page={page}", token)
        if not isinstance(batch, list):
            raise RuntimeError(f"unexpected answer for {repo}: {batch!r}")
        releases.extend(batch)
        if len(batch) < 100:
            break
    return releases


def collect(releases_by_repo):
    entries = []
    per_repo = {}
    for repo in REPOS:
        subtotal = 0
        for release in releases_by_repo[repo]:
            if release.get("draft"):
                continue  # the public API the site reads does not include drafts
            for asset in release.get("assets") or []:
                count = int(asset.get("download_count") or 0)
                subtotal += count
                entries.append({
                    "repo": repo,
                    "tag": release.get("tag_name", ""),
                    "asset": asset.get("name", ""),
                    "download_count": count,
                })
        per_repo[repo] = subtotal
    return entries, per_repo


def kst_day(iso):
    try:
        s = (iso or "").strip()
        if s.endswith("Z"):
            s = s[:-1] + "+00:00"
        dt = datetime.fromisoformat(s)
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        return dt.astimezone(KST).strftime("%Y-%m-%d")
    except ValueError:
        return None


def update_html(html, total, day):
    number = f"{total:,}"
    new_html, spans = DL_TOTAL_RE.subn(lambda m: m.group(1) + number + m.group(2), html)
    if spans == 0:
        print("warning: no .dl-total span found in index.html", file=sys.stderr)
    if day:
        def date_sub(m):
            tpl = DATE_TEXT.get(m.group(2))
            if not tpl:
                return m.group(0)
            return m.group(1) + m.group(2) + m.group(3) + tpl.replace("{d}", day) + m.group(4)
        new_html, dates = DL_DATE_RE.subn(date_sub, new_html)
        if dates == 0:
            print("warning: no .dl-date span found in index.html", file=sys.stderr)
    return new_html


def write_text(path, text):
    with open(path, "w", encoding="utf-8", newline="\n") as f:
        f.write(text)


def main():
    token = os.environ.get("GH_TOKEN") or os.environ.get("GITHUB_TOKEN")
    releases_by_repo = {repo: fetch_releases(repo, token) for repo in REPOS}
    entries, per_repo = collect(releases_by_repo)
    total = sum(per_repo.values())

    old_text = DOWNLOADS_JSON.read_text(encoding="utf-8")
    old = json.loads(old_text)
    same = (
        old.get("total") == total
        and old.get("breefolio") == per_repo[REPOS[0]]
        and old.get("legacy") == per_repo[REPOS[1]]
        and old.get("releases") == entries
    )
    if same:
        updated_at = old.get("updated_at") or ""
    else:
        updated_at = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

    data = {
        "total": total,
        "breefolio": per_repo[REPOS[0]],
        "legacy": per_repo[REPOS[1]],
        "updated_at": updated_at,
        "scope": SCOPE,
        "releases": entries,
    }
    new_text = json.dumps(data, indent=2, ensure_ascii=False) + "\n"

    html = INDEX_HTML.read_text(encoding="utf-8")
    new_html = update_html(html, total, kst_day(updated_at))

    changed = []
    if new_text != old_text:
        write_text(DOWNLOADS_JSON, new_text)
        changed.append("downloads.json")
    if new_html != html:
        write_text(INDEX_HTML, new_html)
        changed.append("index.html")

    print(f"portable downloads: total={total} breefolio={per_repo[REPOS[0]]} "
          f"legacy={per_repo[REPOS[1]]} updated_at={updated_at}")
    print("changed: " + (", ".join(changed) if changed else "nothing"))
    return 0


if __name__ == "__main__":
    sys.exit(main())
