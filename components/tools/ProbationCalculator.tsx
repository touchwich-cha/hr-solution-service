"use client";

import { useState } from "react";

// Probation day calculator. Rules (checked against the Labour Protection Act B.E. 2541 text):
// - Day 1 is the first day of work; every calendar day counts, holidays and leave included (มาตรา 19).
// - Severance starts at 120 days of continuous work (มาตรา 118 (1)), so day 119 is the last day before it.
// - Ending a probation contract needs written notice on or before a pay date, effective on the next pay date
//   (มาตรา 17 วรรคสอง); otherwise wages in lieu are due (มาตรา 17/1).
// All dates are handled as UTC calendar days so the result never shifts with the visitor's time zone.

type PayMode = "monthly" | "semi";

const DAY = 86_400_000;

function parseIso(value: string): number | undefined {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return undefined;
  const time = Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return Number.isNaN(time) ? undefined : time;
}

function toIso(time: number) {
  return new Date(time).toISOString().slice(0, 10);
}

function todayUtc() {
  const now = new Date();
  return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
}

const fullDate = new Intl.DateTimeFormat("th-TH", { weekday: "short", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const show = (time: number) => fullDate.format(new Date(time));

/** Pay dates from the month of `from` until `until`, in order. Day 31 = last day of the month. */
function payDates(from: number, until: number, mode: PayMode, payDay: number) {
  const dates: number[] = [];
  const start = new Date(from);
  for (let i = -1; i < 8; i++) {
    const y = start.getUTCFullYear();
    const m = start.getUTCMonth() + i;
    const last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    const days = mode === "semi" ? [15, last] : [Math.min(payDay, last)];
    for (const d of days) {
      const t = Date.UTC(y, m, d);
      if (t <= until) dates.push(t);
    }
  }
  return dates.sort((a, b) => a - b);
}

export function ProbationCalculator() {
  const [start, setStart] = useState("");
  const [mode, setMode] = useState<PayMode>("monthly");
  const [payDay, setPayDay] = useState(31);
  const [today, setToday] = useState<number | undefined>(undefined);

  const startTime = parseIso(start);
  const dayN = (n: number) => (startTime ?? 0) + (n - 1) * DAY;

  let notice: { by: number; effective: number } | undefined;
  if (startTime !== undefined) {
    const day119 = dayN(119);
    const dates = payDates(startTime, day119, mode, payDay);
    const effectiveIndex = dates.length - 1;
    // Notice given on or before dates[k] takes effect on dates[k + 1]; the notice cannot be before day 1.
    if (effectiveIndex >= 1 && dates[effectiveIndex - 1] >= startTime) {
      notice = { by: dates[effectiveIndex - 1], effective: dates[effectiveIndex] };
    }
  }
  const worked = startTime !== undefined && today !== undefined ? Math.floor((today - startTime) / DAY) + 1 : undefined;

  const rows: { day: number; label: string; hint: string; key?: boolean }[] = [
    { day: 45, label: "วันที่ 45", hint: "ประเมินรอบแรก ให้หัวหน้าบอกจุดที่ต้องปรับ" },
    { day: 90, label: "วันที่ 90", hint: "ประเมินรอบสุดท้าย ตัดสินผ่าน / ไม่ผ่าน" },
    { day: 119, label: "วันที่ 119", hint: "วันสุดท้ายก่อนครบ 120 วัน", key: true },
    { day: 120, label: "วันที่ 120", hint: "ครบ 120 วัน ถ้าถูกเลิกจ้างมีสิทธิได้ค่าชดเชย (มาตรา 118)" },
  ];

  return (
    <div className="rd-calc" lang="th">
      <div className="rd-calc-form">
        <label>
          <span>วันแรกที่เข้าทำงาน</span>
          <input
            type="date"
            value={start}
            onChange={(event) => {
              setStart(event.target.value);
              setToday(todayUtc());
            }}
          />
        </label>
        <label>
          <span>รอบจ่ายค่าจ้าง</span>
          <select value={mode} onChange={(event) => setMode(event.target.value as PayMode)}>
            <option value="monthly">เดือนละครั้ง</option>
            <option value="semi">เดือนละ 2 ครั้ง (วันที่ 15 และสิ้นเดือน)</option>
          </select>
        </label>
        {mode === "monthly" && (
          <label>
            <span>จ่ายทุกวันที่</span>
            <select value={payDay} onChange={(event) => setPayDay(Number(event.target.value))}>
              {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => <option key={d} value={d}>{d}</option>)}
              <option value={31}>สิ้นเดือน</option>
            </select>
          </label>
        )}
      </div>

      {startTime === undefined ? (
        <p className="rd-calc-empty">เลือกวันแรกที่เข้าทำงาน ระบบจะแสดงวันครบ 45 / 90 / 119 / 120 วันทันที</p>
      ) : (
        <div className="rd-calc-out" aria-live="polite">
          {worked !== undefined && worked >= 1 && (
            <p className="rd-calc-now">วันนี้ทำงานมาแล้ว <b>{worked}</b> วัน{worked >= 120 ? " (ครบ 120 วันแล้ว)" : ` · เหลืออีก ${120 - worked} วันจะครบ 120 วัน`}</p>
          )}
          <ul className="rd-calc-list">
            {rows.map((row) => (
              <li key={row.day} className={row.key ? "key" : undefined}>
                <span className="rd-mono">{row.label}</span>
                <b>{show(dayN(row.day))}</b>
                <small>{row.hint}</small>
              </li>
            ))}
          </ul>
          <div className="rd-calc-notice">
            <span className="rd-mono rd-acc">ถ้าไม่ผ่านทดลองงาน</span>
            {notice ? (
              <p>
                ให้แจ้งเลิกจ้างเป็นหนังสือ <b>ภายในวัน{show(notice.by)}</b> (วันจ่ายค่าจ้าง) การเลิกจ้างจะมีผลใน<b>วัน{show(notice.effective)}</b> ซึ่งยังไม่ถึงวันที่ 120 (มาตรา 17 วรรคสอง)
              </p>
            ) : (
              <p>รอบจ่ายค่าจ้างที่เลือก ไม่มีวันจ่าย 2 รอบที่อยู่ระหว่างวันแรกถึงวันที่ 119 จึงบอกกล่าวล่วงหน้าให้มีผลก่อนวันที่ 120 ไม่ได้ ต้องจ่ายค่าจ้างแทนการบอกกล่าวล่วงหน้า (มาตรา 17/1)</p>
            )}
            <small>ถ้าแจ้งช้ากว่านี้ การเลิกจ้างจะมีผลหลังวันที่ 120 หรือถ้าให้ออกก่อนวันที่มีผล ต้องจ่ายค่าจ้างแทนการบอกกล่าวล่วงหน้า (มาตรา 17/1) · ไม่ใช้กับการเลิกจ้างเพราะทำผิดตามมาตรา 119 · ผลนี้เป็นการคำนวณตัวอย่าง กรณีจริงควรตรวจกับสัญญาจ้างและนิติกร</small>
          </div>
          <p className="rd-calc-copy rd-mono">วันเริ่มงาน {toIso(startTime)} · นับรวมวันหยุดและวันลา (มาตรา 19)</p>
        </div>
      )}
    </div>
  );
}
