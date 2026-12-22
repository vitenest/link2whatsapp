import 'server-only';
import { prisma } from '@/lib/prisma';

/** Prisma gives connection errors no code, only this text. */
function codeFromMessage(message: string) {
  if (/can't reach database server/i.test(message)) return 'P1001';
  if (/authentication failed/i.test(message)) return 'P1000';
  if (/database .* does not exist/i.test(message)) return 'P1003';
  if (/environment variable not found|validating datasource|invalid.*(database|connection) string/i.test(message)) return 'P1012';
}

/** Says in plain words why the database cannot be used, or null when it works. Show it to admins only. */
export async function databaseProblem(): Promise<string | null> {
  try {
    await Promise.all([prisma.user.findFirst({ select: { id: true } }), prisma.adminLog.findFirst({ select: { id: true } })]);
    return null;
  } catch (error) {
    console.error('Database problem:', error);
    const { code, errorCode, message = '' } = error as { code?: string; errorCode?: string; message?: string };
    switch (code ?? errorCode ?? codeFromMessage(message)) {
      case 'P1000':
        return 'The database refused the login. Check the username and password in DATABASE_URL.';
      case 'P1001':
      case 'P1002':
        return 'The database server cannot be reached. Check the host and port in DATABASE_URL, and that the database is running.';
      case 'P1003':
        return 'The database named in DATABASE_URL does not exist. Check the name at the end of the address.';
      case 'P1012':
      case 'P1013':
        return 'DATABASE_URL is missing or not written correctly. It should look like postgresql://USER:PASSWORD@HOST:5432/NAME. Special characters in the password must be URL-encoded.';
      case 'P2021':
      case 'P2022':
        return 'The database works, but its tables are missing or out of date. Restart the website: it creates them when it starts.';
      default:
        return 'The database cannot be used. The server log has the details.';
    }
  }
}
