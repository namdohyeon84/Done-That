/**
 * Firebase 웹 앱 설정 → .env.local 자동 생성 스크립트
 *
 * 사용법 (프로젝트 루트에서):
 *   node scripts/set-firebase-env.mjs
 *   → 콘솔에 firebaseConfig JSON 붙여넣고 Enter 두 번
 *
 * 또는:
 *   node scripts/set-firebase-env.mjs path/to/firebase-config.json
 */
import { readFileSync, writeFileSync } from "fs";
import { createInterface } from "readline";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const envPath = resolve(root, ".env.local");

function parseConfig(raw) {
  // JSON 또는 JS 객체 형태 모두 지원
  const jsonLike = raw
    .replace(/const\s+\w+\s*=\s*/, "")
    .replace(/export\s+default\s+/, "")
    .replace(/;$/, "")
    .trim();

  let config;
  try {
    config = JSON.parse(jsonLike);
  } catch {
    // apiKey: "xxx" 형태 → JSON 변환
    const converted = jsonLike
      .replace(/(\w+):/g, '"$1":')
      .replace(/'/g, '"');
    config = JSON.parse(converted);
  }

  const map = {
    apiKey: "NEXT_PUBLIC_FIREBASE_API_KEY",
    authDomain: "NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN",
    projectId: "NEXT_PUBLIC_FIREBASE_PROJECT_ID",
    storageBucket: "NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET",
    messagingSenderId: "NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID",
    appId: "NEXT_PUBLIC_FIREBASE_APP_ID",
  };

  const lines = ["# Firebase — 자동 생성됨", ""];
  for (const [key, envKey] of Object.entries(map)) {
    if (!config[key]) throw new Error(`설정에 ${key} 가 없습니다.`);
    lines.push(`${envKey}=${config[key]}`);
  }
  lines.push("");
  return lines.join("\n");
}

async function readStdin() {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  console.log("Firebase Console → 프로젝트 설정 → 일반 → 내 앱 의 firebaseConfig 를 붙여넣으세요.");
  console.log("(입력 후 빈 줄에서 Enter 두 번)\n");

  const lines = [];
  let emptyCount = 0;
  for await (const line of rl) {
    if (line.trim() === "") {
      emptyCount++;
      if (emptyCount >= 2) break;
    } else {
      emptyCount = 0;
      lines.push(line);
    }
  }
  rl.close();
  return lines.join("\n");
}

const inputPath = process.argv[2];
const raw = inputPath
  ? readFileSync(resolve(inputPath), "utf8")
  : await readStdin();

const envContent = parseConfig(raw);
writeFileSync(envPath, envContent, "utf8");
console.log(`\n✅ .env.local 생성 완료: ${envPath}`);
console.log("다음: npm run dev 를 재시작하세요.");
