set -e
python3 gen11.py x >/dev/null; python3 gen12.py; python3 gen14.py >/dev/null; python3 patch15.py
python3 metin.py
python3 patch17.py
python3 patch18.py
python3 patch19.py
