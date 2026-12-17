import type {SecurityModule} from './types'

export const cryptoModules: SecurityModule[] = [
  {
    id: 'hashing-passwords-hmac',
    step: '01',
    track: 'crypto',
    trackLabel: 'Crypto & TLS',
    title: 'Hashing, Salting, Passwords & HMAC',
    shortTitle: 'Hashing & Passwords',
    subtitle: 'Know why fast hashes like SHA-256 break password storage, why Argon2id + random salts defeat GPU cracking, and how HMAC + constant-time checks authenticate webhooks.',
    readTime: '11 min',
    paper: '#e3f4ff',
    analogyTitle: 'A tamper-evident wax seal vs. a slow mechanical vault dial',
    analogy: 'SHA-256 is a high-speed fingerprint scanner: great for checking if a 2 GB download changed by one bit, terrible for passwords because a gaming GPU can test 50 billion guesses per second. Argon2id is a heavy mechanical safe dial packed with sand—it intentionally costs RAM and milliseconds per try, and a unique random salt per user guarantees two people with the same password never share a digest.',
    summary: 'Cryptographic hashes are **one-way** functions (`input → fixed digest`). Pick the right hash for the job: **SHA-256/BLAKE3** for file integrity & content IDs, **Argon2id** (or scrypt/bcrypt) with unique 16-byte salts for passwords, and **HMAC-SHA256** with constant-time comparison for API/webhook signatures.',
    concepts: [
      {
        name: 'Fast Hash vs. Password KDF',
        plain: 'Fast hashes maximize throughput; password KDFs deliberately burn RAM and CPU.',
        detail: 'Never store passwords with raw `MD5`, `SHA-1`, or `SHA-256`. Use **Argon2id** (memory-hard, defeats GPUs/ASICs) tuned to ~100–300 ms per login on your server.',
        badge: 'Argon2id',
      },
      {
        name: 'Unique Per-User Salt',
        plain: 'Prepend 16 random bytes to every password before hashing and store the salt alongside the hash.',
        detail: 'Salts are NOT secret—they ensure precomputed rainbow tables fail and attackers must crack every single user’s password individually instead of all 10 million at once.',
        badge: '128-bit salt',
      },
      {
        name: 'HMAC (Keyed Message Authentication)',
        plain: 'Combines a secret key with the message (`HMAC(K, msg)`) to prove integrity AND authenticity.',
        detail: 'Never DIY `SHA256(secret + message)`—Merkle-Damgård hashes like SHA-256 are vulnerable to length-extension attacks. Standard HMAC prevents this completely.',
        badge: 'RFC 2104',
      },
      {
        name: 'Constant-Time Comparison',
        plain: 'Always compare HMAC signatures and API tokens with `timingSafeEqual`, never `===`.',
        detail: 'Standard string `===` returns `false` on the very first mismatched byte. Measuring nanosecond/microsecond timing differences lets attackers forge an HMAC byte by byte!',
        badge: 'No timing leak',
      },
    ],
    examples: [
      {
        title: 'Password Hashing with Argon2id (Node.js / TypeScript)',
        language: 'TypeScript',
        why: 'Uses memory-hard Argon2id with an automatic cryptographically random 16-byte salt encoded cleanly into the PHC string.',
        code: `import argon2 from 'argon2'

export async function hashPassword(plain: string): Promise<string> {
  // OWASP recommended baseline: 19 MiB RAM, 2 iterations, 1 thread (or higher)
  return argon2.hash(plain, {
    type: argon2.argon2id,
    memoryCost: 19456, // 19 MiB
    timeCost: 2,
    parallelism: 1,
  })
}

export async function verifyPassword(storedHash: string, candidate: string): Promise<boolean> {
  // argon2.verify parses salt + params from storedHash and checks in constant time
  return argon2.verify(storedHash, candidate)
}`,
      },
      {
        title: 'Verifying Webhook Signatures (HMAC-SHA256 + Timing-Safe Check)',
        language: 'TypeScript',
        why: 'Proves a Stripe/GitHub webhook came from the real sender, wasn’t altered, and isn’t a 10-minute-old replay.',
        code: `import crypto from 'node:crypto'

export function verifyWebhook(rawBody: Buffer, sigHex: string, tsSec: number, secret: string): boolean {
  // 1. Reject stale replays older than 5 minutes
  if (Math.abs(Date.now() / 1000 - tsSec) > 300) return false

  // 2. Compute HMAC over timestamp + raw bytes (never re-serialized JSON!)
  const expected = crypto
    .createHmac('sha256', secret)
    .update(\`\${tsSec}.\`)
    .update(rawBody)
    .digest()

  const provided = Buffer.from(sigHex, 'hex')
  if (expected.length !== provided.length) return false

  // 3. Constant-time comparison prevents byte-by-byte timing attacks
  return crypto.timingSafeEqual(expected, provided)
}`,
      },
    ],
    caseStudy: {
      title: 'Why a Single Leaked Database Dump Cracked 80% of Users in 4 Hours',
      context: 'A legacy SaaS app stored 4 million user passwords as unsalted `SHA-256(password)`. A SQL injection flaw exposed the `users` table.',
      numbers: ['4M leaked rows', 'Unsalted SHA-256', '60B guesses/sec GPU rig', 'Argon2id → ~100/sec'],
      bottleneck: 'Because `SHA-256` runs directly in GPU silicon at tens of billions of hashes per second and had no per-user salt, identical passwords produced identical hashes and attackers cracked 3.2 million accounts in one afternoon.',
      architectureFix: [
        'Migrated all password hashing to `Argon2id` (`64 MiB` memory cost, `3` iterations) with unique 16-byte salts.',
        'Wrapped legacy hashes during migration (`argon2id(old_sha256)`) and transparently upgraded users on next login, while expiring passwords found in Have I Been Pwned k-anonymity checks.',
        'Added a server-side KMS-managed pepper so a read-only SQL dump alone cannot even begin offline cracking.',
      ],
      outcome: 'Offline GPU cracking throughput dropped by >500,000,000×, turning a 4-hour compromise into centuries of infeasible compute.',
    },
    flawChallenge: {
      title: 'The Vulnerable Webhook Signature Check',
      brokenScenario: 'This payment webhook handler checks the signature using `SHA256(secret + body)` and `===`, and accepts parsed JSON.',
      brokenSnippet: `app.post('/webhooks/pay', (req, res) => {
  const sig = req.headers['x-sig']
  const expected = crypto.createHash('sha256')
    .update(SECRET + JSON.stringify(req.body)).digest('hex')
  if (sig !== expected) return res.status(401).end()
  markOrderPaid(req.body.orderId)
})`,
      hint: 'Spot all THREE bugs: hash construction, string equality, and missing timestamp replay protection.',
      whatBreaks: '(1) `SHA256(secret + msg)` allows length-extension forgery; (2) `sig !== expected` leaks timing information byte-by-byte; (3) no timestamp check lets an attacker replay a captured valid webhook indefinitely; (4) `JSON.stringify(req.body)` may differ in whitespace/key order from the raw signed bytes.',
      productionFix: `// Use rawBody bytes + HMAC-SHA256(timestamp + "." + rawBody) + timingSafeEqual + 5-min replay window
const expected = crypto.createHmac('sha256', SECRET).update(\`\${ts}.\`).update(req.rawBody).digest()
const actual = Buffer.from(sig, 'hex')
if (Math.abs(Date.now()/1000 - ts) > 300 || actual.length !== expected.length || !crypto.timingSafeEqual(expected, actual)) {
  return res.status(401).end()
}`,
      takeaway: 'Always verify webhooks over **raw request bytes** using **HMAC-SHA256**, **constant-time comparison**, and a **signed timestamp window**.',
    },
    steps: [
      {title: 'Classify what you are hashing', body: 'Passwords → Argon2id. API tokens / webhooks → HMAC-SHA256. File checksums / dedup → SHA-256 or BLAKE3.'},
      {title: 'Always generate a fresh 16-byte salt per password', body: 'Let your KDF library (`argon2`, `bcrypt`, `scrypt`) generate and encode the salt automatically.'},
      {title: 'Use `timingSafeEqual` for every secret comparison', body: 'Check buffer lengths match first (since `timingSafeEqual` throws on mismatched lengths).'},
      {title: 'Bind timestamps and event IDs into signed webhooks', body: 'Prevent replay attacks with a 5-minute clock tolerance plus an idempotency table of processed event IDs.'},
    ],
    tradeoffs: [
      {option: 'Argon2id', bestFor: 'New password storage (OWASP #1 recommendation)', watchOut: 'Memory-intensive—cap concurrent logins so attackers cannot OOM your auth server.'},
      {option: 'bcrypt', bestFor: 'Legacy compatibility with strong battle-tested defaults', watchOut: 'Silently truncates passwords longer than 72 bytes!'},
      {option: 'SHA-256 / HMAC-SHA256', bestFor: 'Integrity digests, webhook auth, high-entropy API keys (256-bit random)', watchOut: 'NEVER use for human-chosen low-entropy passwords.'},
    ],
    pitfalls: [
      'Using `bcrypt` on passwords longer than 72 bytes without checking length (silently ignores everything after byte 72).',
      'Storing raw API keys in plaintext in your DB—store `SHA-256(apiKey)` or `HMAC(pepper, apiKey)` so a DB leak never exposes live tokens.',
      'Re-serializing `JSON.stringify(req.body)` instead of verifying the exact raw request bytes.',
    ],
    quizzes: [
      {
        question: 'Why is `SHA-256` unsafe for storing user passwords even if you add a random salt?',
        choices: [
          'SHA-256 is easily reversible',
          'SHA-256 is designed to be blazingly fast, allowing GPUs to brute-force billions of password guesses per second',
          'SHA-256 produces hashes that are too short',
          'Salts do not work with SHA-256',
        ],
        answer: 1,
        why: 'Salts stop rainbow tables and multi-user batching, but `SHA-256` still costs almost zero compute/RAM per guess—whereas `Argon2id` slows GPUs by millions of times.',
      },
      {
        question: 'Why should you compare HMAC webhook signatures with `crypto.timingSafeEqual` instead of `===`?',
        choices: [
          '`===` cannot compare hex strings',
          'Standard `===` exits on the first differing byte, leaking timing side channels that can let attackers guess valid signatures byte-by-byte',
          '`timingSafeEqual` automatically hashes the string',
          '`===` is case-insensitive',
        ],
        answer: 1,
        why: 'Constant-time comparison checks every byte in identical time regardless of where a mismatch occurs.',
      },
      {
        question: 'What is the primary purpose of a unique per-user **salt**?',
        choices: [
          'To encrypt the database connection',
          'To ensure identical passwords produce different hashes and defeat precomputed rainbow tables',
          'To shorten the password hash',
          'To replace HTTPS',
        ],
        answer: 1,
        why: 'Unique salts force an attacker to run a separate cracking effort for every single user row.',
      },
    ],
  },
  {
    id: 'encryption-aes-rsa',
    step: '02',
    track: 'crypto',
    trackLabel: 'Crypto & TLS',
    title: 'Symmetric & Asymmetric Encryption (AES-GCM, Ed25519)',
    shortTitle: 'Encryption & Signatures',
    subtitle: 'Understand AEAD authenticated encryption (AES-256-GCM / ChaCha20-Poly1305), why reusing a nonce is catastrophic, and how hybrid encryption combines speed with public keys.',
    readTime: '12 min',
    paper: '#dff7ec',
    analogyTitle: 'A shared padlock (symmetric) vs. a locked mailbox slot (asymmetric)',
    analogy: 'Symmetric encryption (AES) is a padlock with one shared key: blazingly fast for gigabytes of data, but how do two strangers share the key safely across the internet? Asymmetric cryptography (X25519 / RSA) is a public mailbox slot: anyone can drop a message in (encrypt with public key) or verify your signature, while only YOU hold the private key to open or sign. Real protocols use BOTH: asymmetric to agree on a session key, symmetric for the actual data.',
    summary: 'Modern encryption MUST provide both **confidentiality** (hiding plaintext) AND **integrity/authenticity** (detecting tampering). Always use an **AEAD** cipher like `AES-256-GCM` or `ChaCha20-Poly1305` with a **never-reused nonce**, and `Ed25519` / `ECDSA P-256` for digital signatures.',
    concepts: [
      {
        name: 'AEAD (AES-256-GCM / ChaCha20-Poly1305)',
        plain: 'Encrypts data AND produces an authentication tag in one pass—rejecting any flipped bit.',
        detail: 'Unauthenticated modes like `AES-CBC` or `AES-ECB` are vulnerable to padding-oracle and bit-flipping attacks. Never ship raw CBC or ECB in new code.',
        badge: 'AEAD',
      },
      {
        name: 'Nonce / IV Uniqueness Rule',
        plain: 'A nonce ("number used once") does NOT need to be secret, but MUST NEVER repeat under the same key.',
        detail: 'Reusing a 96-bit GCM nonce with the same key XORs out the keystream (`C₁ ⊕ C₂ = P₁ ⊕ P₂`) AND leaks the GCM authentication key—completely breaking security!',
        badge: '96-bit unique',
      },
      {
        name: 'Associated Data (AAD)',
        plain: 'Bind context (like `user_id` or `table:column`) into the GCM tag without encrypting it.',
        detail: 'Prevents "confused deputy" ciphertext swapping—an attacker with DB write access cannot copy Alice’s encrypted SSN blob into Bob’s row because Bob’s `user_id` AAD won’t verify!',
        badge: 'Context bound',
      },
      {
        name: 'Hybrid Encryption & Ed25519',
        plain: 'Use X25519/RSA only to exchange small keys, AES-GCM for payloads, and Ed25519 for fast deterministic signatures.',
        detail: 'AES-GCM encrypts at >5 GB/s with CPU AES-NI hardware instructions, whereas RSA-2048 is thousands of times slower and capped by key size.',
        badge: 'Hybrid',
      },
    ],
    examples: [
      {
        title: 'Authenticated Field Encryption with AES-256-GCM + AAD',
        language: 'TypeScript',
        why: 'Encrypts sensitive database fields with a fresh 12-byte random nonce and binds the record ID as AAD so blobs cannot be swapped across rows.',
        code: `import crypto from 'node:crypto'

export function encryptField(plaintext: string, key32: Buffer, aadContext: string): string {
  const nonce = crypto.randomBytes(12) // 96-bit fresh nonce
  const cipher = crypto.createCipheriv('aes-256-gcm', key32, nonce)
  cipher.setAAD(Buffer.from(aadContext, 'utf8'))

  const ciphertext = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()])
  const tag = cipher.getAuthTag() // 16-byte integrity tag
  return Buffer.concat([nonce, tag, ciphertext]).toString('base64url')
}

export function decryptField(token: string, key32: Buffer, aadContext: string): string {
  const buf = Buffer.from(token, 'base64url')
  const nonce = buf.subarray(0, 12)
  const tag = buf.subarray(12, 28)
  const ciphertext = buf.subarray(28)

  const decipher = crypto.createDecipheriv('aes-256-gcm', key32, nonce)
  decipher.setAAD(Buffer.from(aadContext, 'utf8'))
  decipher.setAuthTag(tag)
  // Throws automatically if ANY byte of nonce, AAD, tag, or ciphertext was altered!
  return Buffer.concat([decipher.update(ciphertext), decipher.final()]).toString('utf8')
}`,
      },
      {
        title: 'Ed25519 Digital Signatures (Sign & Verify Artifact / License)',
        language: 'TypeScript',
        why: 'Compact 64-byte signatures, deterministic (no catastrophic ECDSA random-k reuse bug), and ~10× faster than RSA-2048.',
        code: `import crypto from 'node:crypto'

const {publicKey, privateKey} = crypto.generateKeyPairSync('ed25519')

export function signPayload(payload: Buffer): Buffer {
  return crypto.sign(null, payload, privateKey)
}

export function verifyPayload(payload: Buffer, sig: Buffer): boolean {
  return crypto.verify(null, payload, publicKey, sig)
}`,
      },
    ],
    caseStudy: {
      title: 'Preventing Cross-Row Ciphertext Swapping in a Multi-Tenant Vault',
      context: 'A fintech stored encrypted bank-account tokens in PostgreSQL using `AES-256-GCM` with a shared data encryption key (DEK).',
      numbers: ['2.4M encrypted rows', '96-bit random nonces', '2³² rotation limit', 'Row-ID AAD'],
      bottleneck: 'During a red-team audit, the tester noticed that even though ciphertexts were unreadable, copying `user_A`’s encrypted `payout_account` blob into `user_B`’s row decrypted cleanly as `user_A`’s account because the ciphertext wasn’t tied to the row.',
      architectureFix: [
        'Added `table:row_id:column` as GCM Additional Authenticated Data (`setAAD`), so moving a ciphertext to any other row immediately fails tag verification.',
        'Switched to **Envelope Encryption** via Cloud KMS: each tenant/batch uses a unique DEK rotated well before `2³²` random 96-bit GCM encryptions (avoiding birthday-bound nonce collisions).',
        'Tagged every stored blob with a `key_version` prefix (`v2:...`) for zero-downtime key rotation.',
      ],
      outcome: 'Ciphertext swapping became cryptographically impossible, and key rotation now completes with zero application downtime.',
    },
    flawChallenge: {
      title: 'The Hardcoded Static IV Disaster',
      brokenScenario: 'A developer creates a shared `AES-256-GCM` helper and puts the 12-byte IV as a constant at the top of the file so decrypting is "easier".',
      brokenSnippet: `const FIXED_IV = Buffer.from('0123456789ab') // BUG!

function encrypt(text: string, key: Buffer) {
  const cipher = crypto.createCipheriv('aes-256-gcm', key, FIXED_IV)
  return Buffer.concat([cipher.update(text), cipher.final(), cipher.getAuthTag()])
}`,
      hint: 'What happens in a stream-cipher-based AEAD mode (GCM / CTR) when two messages are encrypted with the exact same `(key, IV)` pair?',
      whatBreaks: 'AES-GCM generates a keystream from `(key, IV)` and XORs it with plaintext. Reusing `FIXED_IV` produces the **exact same keystream** for every message: XORing any two ciphertexts cancels the key completely (`C₁ ⊕ C₂ = P₁ ⊕ P₂`) AND mathematically recovers the GHASH authentication key so attackers can forge arbitrary valid ciphertexts!',
      productionFix: `function encrypt(text: string, key: Buffer) {
  const iv = crypto.randomBytes(12) // Fresh CSPRNG 96-bit nonce per encryption!
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv)
  const ct = Buffer.concat([cipher.update(text, 'utf8'), cipher.final()])
  return Buffer.concat([iv, cipher.getAuthTag(), ct]) // Store public IV alongside ciphertext
}`,
      takeaway: 'NEVER reuse a nonce/IV with the same key. Generate a fresh CSPRNG nonce every call and prepend it in plaintext to the ciphertext.',
    },
    steps: [
      {title: 'Never roll your own crypto primitives', body: 'Use standard AEAD (`AES-256-GCM`, `ChaCha20-Poly1305`, or `XChaCha20-Poly1305`) from vetted libraries (`node:crypto`, WebCrypto, libsodium, Tink).'},
      {title: 'Generate a fresh CSPRNG nonce every encryption', body: 'If encrypting billions of messages under one key, use `XChaCha20-Poly1305` (192-bit nonce) or rotate DEKs well before `2³²` messages.'},
      {title: 'Bind context with AAD and version your ciphertexts', body: 'Prefix blobs with `v1` + `keyId` and pass `tenantId:recordId` into AAD.'},
      {title: 'Separate signing keys from encryption keys', body: 'Use dedicated key pairs for `Ed25519` signatures vs. `X25519` key exchange.'},
    ],
    tradeoffs: [
      {option: 'AES-256-GCM', bestFor: 'Server/cloud workloads with hardware AES-NI acceleration', watchOut: '96-bit random nonce hits birthday collision risk around `2³²` (~4B) messages per key.'},
      {option: 'XChaCha20-Poly1305', bestFor: 'High-volume random nonces (192-bit) and mobile CPUs without AES-NI', watchOut: 'Not built into raw WebCrypto everywhere (use libsodium / `@noble/ciphers`).'},
      {option: 'Ed25519 vs. RSA-2048', bestFor: 'Fast, compact, deterministic signatures (JWTs, SSH, software updates)', watchOut: 'Legacy enterprise PKI occasionally still mandates RSA-2048/PSS or ECDSA P-256.'},
    ],
    pitfalls: [
      'Using `AES-ECB` (identical plaintext blocks produce identical ciphertext blocks—famously leaks the ECB penguin outline).',
      'Using `Math.random()` instead of `crypto.randomBytes()` / `crypto.getRandomValues()` for keys, nonces, or reset tokens.',
      'Encrypting without authenticating (raw AES-CBC or AES-CTR), allowing silent ciphertext tampering.',
    ],
    quizzes: [
      {
        question: 'Why must you NEVER reuse a nonce/IV under the same key in `AES-256-GCM`?',
        choices: [
          'It slows down decryption',
          'Reusing `(key, nonce)` repeats the exact keystream (`C₁ ⊕ C₂ = P₁ ⊕ P₂`) and leaks the authentication key, breaking both confidentiality and integrity',
          'The nonce must be kept secret',
          'AES-GCM refuses to run twice',
        ],
        answer: 1,
        why: 'GCM is built on CTR mode + GHASH; repeating a nonce once is a total cryptographic collapse.',
      },
      {
        question: 'What does Additional Authenticated Data (`AAD`) protect against in `AES-GCM`?',
        choices: [
          'Compressing the payload',
          'Swapping a valid encrypted blob from one user/row/context into another while passing tag verification',
          'Speeding up key generation',
          'Replacing the need for a random nonce',
        ],
        answer: 1,
        why: 'Binding `user_id` or `record_id` as AAD ensures the authentication tag only verifies inside its original context.',
      },
      {
        question: 'Why does HTTPS use **hybrid** encryption instead of encrypting the whole HTTP response with RSA?',
        choices: [
          'RSA cannot encrypt text',
          'Asymmetric crypto is orders of magnitude slower and size-limited; using asymmetric crypto just to agree on a symmetric AES/ChaCha20 session key gives both public-key trust and multi-GB/s speed',
          'Symmetric encryption doesn’t need a key',
          'Browsers don’t support RSA',
        ],
        answer: 1,
        why: 'Combining asymmetric key exchange (ECDHE) with symmetric AEAD (AES-GCM / ChaCha20-Poly1305) delivers the best of both worlds.',
      },
    ],
  },
  {
    id: 'https-tls-certificates',
    step: '03',
    track: 'crypto',
    trackLabel: 'Crypto & TLS',
    title: 'HTTPS, TLS 1.3 Handshake & Certificates',
    shortTitle: 'HTTPS & TLS 1.3',
    subtitle: 'Trace the 1-RTT TLS 1.3 handshake step by step, see how X.509 certificate chains prove identity, and understand Perfect Forward Secrecy, HSTS, and mTLS.',
    readTime: '11 min',
    paper: '#fff3d6',
    analogyTitle: 'Checking a passport signed by a trusted government before whispering in a private booth',
    analogy: 'Before sending your password to `bank.com`, your browser asks: "Are you REALLY `bank.com`?" The server shows a digital passport (X.509 certificate) signed by a trusted Certificate Authority baked into your OS, proves it holds the matching private key right now, and both sides run a fresh ephemeral key exchange so even if someone steals the server’s passport next year, every past recording stays unreadable forever.',
    summary: 'HTTPS is simply HTTP over **TLS 1.3**. TLS solves three threats at once: **eavesdropping** (AEAD encryption), **tampering** (integrity tags), and **impersonation** (X.509 certificate chain verification + hostname check).',
    concepts: [
      {
        name: '1-RTT TLS 1.3 Handshake',
        plain: 'Client sends supported ciphers + ephemeral ECDHE public key share in flight 1; server replies with its key share, cert, and signature.',
        detail: 'TLS 1.3 cut an entire round trip vs. TLS 1.2 (~50–150 ms faster on mobile!) and deleted broken legacy ciphers (RC4, SHA-1, static RSA key exchange).',
        badge: '1-RTT',
      },
      {
        name: 'Perfect Forward Secrecy (ECDHE)',
        plain: 'Every connection invents fresh temporary (ephemeral) keys and destroys them when the socket closes.',
        detail: 'Even if an attacker records encrypted traffic today and steals the server’s private TLS certificate key 2 years later, they CANNOT decrypt the recorded sessions!',
        badge: 'PFS',
      },
      {
        name: 'X.509 Chain of Trust & SANs',
        plain: 'Leaf cert (`api.app.com`) ← signed by Intermediate CA ← signed by Root CA trusted in the browser/OS store.',
        detail: 'The browser checks: (1) valid cryptographic chain to a trusted Root, (2) current date within `notBefore..notAfter`, and (3) exact hostname match in `Subject Alternative Names (SAN)`.',
        badge: 'PKI',
      },
      {
        name: 'HSTS & Mutual TLS (mTLS)',
        plain: 'HSTS forces browsers to refuse plain HTTP downgrades; mTLS makes BOTH client and server verify certificates.',
        detail: 'HSTS (`Strict-Transport-Security`) defeats coffee-shop SSL-stripping attacks. mTLS authenticates service-to-service traffic inside zero-trust meshes without long-lived static API keys.',
        badge: 'Zero Trust',
      },
    ],
    examples: [
      {
        title: 'Strict TLS 1.3 & HSTS Configuration (Nginx / Reverse Proxy)',
        language: 'Nginx',
        why: 'Disables legacy TLS 1.0/1.1, enforces modern forward-secret ciphers, and locks browsers to HTTPS via HSTS.',
        code: `server {
  listen 443 ssl http2;
  server_name api.codesketch.dev;

  ssl_certificate     /etc/letsencrypt/live/api.codesketch.dev/fullchain.pem;
  ssl_certificate_key /etc/letsencrypt/live/api.codesketch.dev/privkey.pem;

  ssl_protocols TLSv1.3 TLSv1.2;
  ssl_prefer_server_ciphers off;

  # Force HTTPS for 2 years across subdomains (eligible for browser HSTS preload)
  add_header Strict-Transport-Security "max-age=63072000; includeSubDomains; preload" always;
}`,
      },
      {
        title: 'Never Disable Certificate Verification in HTTP Clients',
        language: 'TypeScript',
        why: 'Demonstrates safe custom internal CA trust (`ca: pem`) instead of the catastrophic `rejectUnauthorized: false`.',
        code: `import https from 'node:https'
import fs from 'node:fs'

// GOOD: Trust your specific internal Root CA without blinding TLS verification
const internalAgent = new https.Agent({
  ca: fs.readFileSync('/etc/certs/internal-root-ca.pem'),
  minVersion: 'TLSv1.3',
  rejectUnauthorized: true, // NEVER set false in production!
})

export function fetchInternal(url: string) {
  return new Promise((resolve, reject) => {
    https.get(url, {agent: internalAgent}, res => resolve(res.statusCode)).on('error', reject)
  })
}`,
      },
    ],
    caseStudy: {
      title: 'How One Missing Intermediate Cert & `NODE_TLS_REJECT_UNAUTHORIZED=0` Caused a Breach',
      context: 'A backend service failed TLS verification when calling a partner API whose server forgot to send its Intermediate CA bundle.',
      numbers: ['1 env var toggle', 'All HTTPS unverified', '3 weeks undetected', 'Full MITM exposure'],
      bottleneck: 'To "unblock the deploy quickly," an engineer set `NODE_TLS_REJECT_UNAUTHORIZED=0` globally in the container environment. That silently disabled certificate AND hostname validation for EVERY outbound request—including OAuth tokens and payment webhooks.',
      architectureFix: [
        'Removed `NODE_TLS_REJECT_UNAUTHORIZED=0` immediately and added a CI linter rule forbidding `rejectUnauthorized: false` or `InsecureSkipVerify: true`.',
        'Fixed the partner server to serve `fullchain.pem` (leaf + intermediate CA) and verified with `openssl s_client -showcerts`.',
        'Enabled automated 90-day ACME (Let’s Encrypt) renewal + expiry alerting at 21 days.',
      ],
      outcome: 'All outbound TLS verification restored with zero downtime and automated CI guardrails preventing future regressions.',
    },
    flawChallenge: {
      title: 'The "Quick Fix" That Turns Off HTTPS Protection Completely',
      brokenScenario: 'A Go microservice talking to a staging/prod webhook endpoint skips certificate checks to silence a self-signed cert error.',
      brokenSnippet: `client := &http.Client{
  Transport: &http.Transport{
    TLSClientConfig: &tls.Config{InsecureSkipVerify: true},
  },
}`,
      hint: 'If a client skips certificate and hostname verification, what stops ANY attacker on the network from handing you their own self-signed cert?',
      whatBreaks: 'Encryption WITHOUT authentication is useless against an active Man-in-the-Middle (MITM). Any attacker on Wi-Fi, BGP, or a compromised proxy can present a fake certificate, decrypt your traffic, read your Bearer tokens, and forward it silently!',
      productionFix: `// Pin or add the specific internal CA into a custom CertPool while keeping full verification enabled
pool, _ := x509.SystemCertPool()
pool.AppendCertsFromPEM(internalCaPem)
client := &http.Client{
  Transport: &http.Transport{
    TLSClientConfig: &tls.Config{MinVersion: tls.VersionTLS13, RootCAs: pool},
  },
}`,
      takeaway: 'Never set `InsecureSkipVerify: true`, `verify=False`, or `rejectUnauthorized: false`—always configure the exact trusted CA bundle instead.',
    },
    steps: [
      {title: 'Enforce TLS 1.3 (and TLS 1.2 minimum)', body: 'Drop TLS 1.0/1.1 and weak CBC/RC4 ciphers across load balancers and CDNs.'},
      {title: 'Automate certificate rotation via ACME', body: 'Expired certificates cause instant total outages; renew automatically at 30 days remaining.'},
      {title: 'Enable HSTS after verifying all subdomains support HTTPS', body: 'Start with `max-age=300`, verify nothing breaks, then ramp to `63072000` (2 years).'},
      {title: 'Ban TLS verification bypass flags in CI', body: 'Lint against `NODE_TLS_REJECT_UNAUTHORIZED=0`, `verify=False`, `curl -k`, and `InsecureSkipVerify: true`.'},
    ],
    tradeoffs: [
      {option: 'TLS 1.3', bestFor: 'All modern web & API traffic (1-RTT, mandatory forward secrecy, clean ciphers)', watchOut: 'Very ancient embedded clients (pre-2018) may still require TLS 1.2 fallback.'},
      {option: 'Server-Only TLS vs. mTLS', bestFor: 'mTLS shines for internal service-to-service zero trust and B2B APIs', watchOut: 'mTLS requires automated client-cert issuance/rotation (SPIFFE/SPIRE or cert-manager).'},
      {option: 'HSTS Preload', bestFor: 'High-security domains wanting HTTPS even on the very first browser visit', watchOut: 'Hard to undo—never add `includeSubDomains` until every subdomain runs HTTPS.'},
    ],
    pitfalls: [
      'Serving only `cert.pem` instead of `fullchain.pem`—desktop browsers cache intermediates while mobile/CLI clients fail validation.',
      'Leaving `NODE_TLS_REJECT_UNAUTHORIZED=0` in Dockerfiles or `.env` files.',
      'Forgetting TLS termination between a load balancer and internal backend pods on untrusted/shared networks.',
    ],
    quizzes: [
      {
        question: 'What does **Perfect Forward Secrecy (ECDHE)** guarantee in TLS 1.3?',
        choices: [
          'Certificates never expire',
          'Even if a server’s long-term private certificate key is stolen later, previously recorded encrypted traffic cannot be decrypted',
          'DNS lookups are encrypted',
          'HTTP cookies cannot be read by JavaScript',
        ],
        answer: 1,
        why: 'Ephemeral session keys are generated fresh per connection and discarded immediately afterward, so the server’s certificate key alone cannot reconstruct past session keys.',
      },
      {
        question: 'Why is setting `rejectUnauthorized: false` / `InsecureSkipVerify: true` dangerous even though traffic is still encrypted?',
        choices: [
          'It switches from AES to Base64',
          'Without verifying the certificate chain and hostname, an active MITM attacker can impersonate the server with any self-signed cert and read everything',
          'It breaks JSON parsing',
          'It disables gzip compression',
        ],
        answer: 1,
        why: 'Encryption without identity verification just encrypts your secrets straight to the attacker.',
      },
      {
        question: 'What attack does the `Strict-Transport-Security` (HSTS) response header prevent?',
        choices: [
          'SQL injection',
          'SSL-stripping downgrade attacks where a network attacker intercepts an initial plain `http://` visit',
          'Weak password hashing',
          'Cross-site scripting',
        ],
        answer: 1,
        why: 'HSTS instructs the browser to automatically upgrade every future request to `https://` before sending a single packet over plain HTTP.',
      },
    ],
  },
]
