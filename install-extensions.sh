#!/usr/bin/env bash
# Installs every VS Code extension listed in vscode-extensions.md.
# Usage: ./install-extensions.sh
# Requires the `code` CLI on PATH (VS Code: Cmd/Ctrl+Shift+P →
# "Shell Command: Install 'code' command in PATH" — on Windows and
# in WSL it is on PATH by default).
set -u

if ! command -v code >/dev/null 2>&1; then
  echo "error: 'code' CLI not found on PATH." >&2
  echo "In VS Code run: Ctrl+Shift+P -> Shell Command: Install 'code' command in PATH" >&2
  exit 1
fi

extensions=(
  # AI Coding Assistants
  anthropic.claude-code
  saoudrizwan.claude-dev
  continue.continue
  andrepimenta.claude-code-chat
  # Python Development
  ms-python.python
  ms-python.vscode-pylance
  ms-python.debugpy
  ms-python.vscode-python-envs
  # JavaScript / React
  dbaeumer.vscode-eslint
  rvest.vs-code-prettier-eslint
  xabikos.javascriptsnippets
  equimper.react-native-react-redux
  # Git & Version Control
  eamodio.gitlens
  # Markdown & Documentation
  shd101wyy.markdown-preview-enhanced
  bpruitt-goddard.mermaid-markdown-syntax-highlighting
  mermaidchart.vscode-mermaid-chart
  # Remote Development
  ms-vscode-remote.remote-wsl
  # Preview & Viewing
  ms-vscode.live-server
  jevakallio.vscode-live-frame
  tomoki1207.pdf
  repreng.csv
  # Themes & Icons
  akamud.vscode-theme-onedark
  pkief.material-icon-theme
  vscode-icons-team.vscode-icons
  # Utilities
  mrmlnc.vscode-duplicate
  uctakeoff.vscode-counter
)

failed=()
for ext in "${extensions[@]}"; do
  echo "==> Installing $ext"
  if ! code --install-extension "$ext" --force; then
    failed+=("$ext")
  fi
done

echo
echo "Done: $(( ${#extensions[@]} - ${#failed[@]} ))/${#extensions[@]} extensions installed."
if (( ${#failed[@]} > 0 )); then
  echo "Failed:" >&2
  printf '  %s\n' "${failed[@]}" >&2
  exit 1
fi
