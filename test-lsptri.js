import http from "k6/http";
import { check, sleep } from "k6";
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";

export const options = {
  vus: 3,
  duration: "10s",

  thresholds: {
    http_req_failed: ["rate<0.01"],
    http_req_duration: ["p(95)<2000"],
  },
};

export default function () {
  const res = http.get("https://lsptri.id/");

  check(res, {
    "status web adalah 200 (OK)": (r) => r.status === 200,
  });

  sleep(2);
}

export function handleSummary(data) {
  return {
    "summary-lsptri.html": htmlReport(data),
  };
}
