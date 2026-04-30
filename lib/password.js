import crypto from "crypto";

const DIGEST = "sha512";
const ITERATIONS = 210000;
const KEY_LENGTH = 64;

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.pbkdf2Sync(password, salt, ITERATIONS, KEY_LENGTH, DIGEST).toString("hex");
  return `pbkdf2$${DIGEST}$${ITERATIONS}$${salt}$${hash}`;
}

function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.startsWith("pbkdf2$")) {
    return false;
  }

  const [, digest, iterationsText, salt, expectedHash] = storedHash.split("$");
  const iterations = Number(iterationsText);
  const derivedHash = crypto.pbkdf2Sync(password, salt, iterations, KEY_LENGTH, digest).toString("hex");

  return crypto.timingSafeEqual(Buffer.from(derivedHash, "hex"), Buffer.from(expectedHash, "hex"));
}

export { hashPassword, verifyPassword };
