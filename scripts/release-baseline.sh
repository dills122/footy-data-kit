#!/usr/bin/env bash
set -euo pipefail

target=${1:?Expected the target release tag}
output=${2:?Expected a baseline output path}
version_pattern='^v[0-9]+\.[0-9]+\.[0-9]+$'
[[ $target =~ $version_pattern ]] || { echo "Invalid release tag: $target" >&2; exit 1; }

# Include the target explicitly so pre-release checks can run before it is tagged.
tags=$(git tag --list 'v*')
previous=$(printf '%s\n' "$tags" "$target" | grep -E "$version_pattern" | sort -Vu |
  awk -v target="$target" '$0 == target { print last; exit } { last = $0 }')
[[ -n $previous ]] || { echo "No previous release tag found for $target" >&2; exit 1; }

mkdir -p "$(dirname "$output")"
temporary=$(mktemp "${output}.XXXXXX")
trap 'rm -f "$temporary"' EXIT
if gh release download "$previous" --pattern all-seasons.json --output "$temporary" --clobber; then
  echo "Using the published $previous all-seasons.json" >&2
else
  echo "Published asset unavailable. Reading all-seasons.json from tag $previous" >&2
  git show "refs/tags/$previous:data-output/all-seasons.json" > "$temporary"
fi
jq -e '.seasons | type == "object" and length > 0' "$temporary" >/dev/null ||
  { echo "Invalid or empty season baseline for $previous" >&2; exit 1; }
mv "$temporary" "$output"
