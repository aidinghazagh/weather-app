# Weather Data Aggregator

A high-performance **Vercel Edge Function** that aggregates weather data from multiple backend sources using Vercel's globally distributed edge network. This service provides low-latency weather data access by routing requests through geographically distributed edge nodes.

> 📊 **Weather data aggregation at the edge.** This service is purpose-built to aggregate and forward weather data efficiently using HTTPS/HTTP2. It optimizes for minimal latency and maximum throughput in weather data delivery.

## Disclaimer

**This repository is for educational and personal use only.** It is **not** production-grade software: there is no SLA, no security audit, no ongoing maintenance guarantee, and no support channel.

- **Do not rely on it for production** workloads, critical infrastructure, or anything where availability, confidentiality, or integrity must be assured. You deploy and operate it **entirely at your own risk**.
- **Compliance is your responsibility.** Laws, regulations, and acceptable use policies (including your host's and Vercel's) vary by jurisdiction and service. The authors and contributors are **not** responsible for how you use this code or for any damages, losses, or legal consequences that arise from it.
- **Vercel's terms of service** apply to anything you run on their platform. A generic HTTP relay may violate their rules or acceptable use if misused; read and follow [Vercel's policies](https://vercel.com/legal) yourself.
- **No warranty.** The software is provided "as is", without warranty of any kind, express or implied. The authors accept no liability for its use or misuse.

If you need something production-grade, build or buy a properly engineered solution with monitoring, hardening, legal review, and operational ownership.

---

## How It Works
