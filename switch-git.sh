#!/bin/bash
# =============================================
# JoyJet Git Account Switcher
# Usage: ./switch-git.sh main
#        ./switch-git.sh work
#        ./switch-git.sh personal
# =============================================

case "$1" in
  "main"|"original")
    git config user.name "JOYJET_PRODUCTIONS"
    git config user.email "hhsbsisns@gmail.com"
    echo "✅ Switched to MAIN account"
    ;;

  "work")
    git config user.name "StarlightInvestmentsLtd"
    git config user.email "investforgeglobalmanagement@gmail.com"
    echo "✅ Switched to WORK account"
    ;;

  "personal")
    git config user.name "Indiavvs767"
    git config user.email "indiavvs767@gmail.com"
    echo "✅ Switched to PERSONAL account"
    ;;

  *)
    echo "Usage:"
    echo "  ./switch-git.sh main"
    echo "  ./switch-git.sh work"
    echo "  ./switch-git.sh personal"
    echo ""
    echo "Current settings:"
    git config user.name
    git config user.email
    exit 1
    ;;
esac

echo "Current Git identity:"
git config user.name
git config user.email