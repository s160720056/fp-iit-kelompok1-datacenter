#!/usr/bin/env bash
set -euo pipefail

TS=$(date +%F)
BACKUP_DIR="/mnt/backup-ext/moodle"
PROM_DIR="/var/lib/node_exporter"
SSH_OPTS="-i /root/.ssh/id_backup -o BatchMode=yes"
VM01="moodlebackup@10.10.10.11"
VM02="moodlebackup@10.10.10.12"
SUCCESS=0

mkdir -p "$BACKUP_DIR" "$PROM_DIR"

write_prom() {
  local file="$1" metric="$2" val="$3"
  local tmp
  tmp=$(mktemp "${PROM_DIR}/${file}.XXXXXX")
  printf "%s %s\n" "$metric" "$val" > "$tmp"
  chmod 644 "$tmp"
  mv "$tmp" "${PROM_DIR}/${file}"
}

cleanup() {
  ssh $SSH_OPTS "$VM01" "sudo -u www-data /usr/bin/php /var/www/moodle/admin/cli/maintenance.php --disable" || true
  if [[ "$SUCCESS" -ne 1 ]]; then
    write_prom "backup_status.prom" "backup_last_status" "0"
  fi
}
trap cleanup EXIT

ssh $SSH_OPTS "$VM01" "sudo -u www-data /usr/bin/php /var/www/moodle/admin/cli/maintenance.php --enable"

ssh $SSH_OPTS "$VM02" "mariadb-dump --single-transaction --routines --triggers moodle" \
  | gzip > "${BACKUP_DIR}/db-${TS}.sql.gz"

ssh $SSH_OPTS "$VM01" "sudo /usr/bin/tar -czf - -C /var/www moodle -C /var/www moodledata" \
  > "${BACKUP_DIR}/app-${TS}.tar.gz"

(cd "$BACKUP_DIR" && sha256sum "db-${TS}.sql.gz" "app-${TS}.tar.gz" > "backup-${TS}.sha256")
(cd "$BACKUP_DIR" && sha256sum -c "backup-${TS}.sha256")

find "$BACKUP_DIR" -type f \
  \( -name "db-*.sql.gz" -o -name "app-*.tar.gz" -o -name "backup-*.sha256" \) \
  -mtime +7 -delete

write_prom "backup_success.prom" "backup_last_success_timestamp" "$(date +%s)"
write_prom "backup_status.prom" "backup_last_status" "1"
SUCCESS=1
