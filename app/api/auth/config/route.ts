export async function GET() {
  const databaseConfigured = Boolean(process.env.DATABASE_URL);
  const emailConfigured = Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_PORT &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASSWORD &&
      process.env.EMAIL_FROM,
  );

  return Response.json({
    googleEnabled: Boolean(
      databaseConfigured &&
        process.env.AUTH_GOOGLE_ID &&
        process.env.AUTH_GOOGLE_SECRET,
    ),
    databaseConfigured,
    passwordResetEmailConfigured: databaseConfigured && emailConfigured,
  });
}
