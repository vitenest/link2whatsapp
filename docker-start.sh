#!/bin/sh
# Creates missing database tables, then starts the website. Without
# --accept-data-loss, Prisma refuses any change that would delete data.
if prisma db push --schema=./prisma/schema.prisma --skip-generate; then
  echo "Database is ready."
else
  echo "DATABASE PROBLEM: see the message above and check DATABASE_URL. Starting without it: login and admin will not work."
fi
exec node server.js
