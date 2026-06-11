from pathlib import Path
import subprocess
import shutil


ROOT = Path(__file__).resolve().parent
RENDERER = Path("/Users/flow/.codex/plugins/cache/openai-primary-runtime/documents/26.601.10930/skills/documents/render_docx.py")
PYTHON = Path("/Users/flow/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python3")
OUT = ROOT / "render-check-latest"


def main():
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir(parents=True, exist_ok=True)
    docx_files = sorted((ROOT / "update-project-files").glob("*.docx")) + sorted((ROOT / "add-project-files").glob("*.docx"))
    for docx in docx_files:
        output_dir = OUT / docx.stem
        output_dir.mkdir(parents=True, exist_ok=True)
        subprocess.run(
            [str(PYTHON), str(RENDERER), str(docx), "--output_dir", str(output_dir)],
            check=True,
        )


if __name__ == "__main__":
    main()
