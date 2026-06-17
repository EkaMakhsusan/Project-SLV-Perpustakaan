const express = require("express");

const {
createProxyMiddleware
} = require("http-proxy-middleware");

const app = express();

app.use(
"/users",
createProxyMiddleware({
target:"http://user-service:3001",
changeOrigin:true
})
);

app.use(
"/books",
createProxyMiddleware({
target:"http://book-service:3002",
changeOrigin:true
})
);

app.use(
"/borrow",
createProxyMiddleware({
target:"http://borrow-service:3003",
changeOrigin:true
})
);

app.listen(3000);