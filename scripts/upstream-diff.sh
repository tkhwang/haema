#!/usr/bin/env bash
# Show what changed upstream in the AutoRAG files haema vendors, between the pinned tag
# (vendor/autorag/UPSTREAM.md) and a newer tag. Never merges: port changes by hand, then bump the pin.
#
#   scripts/upstream-diff.sh            # pinned tag -> latest upstream tag
#   scripts/upstream-diff.sh v2.18.0    # pinned tag -> given tag
#   scripts/upstream-diff.sh --stat     # summary only
set -euo pipefail

root="$(git rev-parse --show-toplevel)"
manifest="$root/vendor/autorag/UPSTREAM.md"

stat=""
target=""
for arg in "$@"; do
	case "$arg" in
		--stat) stat="--stat" ;;
		*) target="$arg" ;;
	esac
done

if ! git remote get-url upstream >/dev/null 2>&1; then
	echo "No 'upstream' remote. Add it with:" >&2
	echo "  git remote add upstream https://github.com/Marker-Inc-Korea/AutoRAG.git" >&2
	echo "  git config remote.upstream.tagOpt --no-tags" >&2
	echo "  git config --replace-all remote.upstream.fetch '+refs/tags/*:refs/upstream-tags/*'" >&2
	exit 1
fi

# Upstream tags live under refs/upstream-tags/, so they never mix with haema's own tags.
git fetch --quiet upstream

pinned="$(sed -n 's/^- Tag: `\(.*\)`$/\1/p' "$manifest")"
if [ -z "$target" ]; then
	target="$(git for-each-ref --sort=-v:refname --format='%(refname:lstrip=2)' refs/upstream-tags/ | head -n 1)"
fi
paths=()
while IFS= read -r p; do paths+=("$p"); done < <(sed -nE 's/^\| `((src|test)\/[^`]*)` \|.*$/\1/p' "$manifest")

echo "AutoRAG ${pinned} -> ${target} (${#paths[@]} tracked files)"
if [ "$pinned" = "$target" ]; then
	echo "Already at ${target}."
	exit 0
fi
# Pathspecs are relative to the current directory: run from the root so the manifest paths match.
git -C "$root" --no-pager diff $stat "refs/upstream-tags/${pinned}" "refs/upstream-tags/${target}" -- "${paths[@]}"
