# Changelog

Semua perubahan penting pada proyek ini didokumentasikan di file ini.

Format mengikuti [Keep a Changelog](https://keepachangelog.com/id/1.1.0/) dan proyek ini menganut [Semantic Versioning](https://semver.org/lang/id/) dengan skema tag `vX.Y.Z`.

## [Unreleased]

### Security

- `astro` 4 → 7 (`^7.5.3`) dan `@astrojs/react` 3 → 7 (`^7.1.11`) untuk menutup GHSA-26w7-cxv4-gfx2 (kritis, perbaikan mulai Astro 7.2.8) dan advisori Astro lain. `compressHTML: true` dipasang agar spasi antarelemen sama seperti sebelumnya. React tetap 18.

### Added

- Salinan standar validasi dan sanitasi masukan (`docs/standar-validasi-sanitasi-masukan.md`) dan butir penunjuknya di `AGENTS.md`.

## [v0.1.0] - 2026-08-22

### Added

- Baseline versioning ditetapkan untuk repo ini (selaras dengan versi yang sudah ada).
