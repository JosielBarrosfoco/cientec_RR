#!/bin/sh
# Instala no projeto as skills de design usadas pelo Claude Code (em .claude/skills).
# Não vão para o Git: a Taste Skill sozinha tem mais de 100 MB.
set -e
npx -y skills add emilkowalski/skills --skill emil-design-eng review-animations -a claude-code -y --copy
npx -y skills add pbakaus/impeccable --skill impeccable -a claude-code -y --copy
npx -y skills add iart-ai/web-animation-skills --skill svg-animation accessible-animation -a claude-code -y --copy
npx -y skills add Leonxlnx/taste-skill --skill design-taste-frontend -a claude-code -y --copy
