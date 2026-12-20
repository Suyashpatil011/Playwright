import { test, expect, request } from "@playwright/test";
import { text } from "node:stream/consumers";


test('login api', async () => {
    const api = await request.newContext();

    const r = await api.get('https://reqres.in/api/users')
    //console.log(r);
    expect(r.ok())
    expect(r.status()).toBe(200);
    const text = await r.text();
    const j = await r.json()
    let staff = j.data[1];
    const data = {
        id: staff.id,
        email: staff.email,
        fn: staff.first_name,
        ln: staff.last_name
    };
    console.log(j);
    return data;

});