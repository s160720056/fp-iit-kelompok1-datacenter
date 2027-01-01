#!/usr/bin/env bash
set -euo pipefail

MOODLE_DIR="/var/www/html"
MOODLEDATA_DIR="/var/www/moodledata"
SEED_MARKER="${MOODLEDATA_DIR}/.dummy_seeded"

mkdir -p "${MOODLEDATA_DIR}"
chown -R www-data:www-data "${MOODLEDATA_DIR}"

# 1. Install Composer dependencies if vendor/ is missing
if [ ! -f "${MOODLE_DIR}/vendor/autoload.php" ]; then
    echo "[moodle-entrypoint] Installing Composer dependencies..."
    git config --global --add safe.directory "${MOODLE_DIR}" || true
    composer install --working-dir="${MOODLE_DIR}" --no-dev --optimize-autoloader --no-interaction
fi

# 2. Create config.php from template if not present
if [ ! -f "${MOODLE_DIR}/config.php" ]; then
    echo "[moodle-entrypoint] Creating config.php..."
    cp /opt/moodle-config.template.php "${MOODLE_DIR}/config.php"
    chown www-data:www-data "${MOODLE_DIR}/config.php"
fi

# 3. Wait for MariaDB to accept connections
echo "[moodle-entrypoint] Waiting for MariaDB (${MOODLE_DB_HOST:-db})..."
until mariadb-admin ping --skip-ssl -h"${MOODLE_DB_HOST:-db}" -u"${MOODLE_DB_USER:-moodleuser}" -p"${MOODLE_DB_PASS:-moodlepass}" --silent; do
    sleep 2
done

# 4. Install Moodle database tables if mdl_config does not exist yet
TABLE_COUNT=$(mariadb --skip-ssl -h"${MOODLE_DB_HOST:-db}" -u"${MOODLE_DB_USER:-moodleuser}" -p"${MOODLE_DB_PASS:-moodlepass}" -N -s -e "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema='${MOODLE_DB_NAME:-moodle}' AND table_name='mdl_config';")

if [ "${TABLE_COUNT}" = "0" ]; then
    echo "[moodle-entrypoint] Installing Moodle database schema via CLI..."
    php "${MOODLE_DIR}/admin/cli/install_database.php" \
        --lang=en \
        --adminuser="${MOODLE_ADMIN_USER:-admin}" \
        --adminpass="${MOODLE_ADMIN_PASS:-Admin123!}" \
        --adminemail="${MOODLE_ADMIN_EMAIL:-admin@lms.local}" \
        --fullname="${MOODLE_SITE_FULLNAME:-LMS Tugas Pak Al}" \
        --shortname="${MOODLE_SITE_SHORTNAME:-LMS-Dummy}" \
        --agree-license
    echo "[moodle-entrypoint] Moodle database schema installed."
fi

# 5. Seed dummy dataset & enable Moodle Web Services REST once
if [ ! -f "${SEED_MARKER}" ] && [ -f "/opt/moodle-scripts/seed_dummy_data.php" ]; then
    echo "[moodle-entrypoint] Seeding dummy LMS dataset..."
    php /opt/moodle-scripts/seed_dummy_data.php
    if [ -f "/opt/moodle-scripts/enable_webservices.php" ]; then
        echo "[moodle-entrypoint] Enabling Moodle Web Services REST..."
        php /opt/moodle-scripts/enable_webservices.php
    fi
    touch "${SEED_MARKER}"
    echo "[moodle-entrypoint] Dummy dataset and Web Services ready."
fi

exec "$@"
