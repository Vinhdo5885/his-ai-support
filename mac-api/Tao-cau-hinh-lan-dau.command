#!/bin/zsh
cd "$(dirname "$0")" || exit 1
if [ -x /opt/homebrew/bin/node ]; then NODE=/opt/homebrew/bin/node
elif command -v node >/dev/null 2>&1; then NODE="$(command -v node)"
else echo "Chưa thấy Node.js trên Mac."; read -k 1 "?Bấm phím bất kỳ để đóng..."; exit 1; fi
if [ -f config.txt ]; then
  echo "config.txt đã có, chương trình không ghi đè."
else
  "$NODE" server.js --setup || { read -k 1 "?Bấm phím bất kỳ để đóng..."; exit 1; }
fi
open -a TextEdit config.txt
echo "Đã mở config.txt. Tự điền khóa Gemini/Groq rồi bấm Command+S để lưu."
