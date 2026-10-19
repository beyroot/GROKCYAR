import { useState } from "react";
import { toast } from "sonner";
import { useNav } from "@/components/nav";
import { Button, ChoiceRow, PageHead } from "@/components/ui";
import { normalizePhone } from "@/lib/engine";
import { useI18n } from "@/lib/i18n";
import { useApp, type Profile } from "@/lib/store";

export function ProfileView() {
  const { t } = useI18n();
  const { pop } = useNav();
  const { state, dispatch } = useApp();
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile>(
    state.profile ?? {
      experience: "new",
      interest: "spot",
      risk: "mid",
      exchange: t.gate.exchanges[0],
    },
  );

  function save() {
    if (phone.trim()) {
      if (!normalizePhone(phone)) {
        setPhoneError(t.gate.phoneBad);
        return;
      }
      dispatch({ type: "ACCEPT_PHONE", raw: phone, now: Date.now() });
    } else if (!state.phoneHash) {
      setPhoneError(t.gate.phoneBad);
      return;
    }
    dispatch({ type: "SAVE_PROFILE", profile });
    toast(t.profilePage.saved);
    pop();
  }

  return (
    <div className="flex flex-col gap-4">
      <PageHead title={t.profilePage.title} onBack={pop} />
      <p className="text-sm text-muted">{t.profilePage.hint}</p>
      {state.phoneLast4 ? (
        <p className="num text-sm text-gold">
          {t.me.phone} ····{state.phoneLast4}
        </p>
      ) : null}
      <input
        dir="ltr"
        inputMode="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder={t.gate.phonePh}
        className="num min-h-11 field px-3"
      />
      {phoneError ? <p className="text-sm text-sell">{phoneError}</p> : null}
      <p className="text-sm text-muted">{t.gate.exp}</p>
      <ChoiceRow
        value={profile.experience}
        onChange={(id) => setProfile({ ...profile, experience: id })}
        options={[
          { id: "new", label: t.gate.expOpt.new },
          { id: "mid", label: t.gate.expOpt.mid },
          { id: "pro", label: t.gate.expOpt.pro },
        ]}
      />
      <p className="text-sm text-muted">{t.gate.interest}</p>
      <ChoiceRow
        value={profile.interest}
        onChange={(id) => setProfile({ ...profile, interest: id })}
        options={[
          { id: "spot", label: t.gate.intOpt.spot },
          { id: "futures", label: t.gate.intOpt.futures },
          { id: "hold", label: t.gate.intOpt.hold },
        ]}
      />
      <p className="text-sm text-muted">{t.gate.risk}</p>
      <ChoiceRow
        value={profile.risk}
        onChange={(id) => setProfile({ ...profile, risk: id })}
        options={[
          { id: "low", label: t.gate.riskOpt.low },
          { id: "mid", label: t.gate.riskOpt.mid },
          { id: "high", label: t.gate.riskOpt.high },
        ]}
      />
      <p className="text-sm text-muted">{t.gate.exchange}</p>
      <ChoiceRow
        value={profile.exchange}
        onChange={(id) => setProfile({ ...profile, exchange: id })}
        options={t.gate.exchanges.map((name) => ({ id: name, label: name }))}
      />
      <Button onClick={save}>{t.profilePage.save}</Button>
    </div>
  );
}
