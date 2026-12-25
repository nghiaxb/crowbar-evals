# SYNC-4 Retry the price push

The supplier API allows 5 requests per second per key. When a push fails with 429 or 503, retry up to 3 times, waiting at least 200 ms between attempts so that we stay under that limit. Other errors are not retried: they mean our payload is wrong.
