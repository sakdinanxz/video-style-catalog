#!/usr/bin/env python3
"""
Strict validator for spec.json per remotion-cartoon-replica v2.4 rules.
Supports both Mode A (clone source .mp4) and Mode B (new story from plot/script).
Must pass with exit code 0 before ANY Remotion render is permitted.
"""
import json
import sys
from pathlib import Path

ALLOWED_FRAMING = {"Wide", "MediumLeft", "MediumRight", "CloseUp"}
ALLOWED_WIPE_TYPES = {"crateStack", "sandbagStack", "treeTrunk", "darkPillar"}
FPS = 60


def fail(errors: list[str]) -> None:
    print("❌ SPEC VALIDATION FAILED:")
    for e in errors:
        print(f"  - {e}")
    sys.exit(1)


def main() -> None:
    spec_path = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else Path.cwd() / "spec.json"
    if not spec_path.exists():
        fail([f"Missing spec.json at {spec_path}"])

    root = spec_path.parent
    spec = json.loads(spec_path.read_text(encoding="utf-8"))
    errors: list[str] = []

    if spec.get("mode") not in ("A", "B"):
        errors.append(f"mode must be 'A' or 'B', got {spec.get('mode')}")
    if spec.get("width") != 1080 or spec.get("height") != 1920:
        errors.append(f"Resolution must be 1080x1920, got {spec.get('width')}x{spec.get('height')}")
    if spec.get("fps") != 60:
        errors.append(f"FPS must be 60, got {spec.get('fps')}")
    if spec.get("characterFps") != 12:
        errors.append(f"characterFps must be 12, got {spec.get('characterFps')}")

    # Production Bible check
    bible_dir = root / "production_bible"
    if not bible_dir.is_dir():
        errors.append("Missing production_bible/ directory")
    else:
        for req_file in spec.get("productionBibleFiles", []):
            if not (root / req_file).exists():
                errors.append(f"Missing production bible file: {req_file}")

    for key in ("audioFile", "fontFile"):
        val = spec.get(key)
        if not val or not (root / val).exists():
            errors.append(f"Missing {key} on disk: {val}")

    shots = spec.get("shots", [])
    if not shots:
        errors.append("shots array cannot be empty")

    expected_start = 0.0
    prev_had_wipe_out = False

    for idx, shot in enumerate(shots):
        sid = shot.get("id", f"shot_{idx+1}")
        start = float(shot.get("startSec", -1))
        dur = float(shot.get("durationSec", 0))
        end = start + dur

        if abs(start - expected_start) > 1e-3:
            errors.append(f"[{sid}] startSec={start} != cumulative duration {expected_start:.4f}")
        if dur <= 0:
            errors.append(f"[{sid}] durationSec must be > 0")
        expected_start = end

        framing = shot.get("framing")
        if framing not in ALLOWED_FRAMING:
            errors.append(f"[{sid}] invalid framing '{framing}'")
        if framing == "CloseUp" and not shot.get("emotionalBeat"):
            errors.append(f"[{sid}] CloseUp shot must declare non-empty emotionalBeat")
        if framing in ("MediumLeft", "MediumRight") and not shot.get("peekCharacter"):
            errors.append(f"[{sid}] {framing} shot must declare peekCharacter at opposite edge")

        keys = shot.get("cameraKeyframes", [])
        if not (2 <= len(keys) <= 3):
            errors.append(f"[{sid}] cameraKeyframes count must be 2 or 3, got {len(keys)}")
        prev_f = -1
        for k_i, k in enumerate(keys):
            kf = k.get("frame")
            if not isinstance(kf, int) or kf < 0:
                errors.append(f"[{sid}] keyframe[{k_i}] frame must be non-negative int")
            elif kf <= prev_f:
                errors.append(f"[{sid}] keyframe frames must be strictly ascending: {prev_f} -> {kf}")
            prev_f = kf
            if k.get("easing") not in ("ease-in-out", "inOutSin", "inOutCubic", "inOutQuad"):
                errors.append(f"[{sid}] keyframe[{k_i}] must use ease-in-out easing")

        # Background & DOF blur rule (v2.4):
        # Wide opening/establishing shots may use sharp bgBlurPx=0 (or 4..8);
        # Medium/CloseUp shots use pre-blurred bg_blur/ at 4..8 px.
        bg_path = shot.get("bgFile")
        bg_blur_path = shot.get("bgBlurFile")
        blur_px = float(shot.get("bgBlurPx", 0))
        if not bg_path or not (root / bg_path).exists():
            errors.append(f"[{sid}] bgFile does not exist on disk: {bg_path}")
        if not bg_blur_path or not (root / bg_blur_path).exists():
            errors.append(f"[{sid}] bgBlurFile does not exist on disk: {bg_blur_path}")
        if bg_blur_path and "bg_blur/" not in bg_blur_path:
            errors.append(f"[{sid}] bgBlurFile must reside in bg_blur/: {bg_blur_path}")
        if framing == "Wide":
            if not (blur_px == 0 or 4 <= blur_px <= 8):
                errors.append(f"[{sid}] Wide bgBlurPx must be 0 (sharp establishing) or 4..8, got {blur_px}")
        else:
            if not (4 <= blur_px <= 8):
                errors.append(f"[{sid}] {framing} bgBlurPx must be 4..8, got {blur_px}")

        # Optional floating dust check (when enabled in shot)
        dust = shot.get("dust")
        if dust:
            d_count = dust.get("count", 0)
            d_min = dust.get("minOpacity", 0)
            d_max = dust.get("maxOpacity", 0)
            if not (8 <= d_count <= 20):
                errors.append(f"[{sid}] dust.count must be 8..20, got {d_count}")
            if not (0.3 <= d_min <= d_max <= 0.6):
                errors.append(f"[{sid}] dust opacity [{d_min}, {d_max}] must be within [0.3, 0.6]")

        # Wipe rules: exact 22 frames, never consecutive, never on last shot
        wipe_out = shot.get("wipeOut")
        is_last = idx == len(shots) - 1
        if wipe_out:
            if is_last:
                errors.append(f"[{sid}] final shot MUST NOT have wipeOut")
            if prev_had_wipe_out:
                errors.append(f"[{sid}] cannot have two wipes in consecutive shots")
            if wipe_out.get("durationFrames") != 22:
                errors.append(f"[{sid}] wipeOut.durationFrames must be 22, got {wipe_out.get('durationFrames')}")
            if wipe_out.get("objectType") not in ALLOWED_WIPE_TYPES:
                errors.append(f"[{sid}] invalid wipeOut.objectType: {wipe_out.get('objectType')}")
            prev_had_wipe_out = True
        else:
            prev_had_wipe_out = False

        # Subtitles inside shot
        for s_i, sub in enumerate(shot.get("subtitles", [])):
            st = float(sub.get("startSec", -1))
            en = float(sub.get("endSec", -1))
            txt = str(sub.get("text", "")).strip()
            if en <= st:
                errors.append(f"[{sid}] subtitle[{s_i}] endSec ({en}) must be > startSec ({st})")
            if st < start - 1e-2 or en > end + 1e-2:
                errors.append(f"[{sid}] subtitle[{s_i}] [{st:.2f}, {en:.2f}] outside shot [{start:.2f}, {end:.2f}]")
            if not txt:
                errors.append(f"[{sid}] subtitle[{s_i}] text is empty")

    total_spec = float(spec.get("totalDurationSec", 0))
    if abs(total_spec - expected_start) > 1e-2:
        errors.append(f"totalDurationSec ({total_spec}) != sum of shots ({expected_start:.4f})")

    if errors:
        fail(errors)

    print(f"✅ SPEC VALIDATION PASSED! (Mode {spec.get('mode')}, {len(shots)} shots, {total_spec:.2f}s, {int(round(total_spec * FPS))} frames @ 60fps)")


if __name__ == "__main__":
    main()
