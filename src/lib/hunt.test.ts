import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { drillKind, dueDay, emptyHunt, reviewDrill, startHunt, submitDrill, WEEK_MS } from "./hunt.ts";

describe("hunt path", () => {
  it("rotates drills and puts a review on every 7th day", () => {
    assert.equal(drillKind(1), "size");
    assert.equal(drillKind(2), "invalidation");
    assert.equal(drillKind(3), "paper");
    assert.equal(drillKind(4), "wait");
    assert.equal(drillKind(7), "review");
    assert.equal(drillKind(91), "review");
  });

  it("locks the next day until the coach accepts", () => {
    const now = 1_700_000_000_000;
    let hunt = startHunt(emptyHunt(), now);
    const thin = submitDrill(hunt, "کم", now, "fa");
    assert.ok(!("error" in thin));
    if ("error" in thin) return;
    assert.equal(thin.drills[0]?.status, "redo");
    assert.equal(thin.acceptedThrough, 0);

    const sent = submitDrill(thin, "ریسک ۱ درصد است و اندازه ۱۰ دلار می‌ماند.", now, "fa");
    assert.ok(!("error" in sent));
    if ("error" in sent) return;
    assert.equal(sent.drills[0]?.status, "pending");
    assert.equal(dueDay(sent, now), 1);
    assert.deepEqual(submitDrill(sent, "ریسک ۱ درصد است و اندازه ۲۰ دلار می‌ماند.", now, "fa"), { error: "waiting" });

    const accepted = reviewDrill(sent, 1, true, "اندازه درست است.");
    assert.ok(!("error" in accepted));
    if ("error" in accepted) return;
    assert.equal(accepted.acceptedThrough, 1);
    assert.equal(dueDay(accepted, now), 2);
    assert.deepEqual(reviewDrill(accepted, 3, true, "نه"), { error: "missing" });
  });

  it("does not open an alumni review before a week has passed", () => {
    const now = 1_700_000_000_000;
    const hunt = {
      startedAt: now - 100 * 24 * 60 * 60 * 1000,
      acceptedThrough: 90,
      drills: [{ day: 90, kind: "review" as const, text: "هفت معامله را با همان قانون بستم و عجله نکردم.", at: now - 2 * 24 * 60 * 60 * 1000, status: "accepted" as const, yar: "", note: "" }],
    };
    assert.equal(dueDay(hunt, now), null);
    assert.equal(dueDay(hunt, now + WEEK_MS), 91);
  });
});
