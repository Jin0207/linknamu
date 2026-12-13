import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// 지금은 정적인 메인페이지뿐이라 별도의 캐시 저장소(R2)를 쓰지 않습니다.
// ISR 등이 필요해지면 https://opennext.js.org/cloudflare/caching 참고
export default defineCloudflareConfig();
