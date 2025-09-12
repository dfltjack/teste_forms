import * as SQLite from 'expo-sqlite';

const db = await SQLite.openDatabaseAsync('app.db');

export async function initDB() {
    const sql = `CREATE TABLE IF NOT EXISTS employees (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        cpf TEXT NOT NULL,
        email TEXT NOT NULL,
        dataNascimento TEXT NOT NULL,
        cargo TEXT NOT NULL
        fotoPath TEXT
    );`
    ; 
    await new Promise((res, rej) => {
        db.transaction(tx => {
            tx.executeSql(sql, [], () => res(), (_, err) => {rej(err); return false;});
        });
    });    
}

export async function upsertEmployee(e) {
    const params = [e.nome, e.cpf, e.email, e.dataNascimento, e.cargo, e.fotoPath || null];
    const sql = e.id ? `UPDATE employees SET nome = ?, cpf = ?, email = ?, dataNascimento = ?, cargo = ?, fotoPath = ? WHERE id = ${e.id}` 
                    : `INSERT INTO employees ( nome, cpf, email, dataNascimento, cargo, fotoPath) VALUES (?, ?, ?, ?, ?, ?)`
    ;
    await new Promise((res, rej) => {
        db.transaction(tx => {
            tx.executeSql(sql, params, () => res(), (_, err) => {rej(err); return false;});
        });
    });
}