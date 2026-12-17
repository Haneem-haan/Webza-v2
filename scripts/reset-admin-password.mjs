// Reset an administrator's password from the terminal.
//
//   node --env-file=.env.local scripts/reset-admin-password.mjs admin@example.com
//
// The new password is typed into this terminal (hidden) and only its hash is
// stored. All of that user's sessions are signed out.
import { createInterface } from "node:readline";
import { createPool } from "mysql2/promise";
import { hashPassword } from "better-auth/crypto";

const email = (process.argv[2] ?? "").trim().toLowerCase();
if (!email) {
  console.error("Usage: node --env-file=.env.local scripts/reset-admin-password.mjs <email>");
  process.exit(1);
}

function askHidden(question) {
  return new Promise((resolve) => {
    const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    let muted = false;
    rl._writeToOutput = (text) => {
      if (!muted || text.includes("\n")) rl.output.write(muted ? "\n" : text);
    };
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer);
    });
    muted = true;
  });
}

const pool = createPool({
  host: process.env.MYSQL_HOST,
  port: Number(process.env.MYSQL_PORT ?? 3306),
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  database: process.env.MYSQL_DATABASE,
});

try {
  const [users] = await pool.query("SELECT id, name FROM `user` WHERE LOWER(email) = ?", [email]);
  if (users.length === 0) throw new Error(`No user with email ${email}`);
  const user = users[0];

  const password = await askHidden(`New password for ${user.name} <${email}>: `);
  const confirm = await askHidden("Type it again: ");
  if (password !== confirm) throw new Error("Passwords do not match. Nothing changed.");
  if (password.length < 12) throw new Error("Use at least 12 characters. Nothing changed.");

  const hash = await hashPassword(password);
  const [result] = await pool.query(
    "UPDATE `account` SET password = ?, updatedAt = NOW() WHERE userId = ? AND providerId = 'credential'",
    [hash, user.id]
  );
  if (result.affectedRows === 0) throw new Error("This user has no email/password login. Nothing changed.");

  await pool.query("DELETE FROM `session` WHERE userId = ?", [user.id]);
  console.log(`\nDone. Password updated for ${email}; all of its sessions were signed out.`);
} catch (error) {
  console.error(`\n${error.message}`);
  process.exitCode = 1;
} finally {
  await pool.end();
}
