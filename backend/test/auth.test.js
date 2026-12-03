import assert from "node:assert/strict";
import {after, test} from "node:test";
import {mkdtemp, readFile, rm} from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import express from "express";

const data_directory = await mkdtemp(path.join(os.tmpdir(), "jwt-fullstack-auth-"));
process.env.DATA_FILE_PATH = path.join(data_directory, "app_data.json");
process.env.JWT_SECRET = "test-jwt-secret";

const {default: router} = await import("../src/routes/router.js");
const app = express();
app.use(express.json());
app.use(router);
const server = app.listen(0);
const base_url = `http://127.0.0.1:${server.address().port}`;

after(async () => {
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
    await rm(data_directory, {recursive: true, force: true});
});

test("the login form submits named fields and displays API errors", async () => {
    const login_page = await readFile(new URL("../../frontend/login.html", import.meta.url), "utf-8");
    const auth_client = await readFile(new URL("../../frontend/js/auth.js", import.meta.url), "utf-8");

    assert.match(login_page, /id="email"[^>]*name="email"[^>]*required/);
    assert.match(login_page, /id="password"[^>]*name="password"[^>]*required/);
    assert.match(login_page, /data\.error/);
    assert.match(auth_client, /fetch\("\/profile"/);
    assert.doesNotMatch(auth_client, /fetch\("\/auth\/profile"/);
});

test("registration, normalized login, and authenticated profile work end to end", async () => {
    const register_response = await fetch(`${base_url}/register`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({email: "User@example.com", password: "correct-horse-battery"}),
    });
    assert.equal(register_response.status, 201);

    const login_response = await fetch(`${base_url}/login`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({email: " USER@EXAMPLE.COM ", password: "correct-horse-battery"}),
    });
    assert.equal(login_response.status, 200);
    const login_data = await login_response.json();
    assert.ok(login_data.token);
    assert.equal(login_data.user.email, "user@example.com");

    const profile_response = await fetch(`${base_url}/profile`, {
        headers: {Authorization: `Bearer ${login_data.token}`},
    });
    assert.equal(profile_response.status, 200);
    const profile_data = await profile_response.json();
    assert.equal(profile_data.user.id, login_data.user.id);
    assert.equal(profile_data.user.email, "user@example.com");
});

test("login rejects missing input and invalid credentials safely", async () => {
    const missing_body_response = await fetch(`${base_url}/login`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
    });
    assert.equal(missing_body_response.status, 400);

    const wrong_password_response = await fetch(`${base_url}/login`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({email: "user@example.com", password: "incorrect-password"}),
    });
    assert.equal(wrong_password_response.status, 401);
    assert.deepEqual(await wrong_password_response.json(), {error: "Vos identifiants sont incorrects"});
});