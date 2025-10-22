-- Update users table to make password field optional
ALTER TABLE users ALTER COLUMN password DROP NOT NULL;