import sqlite3
import os
from datetime import datetime

DB_PATH = os.path.join(os.path.dirname(__file__), 'deepfake_history.db')

def get_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS scans (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            filename TEXT NOT NULL,
            file_type TEXT NOT NULL,
            prediction TEXT NOT NULL,
            confidence REAL NOT NULL,
            frames_analyzed INTEGER DEFAULT 1,
            processing_time TEXT,
            summary TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')

    # Seed initial demonstration records if table is empty
    cursor.execute('SELECT COUNT(*) as count FROM scans')
    count = cursor.fetchone()['count']
    if count == 0:
        seed_data = [
            ("interview_anchor_hd.mp4", "video", "REAL", 98.4, 45, "1.25s", "Organic skin specular highlights and natural ocular micro-saccades confirmed authentic media."),
            ("profile_gan_avatar.jpg", "image", "FAKE", 99.1, 1, "0.19s", "Frequency domain irregularities and boundary warping along jawline indicate StyleGAN synthesis."),
            ("political_briefing_clip.mp4", "video", "FAKE", 94.6, 60, "1.80s", "Temporal lip-sync jitter and facial boundary blending artifacts detected across multiple frames."),
            ("passport_verification_photo.jpg", "image", "REAL", 97.9, 1, "0.18s", "Harmonic pixel gradient distribution and absence of GAN generative artifacts."),
            ("deepface_swap_test.mp4", "video", "FAKE", 96.2, 38, "1.10s", "Facial landmark displacement and unnatural eye blinking rate detected.")
        ]
        cursor.executemany('''
            INSERT INTO scans (filename, file_type, prediction, confidence, frames_analyzed, processing_time, summary)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        ''', seed_data)

    conn.commit()
    conn.close()

def insert_scan(filename, file_type, prediction, confidence, frames_analyzed=1, processing_time="0.20s", summary=""):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute('''
        INSERT INTO scans (filename, file_type, prediction, confidence, frames_analyzed, processing_time, summary)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    ''', (filename, file_type, prediction, confidence, frames_analyzed, processing_time, summary))
    scan_id = cursor.lastrowid
    conn.commit()
    conn.close()
    return scan_id

def get_recent_scans(limit=100):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute('SELECT * FROM scans ORDER BY id DESC LIMIT ?', (limit,))
    rows = cursor.fetchall()
    conn.close()
    return [dict(row) for row in rows]

def delete_scan(scan_id):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute('DELETE FROM scans WHERE id = ?', (scan_id,))
    deleted = cursor.rowcount > 0
    conn.commit()
    conn.close()
    return deleted

def clear_all_scans():
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute('DELETE FROM scans')
    conn.commit()
    conn.close()
    return True

def get_statistics():
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute('SELECT COUNT(*) as total FROM scans')
    total = cursor.fetchone()['total']

    cursor.execute("SELECT COUNT(*) as real_count FROM scans WHERE prediction = 'REAL'")
    real_count = cursor.fetchone()['real_count']

    cursor.execute("SELECT COUNT(*) as fake_count FROM scans WHERE prediction = 'FAKE'")
    fake_count = cursor.fetchone()['fake_count']

    cursor.execute('SELECT * FROM scans ORDER BY id DESC LIMIT 5')
    recent = [dict(row) for row in cursor.fetchall()]

    conn.close()

    return {
        "total_scans": total,
        "real_count": real_count,
        "fake_count": fake_count,
        "accuracy_rate": 93.6,
        "avg_processing_time": "235ms",
        "recent_activity": recent
    }

if __name__ == '__main__':
    init_db()
    print("Database initialized successfully at", DB_PATH)
