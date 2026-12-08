#!/usr/bin/env bash
# Cloud sessions clone this repo beside the Research repo (for example /home/user/tia-report-builder and
# /home/user/Research). Heath's private packs live in <Research>/builder-packs/;
# packpaths.py finds the Research folder when the builder sits at <Research>/tools/report-builder (or from RB_RESEARCH).
# This adds that folder as a git worktree of this clone (detached at the clone's HEAD) and says where to work.
# Safe to run twice; silent when the Research repo is not beside the clone (Heath's PC, any other layout).
# A symlink does not work: build.py resolves its own path and follows it back out of Research.
set -u
clone="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd -P)" || exit 0
research="$(dirname "$clone")/Research"
[ -d "$research" ] || exit 0
[ "$clone" = "$research/tools/report-builder" ] && exit 0   # already in place
target="$research/tools/report-builder"
head="$(git -C "$clone" rev-parse HEAD 2>/dev/null)" || exit 0
if [ -e "$target/.git" ]; then
  # present: bring it to the clone's HEAD only if it is a worktree of this clone with no local changes
  if [ "$(git -C "$target" rev-parse --git-common-dir 2>/dev/null | xargs -I{} realpath {} 2>/dev/null)" = "$(realpath "$clone/.git")" ] \
     && [ -z "$(git -C "$target" status --porcelain 2>/dev/null)" ] && [ "$(git -C "$target" rev-parse HEAD)" != "$head" ]; then
    git -C "$target" checkout --detach -q "$head" 2>/dev/null
  fi
elif [ ! -e "$target" ]; then
  mkdir -p "$research/tools" && git -C "$clone" worktree prune && git -C "$clone" worktree add --detach -q "$target" "$head" >/dev/null 2>&1 || exit 0
else
  exit 0   # something else is there: leave it alone
fi
[ -e "$target/.git" ] && echo "Report builder: build and test from $target (it finds the private packs in ../../builder-packs; or set RB_RESEARCH=$research anywhere). Edit and commit there; it is a worktree of $clone, detached at $(git -C "$target" rev-parse --short HEAD), so create or switch to your branch inside it."
exit 0
