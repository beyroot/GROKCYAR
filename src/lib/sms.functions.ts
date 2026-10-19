import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const phone = z.string().trim().min(10).max(20);
const code = z.string().trim().min(4).max(8);

export const requestSmsCode = createServerFn({ method: "POST" })
  .inputValidator(z.object({ phone }))
  .handler(async ({ data }) => {
    const { assertSameSiteRequest } = await import("@/lib/auth/isolation.server");
    assertSameSiteRequest();
    const { requestSmsCode: send } = await import("@/lib/sms.server");
    return send(data.phone);
  });

export const verifySmsCode = createServerFn({ method: "POST" })
  .inputValidator(z.object({ phone, code }))
  .handler(async ({ data }) => {
    const { assertSameSiteRequest } = await import("@/lib/auth/isolation.server");
    assertSameSiteRequest();
    const { verifySmsCode: check } = await import("@/lib/sms.server");
    return check(data.phone, data.code);
  });
