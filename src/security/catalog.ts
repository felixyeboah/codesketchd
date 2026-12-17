import type {SecurityModule, SecurityTrackId} from './types'
import {cryptoModules} from './trackCrypto'
import {authBrowserModules} from './trackAuthBrowser'
import {backendDefenseModules} from './trackBackendDefense'

export const securityModules: SecurityModule[] = [
  ...cryptoModules,
  ...authBrowserModules,
  ...backendDefenseModules,
]

export const securityTracks: {
  id: SecurityTrackId
  pill: string
  title: string
  badge: string
  paper: string
  description: string
  highlights: string[]
  note: string
}[] = [
  {
    id: 'crypto',
    pill: '01 · Cryptography & TLS 1.3',
    title: 'Crypto & TLS',
    badge: 'Hashing & TLS 1.3',
    paper: '#e3f4ff',
    description: 'Learn why Argon2id + salts defeat GPU cracking, how AES-256-GCM AEAD and Ed25519 work, and step through the 1-RTT TLS 1.3 handshake.',
    highlights: ['Argon2id & HMAC', 'AES-GCM & Nonces', 'TLS 1.3 & PKI'],
    note: 'Build rock-solid intuition for hashes, authenticated encryption, signatures, and HTTPS before designing auth systems.',
  },
  {
    id: 'auth-browser',
    pill: '02 · Auth, Sessions & Browsers',
    title: 'Auth & Browsers',
    badge: 'OAuth, Passkeys & CSP',
    paper: '#ece4ff',
    description: 'Lock down HttpOnly cookies and JWTs, trace OAuth 2.1 + PKCE and phishing-proof Passkeys, and defeat XSS, CSRF, and CORS traps.',
    highlights: ['Cookies & JWTs', 'PKCE & Passkeys', 'XSS, CSRF & CSP'],
    note: 'Master browser origin isolation and modern authentication so sessions and user data stay safe against real web attacks.',
  },
  {
    id: 'backend-defense',
    pill: '03 · Backend & Cloud Hardening',
    title: 'Backend & Cloud',
    badge: 'SQLi, SSRF & Secrets',
    paper: '#dff7ec',
    description: 'Eliminate SQL & shell injection structurally, block cloud metadata SSRF, close IDOR/BOLA with tenant-scoped queries, and ship keyless OIDC CI.',
    highlights: ['SQLi & SSRF', 'IDOR/BOLA & RLS', 'OIDC & Headers'],
    note: 'Harden APIs, databases, secrets, and CI/CD pipelines against the exact attacks that dominate real-world incident reports.',
  },
]

export function findSecurityModule(id: string): SecurityModule | undefined {
  return securityModules.find(m => m.id === id)
}
