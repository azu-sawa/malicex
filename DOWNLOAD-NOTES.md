# Malicex optimized source snapshot

Downloaded from `azu-sawa/malicex` default branch at tree commit `44b263112322aaf82a71afafe78393eb8d2dacb5`. This folder contains the 64 repository files, including the six binary font and icon assets. It is a source snapshot, not a Git working clone.

## Local changes

- Hardened service-worker same-origin checks and key-binding import/rendering.
- Limited decompressed save imports to 4 MB to guard against oversized compressed saves.
- Corrected the junk-import self-test and README paths.
- Replaced random-comparator shell sorting with Fisher–Yates shuffling, cached fragment IDs, and removed queue-shift work from path searches.
- Reduced the dormant ghost-pointer timer from 30 updates per second to 2 while retaining 30 Hz updates when visible.

Changes are local and have not been published yet.
