import sqlite3InitModule from '@sqlite.org/sqlite-wasm'

export type DbRequest = { step: 'write' | 'read', token: string, rows: number }
export type DbReply = { ok: true, count: number, tokens: string[], vfs: string, ms: number } | { ok: false, error: string }

self.onmessage = async (event: MessageEvent<DbRequest>) => {
  const started = performance.now()
  try {
    const sqlite3 = await sqlite3InitModule()
    const pool = await sqlite3.installOpfsSAHPoolVfs({ name: 'opfs-sahpool' })
    const db = new pool.OpfsSAHPoolDb('/spike.db')
    db.exec('create table if not exists rows (id integer primary key, token text not null, body text not null)')
    const { step, token, rows } = event.data
    if (step === 'write') {
      db.exec('delete from rows')
      db.transaction(() => {
        for (let i = 0; i < rows; i++) {
          db.exec({ sql: 'insert into rows (token, body) values (?, ?)', bind: [token, `row ${i}`] })
        }
      })
    }
    const count = Number(db.selectValue('select count(*) from rows'))
    const tokens = db.selectValues('select distinct token from rows').map(String)
    db.close()
    const reply: DbReply = { ok: true, count, tokens, vfs: pool.vfsName, ms: performance.now() - started }
    self.postMessage(reply)
  } catch (error) {
    const reply: DbReply = { ok: false, error: error instanceof Error ? `${error.name}: ${error.message}` : String(error) }
    self.postMessage(reply)
  }
}
