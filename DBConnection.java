

package com.quizplatform.util;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class DBConnection {

    private static final String URL = System.getenv().getOrDefault(
        "DB_URL",
        "jdbc:mysql://localhost:3306/online_quiz_db"
    );

    private static final String USER = System.getenv().getOrDefault(
        "DB_USER",
        "root"
    );

    private static final String PASSWORD = System.getenv("DB_PASSWORD");

    public static Connection getConnection() throws SQLException {

        if (PASSWORD == null || PASSWORD.isBlank()) {
            throw new SQLException("Please configure DB_PASSWORD.");
        }

        return DriverManager.getConnection(URL, USER, PASSWORD);
    }
}
