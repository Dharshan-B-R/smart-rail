"""
RAIL RADAR — MySQL Connection Helper
Uses mysql-connector-python with a simple connection pool.
"""

import os
import mysql.connector
from mysql.connector import pooling
from dotenv import load_dotenv

load_dotenv()

# Connection pool (5 connections)
_pool = pooling.MySQLConnectionPool(
    pool_name="railradar_pool",
    pool_size=5,
    host=os.getenv("DB_HOST", "localhost"),
    port=int(os.getenv("DB_PORT", 3306)),
    user=os.getenv("DB_USER", "root"),
    password=os.getenv("DB_PASSWORD", ""),
    database=os.getenv("DB_NAME", "RailRadarDB"),
    autocommit=False,
    charset="utf8mb4",
)


def get_connection():
    """Get a connection from the pool."""
    return _pool.get_connection()


def query(sql: str, params: tuple = (), fetchone: bool = False):
    """
    Execute a SELECT query and return results as list of dicts.
    """
    conn = get_connection()
    try:
        cursor = conn.cursor(dictionary=True)
        cursor.execute(sql, params)
        if fetchone:
            return cursor.fetchone()
        return cursor.fetchall()
    finally:
        cursor.close()
        conn.close()


def execute(sql: str, params: tuple = ()):
    """
    Execute an INSERT / UPDATE / DELETE with auto-commit.
    Returns lastrowid.
    """
    conn = get_connection()
    try:
        cursor = conn.cursor()
        cursor.execute(sql, params)
        conn.commit()
        return cursor.lastrowid
    except Exception:
        conn.rollback()
        raise
    finally:
        cursor.close()
        conn.close()


def call_procedure(proc_name: str, args: list):
    """
    Call a stored procedure (e.g., sp_book_ticket).
    Returns OUT parameters as a list.
    """
    conn = get_connection()
    try:
        cursor = conn.cursor()
        result_args = cursor.callproc(proc_name, args)
        conn.commit()
        return list(result_args)
    except Exception:
        conn.rollback()
        raise
    finally:
        cursor.close()
        conn.close()
