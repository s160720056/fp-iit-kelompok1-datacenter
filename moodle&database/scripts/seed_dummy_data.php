<?php
/**
 * Idempotent CLI seeder for Moodle 6.0dev dummy LMS dataset.
 *
 * Populates categories, users (teachers & students), courses, enrolments,
 * activity modules (forum, assign, quiz), and student grades using Moodle APIs.
 */

define('CLI_SCRIPT', true);

require('/var/www/html/config.php');
require_once($CFG->libdir . '/clilib.php');
require_once($CFG->dirroot . '/user/lib.php');
require_once($CFG->dirroot . '/course/lib.php');
require_once($CFG->dirroot . '/course/modlib.php');
require_once($CFG->libdir . '/enrollib.php');
require_once($CFG->libdir . '/gradelib.php');

// Run as site admin so all course/module/grade APIs have full capability.
$admin = get_admin();
if (!$admin) {
    fwrite(STDERR, "Admin user not found. Run install_database.php first.\n");
    exit(1);
}
\core\session\manager::set_user($admin);

/**
 * Get or create a course category by idnumber.
 */
function seed_ensure_category(string $name, string $idnumber, string $description): int {
    global $DB;
    $existing = $DB->get_record('course_categories', ['idnumber' => $idnumber]);
    if ($existing) {
        return (int)$existing->id;
    }
    $cat = \core_course_category::create((object)[
        'name' => $name,
        'idnumber' => $idnumber,
        'description' => $description,
        'descriptionformat' => FORMAT_HTML,
        'parent' => 0,
    ]);
    return (int)$cat->id;
}

/**
 * Get or create a Moodle user by username.
 */
function seed_ensure_user(array $spec): int {
    global $DB, $CFG;
    $existing = $DB->get_record('user', ['username' => $spec['username'], 'deleted' => 0]);
    if ($existing) {
        return (int)$existing->id;
    }

    $user = new stdClass();
    $user->auth = 'manual';
    $user->confirmed = 1;
    $user->mnethostid = $CFG->mnet_localhost_id;
    $user->username = $spec['username'];
    $user->password = hash_internal_user_password($spec['password']);
    $user->firstname = $spec['firstname'];
    $user->lastname = $spec['lastname'];
    $user->email = $spec['email'];
    $user->city = $spec['city'] ?? 'Jakarta';
    $user->country = 'ID';
    $user->lang = 'en';

    return (int)user_create_user($user, false, false);
}

/**
 * Get or create a Moodle course by shortname.
 */
function seed_ensure_course(array $spec, int $categoryid): stdClass {
    global $DB;
    $existing = $DB->get_record('course', ['shortname' => $spec['shortname']]);
    if ($existing) {
        return $existing;
    }

    $coursedata = (object)[
        'fullname' => $spec['fullname'],
        'shortname' => $spec['shortname'],
        'idnumber' => $spec['idnumber'],
        'category' => $categoryid,
        'summary' => $spec['summary'],
        'summaryformat' => FORMAT_HTML,
        'format' => 'topics',
        'numsections' => 4,
        'startdate' => time() - (14 * DAYSECS),
        'visible' => 1,
    ];
    return create_course($coursedata);
}

/**
 * Enrol a user into a course using the manual enrolment plugin.
 */
function seed_ensure_enrolment(stdClass $course, int $userid, string $roleshortname): void {
    global $DB;
    $role = $DB->get_record('role', ['shortname' => $roleshortname], '*', MUST_EXIST);
    $enrol = enrol_get_plugin('manual');
    $instance = $DB->get_record('enrol', ['courseid' => $course->id, 'enrol' => 'manual']);
    if (!$instance) {
        $instanceid = $enrol->add_instance($course);
        $instance = $DB->get_record('enrol', ['id' => $instanceid], '*', MUST_EXIST);
    }

    $context = context_course::instance($course->id);
    if (!is_enrolled($context, $userid)) {
        $enrol->enrol_user($instance, $userid, $role->id);
    }
}

/**
 * Create an activity module (forum, assign, quiz) in section 1 if not already present.
 */
function seed_ensure_module(stdClass $course, string $modulename, array $fields): int {
    global $DB;
    $existing = $DB->get_record($modulename, ['course' => $course->id, 'name' => $fields['name']]);
    if ($existing) {
        return (int)$existing->id;
    }

    $module = $DB->get_record('modules', ['name' => $modulename], '*', MUST_EXIST);
    $moduleinfo = (object)array_merge([
        'modulename' => $modulename,
        'module' => $module->id,
        'course' => $course->id,
        'section' => 1,
        'visible' => 1,
        'visibleoncoursepage' => 1,
        'introformat' => FORMAT_HTML,
        'cmidnumber' => '',
        'groupmode' => 0,
        'groupingid' => 0,
    ], $fields);

    $created = add_moduleinfo($moduleinfo, $course);
    return (int)$created->instance;
}

/**
 * Set a final grade for a student on a module grade item.
 */
function seed_ensure_grade(stdClass $course, string $itemmodule, int $iteminstance, int $userid, float $score, string $feedback): void {
    $gradeitem = grade_item::fetch([
        'courseid' => $course->id,
        'itemtype' => 'mod',
        'itemmodule' => $itemmodule,
        'iteminstance' => $iteminstance,
    ]);
    if (!$gradeitem) {
        return;
    }
    $gradeitem->update_final_grade($userid, $score, 'import', $feedback);
}

echo "=== Seeding Dummy LMS Dataset ===\n";

// 1. Categories
$catTI = seed_ensure_category('Teknik Informatika', 'TI-2026', 'Program Studi Teknik Informatika');
$catSI = seed_ensure_category('Sistem Informasi', 'SI-2026', 'Program Studi Sistem Informasi');
echo "[OK] Categories created.\n";

// 2. Teachers (Dosen)
$teachers = [
    'dosen_al'   => ['username' => 'dosen_al',   'password' => 'Dosen123!', 'firstname' => 'Alamsyah', 'lastname' => 'Pratama',   'email' => 'alamsyah@lms.local'],
    'dosen_sari' => ['username' => 'dosen_sari', 'password' => 'Dosen123!', 'firstname' => 'Sari',     'lastname' => 'Wulandari', 'email' => 'sari@lms.local'],
    'dosen_budi' => ['username' => 'dosen_budi', 'password' => 'Dosen123!', 'firstname' => 'Budi',     'lastname' => 'Santoso',   'email' => 'budi@lms.local'],
];
$teacherIds = [];
foreach ($teachers as $key => $spec) {
    $teacherIds[$key] = seed_ensure_user($spec);
}

// 3. Students (Mahasiswa)
$students = [
    ['username' => 'mhs_rakha',  'password' => 'Mhs123!', 'firstname' => 'Rakha',  'lastname' => 'Wijaya',    'email' => 'rakha@lms.local'],
    ['username' => 'mhs_nadia',  'password' => 'Mhs123!', 'firstname' => 'Nadia',  'lastname' => 'Putri',     'email' => 'nadia@lms.local'],
    ['username' => 'mhs_dimas',  'password' => 'Mhs123!', 'firstname' => 'Dimas',  'lastname' => 'Pratama',   'email' => 'dimas@lms.local'],
    ['username' => 'mhs_alya',   'password' => 'Mhs123!', 'firstname' => 'Alya',   'lastname' => 'Rahma',     'email' => 'alya@lms.local'],
    ['username' => 'mhs_fajar',  'password' => 'Mhs123!', 'firstname' => 'Fajar',  'lastname' => 'Nugroho',   'email' => 'fajar@lms.local'],
    ['username' => 'mhs_citra',  'password' => 'Mhs123!', 'firstname' => 'Citra',  'lastname' => 'Lestari',   'email' => 'citra@lms.local'],
    ['username' => 'mhs_rizky',  'password' => 'Mhs123!', 'firstname' => 'Rizky',  'lastname' => 'Maulana',   'email' => 'rizky@lms.local'],
    ['username' => 'mhs_dewi',   'password' => 'Mhs123!', 'firstname' => 'Dewi',   'lastname' => 'Anggraini', 'email' => 'dewi@lms.local'],
    ['username' => 'mhs_ilham',  'password' => 'Mhs123!', 'firstname' => 'Ilham',  'lastname' => 'Saputra',   'email' => 'ilham@lms.local'],
    ['username' => 'mhs_tari',   'password' => 'Mhs123!', 'firstname' => 'Tari',   'lastname' => 'Kusuma',    'email' => 'tari@lms.local'],
];
$studentIds = [];
foreach ($students as $spec) {
    $studentIds[] = seed_ensure_user($spec);
}
echo "[OK] Users created (" . count($teacherIds) . " teachers, " . count($studentIds) . " students).\n";

// 4. Courses
$courseSpecs = [
    [
        'fullname' => 'Basis Data & Pemodelan Relasional',
        'shortname' => 'BASDAT101',
        'idnumber' => 'CRS-BASDAT101',
        'category' => $catTI,
        'teacher' => 'dosen_al',
        'summary' => '<p>Mata kuliah perancangan ERD, normalisasi, SQL, dan optimasi query relasional.</p>',
    ],
    [
        'fullname' => 'Pemrograman Web & Integrasi LMS',
        'shortname' => 'WEB201',
        'idnumber' => 'CRS-WEB201',
        'category' => $catTI,
        'teacher' => 'dosen_sari',
        'summary' => '<p>Pengembangan aplikasi web modern, REST API, dan integrasi sistem pembelajaran.</p>',
    ],
    [
        'fullname' => 'Struktur Data & Algoritma',
        'shortname' => 'ALG102',
        'idnumber' => 'CRS-ALG102',
        'category' => $catTI,
        'teacher' => 'dosen_budi',
        'summary' => '<p>Analisis kompleksitas algoritma, tree, graph, sorting, dan dynamic programming.</p>',
    ],
    [
        'fullname' => 'Sistem Informasi Enterprise',
        'shortname' => 'ERP301',
        'idnumber' => 'CRS-ERP301',
        'category' => $catSI,
        'teacher' => 'dosen_al',
        'summary' => '<p>Integrasi proses bisnis, ERP, dan tata kelola data skala organisasi.</p>',
    ],
];

$now = time();
foreach ($courseSpecs as $cIdx => $spec) {
    $course = seed_ensure_course($spec, $spec['category']);

    // Enrol teacher
    seed_ensure_enrolment($course, $teacherIds[$spec['teacher']], 'editingteacher');

    // Enrol all 10 students
    foreach ($studentIds as $sid) {
        seed_ensure_enrolment($course, $sid, 'student');
    }

    // Create Forum
    seed_ensure_module($course, 'forum', [
        'name' => 'Forum Diskusi - ' . $spec['shortname'],
        'intro' => '<p>Silakan gunakan forum ini untuk diskusi materi dan tanya jawab perkuliahan.</p>',
        'type' => 'general',
        'assessed' => 0,
        'forcesubscribe' => 0,
    ]);

    // Create Assignment
    $assignId = seed_ensure_module($course, 'assign', [
        'name' => 'Tugas 1: Studi Kasus ' . $spec['shortname'],
        'intro' => '<p>Kerjakan studi kasus minggu 1 dan unggah laporan dalam format PDF.</p>',
        'alwaysshowdescription' => 1,
        'submissiondrafts' => 0,
        'requiresubmissionstatement' => 0,
        'sendnotifications' => 0,
        'sendlatenotifications' => 0,
        'duedate' => $now + (7 * DAYSECS),
        'allowsubmissionsfromdate' => $now - (7 * DAYSECS),
        'cutoffdate' => 0,
        'gradingduedate' => $now + (14 * DAYSECS),
        'grade' => 100,
        'teamsubmission' => 0,
        'requireallteammemberssubmit' => 0,
        'blindmarking' => 0,
        'markingworkflow' => 0,
        'markingallocation' => 0,
        'assignsubmission_file_enabled' => 1,
        'assignsubmission_file_maxfiles' => 1,
        'assignsubmission_file_maxsizebytes' => 10485760,
        'assignfeedback_comments_enabled' => 1,
    ]);

    // Create Quiz
    $quizId = seed_ensure_module($course, 'quiz', [
        'name' => 'Kuis Evaluasi - ' . $spec['shortname'],
        'intro' => '<p>Kuis evaluasi pemahaman konsep dasar.</p>',
        'quizpassword' => '',
        'timeopen' => $now - (7 * DAYSECS),
        'timeclose' => $now + (14 * DAYSECS),
        'timelimit' => 1800,
        'overduehandling' => 'autosubmit',
        'graceperiod' => 0,
        'preferredbehaviour' => 'deferredfeedback',
        'attempts' => 2,
        'grademethod' => 1,
        'decimalpoints' => 2,
        'questiondecimalpoints' => -1,
        'questionsperpage' => 1,
        'shuffleanswers' => 1,
        'grade' => 100,
        'sumgrades' => 100,
        'reviewattempt' => 69888,
        'reviewcorrectness' => 4352,
        'reviewmarks' => 4352,
        'reviewspecificfeedback' => 4352,
        'reviewgeneralfeedback' => 4352,
        'reviewrightanswer' => 4352,
        'reviewoverallfeedback' => 4352,
    ]);

    // Populate deterministic dummy grades for each student
    foreach ($studentIds as $sIdx => $sid) {
        $assignScore = (float)(70 + (($cIdx * 7 + $sIdx * 3) % 29)); // 70..98
        $quizScore = (float)(65 + (($cIdx * 5 + $sIdx * 4) % 34));   // 65..98

        seed_ensure_grade(
            $course,
            'assign',
            $assignId,
            $sid,
            $assignScore,
            $assignScore >= 85 ? 'Sangat baik, analisis lengkap.' : 'Cukup baik, perhatikan detail implementasi.'
        );
        seed_ensure_grade(
            $course,
            'quiz',
            $quizId,
            $sid,
            $quizScore,
            $quizScore >= 80 ? 'Pemahaman konsep sangat baik.' : 'Perlu review kembali materi dasar.'
        );
    }
}

echo "[OK] Courses, enrolments, modules, and grades seeded.\n";
echo "=== Dummy Dataset Ready ===\n";
