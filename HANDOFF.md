# HANDOFF — เว็บไซต์ HR Solution Service

> ไฟล์นี้ให้ AI / คนที่มารับงานต่ออ่านก่อนเริ่มทุกครั้ง แล้วค่อยอ่าน `AGENTS.md`
> **27 พ.ย. 2569: โฟลเดอร์เว็บย้ายมาอยู่ `D:\00_HR_Solution_Service\04_Website\my-next-app` (เว็บคือส่วนหนึ่งของธุรกิจ) บริบทธุรกิจ/น้ำเสียง: `../../บริบทธุรกิจ_HR_Solution_Service.md`**
> อัปเดตล่าสุด: **29 พ.ย. 2569** (ขึ้น production แล้ว: สินค้าระบบรับสมัครงาน + ภาพสีจริง + ตัด 3 คลิป + เมนูพอดีจอเตี้ย) · ก่อนหน้า 28 พ.ย. 2569 (เพิ่มสินค้าระบบ E-Learning + ปุ่มเดโม) · ก่อนหน้า 25 พ.ย. 2569 (redesign 2026 ขึ้น production แล้ว · ผูก domain hr-solution-service.com แล้ว)
> จบงานแต่ละครั้ง: แก้ส่วน "สถานะ" และ "งานค้าง" ในไฟล์นี้ แล้วใส่วันที่

## 1. ภาพรวม
| หัวข้อ | ค่า |
|---|---|
| เว็บจริง | **https://www.hr-solution-service.com** (`/th`, `/en`) · เดิม hr-solution-service.vercel.app |
| Domain | `hr-solution-service.com` ซื้อที่ Hostinger 25/11/2569 (1 ปี หมดอายุ 26/11/2570 ต่อ 519 บาท/ปี) · DNS: A `@` → 216.198.79.1, CNAME `www` → df62016f88294517.vercel-dns-017.com · apex → www (308) · `NEXT_PUBLIC_SITE_URL=https://www.hr-solution-service.com` (Production) |
| โค้ด | โฟลเดอร์นี้ · GitHub `touchwich-cha/hr-solution-service` · branch หลัก `main` |
| Deploy | push `main` → Vercel production อัตโนมัติ · push branch อื่น → Preview (ต้องล็อกอิน Vercel ถึงเปิดได้) |
| Vercel | https://vercel.com/touchwichcha-1508s-projects/hr-solution-service |
| Stack | Next.js 16 (App Router, อ่าน `node_modules/next/dist/docs/` ก่อนเขียนโค้ด) · React 19 · Tailwind 4 + CSS เอง · TypeScript |
| ธุรกิจ | ขายบน Fastwork `@hrsolutionservice` · ราคา/แพ็กเกจบนเว็บต้องตรงกับ Fastwork เสมอ |
| ไฟล์ธุรกิจ | `D:\00_HR_Solution_Service\05_Fastwork_ร้าน\` (HANDOFF.md, ร่างโปรไฟล์ `profile/`) |

## 2. สถานะ (25/11/2569)
- ✅ **Redesign 2026 ขึ้น production** (merge `feat/redesign-2026` → `main`, commit `cbe102f`)
  - ธีมดำ + เหลืองทอง แนวเว็บต้นแบบ https://www.dopaminestudio.io (Awwwards) สีตาม Profile PDF ของเจ้าของ
  - ทุกหน้าใหม่: หน้าแรก, สินค้า, รายละเอียดสินค้า 9 ตัว, สื่ออบรม, เกี่ยวกับ, ติดต่อ (TH/EN)
- ✅ ราคาตรงกับ Fastwork ณ 25/11/2569 · สินค้า 8 ตัวลิงก์ไปประกาศ Fastwork ของตัวเอง (`fastworkUrl`)
- ✅ SEO: ชื่อหน้า/คำอธิบายใหม่, ProfessionalService + Service + VideoObject + FAQPage + Breadcrumb, sitemap/robots/hreflang, ภาพแชร์ `public/og.jpg`
- ✅ พร้อมย้าย domain: ตั้ง `NEXT_PUBLIC_SITE_URL` อย่างเดียว ดู `DOMAIN.md`
- ตรวจแล้ว: lint / tsc / build ผ่าน, ทุกหน้าตอบ 200 บน production, มือถือ 375px ไม่มีเลื่อนแนวนอน

## 3. งานค้าง (เรียงตามความสำคัญ)
0. ✅ **ขึ้น production 5/12/2569 (merge `a49f323`): เครื่องมือฟรี "คำนวณวันครบทดลองงาน 119 วัน" + อีเมลบริษัท contact@ บนเว็บ** · ส่ง IndexNow แล้ว · ยังไม่ได้กด Request indexing ใน Search Console (เจ้าของทำเองได้)
   - URL `/th/tools/probation-calculator` (ภาษาไทยอย่างเดียว `/en` canonical ไป `/th` แบบบทความ) · ข้อมูล/FAQ/ข้อกฎหมาย `app/tools-data.ts` · ตัวคำนวณ `components/tools/ProbationCalculator.tsx` · หน้า `components/pages/ProbationToolPage.tsx` · CSS `.rd-calc*` ท้าย `app/redesign.css`
   - กฎที่ใช้ (ตรวจกับตัวบท พ.ร.บ.คุ้มครองแรงงาน): วันที่ 1 = วันเข้างาน นับรวมวันหยุด/วันลา (ม.19) · ครบ 120 วันมีค่าชดเชย (ม.118(1)) · บอกเลิกเป็นหนังสือภายในวันจ่ายค่าจ้าง มีผลวันจ่ายถัดไป ทดลองงาน = สัญญาไม่มีกำหนดระยะเวลา (ม.17 ว.2) · ไม่บอก → ม.17/1 · จ้างเป็นช่วงๆ นับรวม (ม.20)
   - ลิงก์เข้า: แถบบนหน้า `/th/articles` + sitemap · CTA ท้ายหน้าไปสินค้า `probation` · JSON-LD WebApplication + FAQPage
   - ต่อยอดตามแผน `../SEO_แผนคำค้น_2569-12.md`: บทความ "แบบประเมินทดลองงาน 3 เดือน" + ไฟล์ฟรี ลิงก์มาที่เครื่องมือนี้
0. ✅ **ขึ้น production แล้ว 29/11/2569 (merge `feat/recruit-product` → `main`, `1451653`)**
   - 29/11/2569: กรอบภาพปก/ภาพตัวอย่าง/การ์ดสินค้าเป็น 16:9 ทั้งหมด (เดิม 4:3 ตัดขอบภาพ) · ภาพสินค้าใหม่ต้องทำเป็น 16:9 เสมอ
   - เมนูเต็มจอ: ขนาดตัวอักษรคิดจากทั้งความกว้างและความสูงจอ (`min(7vw, 9vh)`) เพราะจอโน้ตบุ๊กเตี้ยเคยล้น
   - สินค้าใหม่ `recruit-system` (ระบบรับสมัครงาน HR Solution Recruit) กลุ่มระบบอัตโนมัติ ราคา "ติดต่อสอบถาม" ไม่มีราคาเริ่มต้น (`quote: {}` แสดงติดต่อสอบถามทุกจุด ใช้ `priceLine()`) · ปุ่มเดโม `recruitDemoUrl` = https://hrss-recruit-demo.vercel.app · ภาพ `public/catalog/recruit-*.webp` ถ่ายจากเดโมโหมด demo (ข้อมูลสมมติ)
   - เอาฟิลเตอร์ขาวดำออกจากการ์ดวิดีโอและการ์ดสินค้า (ภาพสีจริงตลอด hover แค่ซูม) — เจ้าของไม่ชอบภาพเฉาที่มีสีเฉพาะตอนเอาเมาส์วาง
   - ตัดคลิปแนวตั้ง 3 คลิปจากหน้าสื่ออบรม (`featuredVideoIds.tall` ว่าง) ตามที่เจ้าของสั่ง: GMP420 ข้อ 2.6, ความลาดเอียงของพื้น, ทายซิภาพนี้ผิดตรงไหน · ห้ามใส่กลับ
   - เจ้าของตัดสินใจ: **ไม่โชว์ HR Ecosystem บนเว็บ** (29/11/2569)
0. ✅ **ขึ้น production แล้ว 28/11/2569 (`01b1067`)** — 2 ข้อด้านล่างนี้เสร็จแล้ว ค้างแค่ DNS ชื่อ demo (ไม่บังคับ)
0. **สินค้าใหม่ "ระบบ E-Learning สำหรับองค์กร" (`elearning-system`, 28/11/2569)** — ไม่มีบน Fastwork (เจ้าของสั่ง: ไม่ระบุราคาแพ็กเกจ "ติดต่อสอบถาม" ราคาตาม Feature/Option เริ่มต้น 9,999 บาท/ปี) · รองรับด้วยฟิลด์ `quote` + `demoUrl` ใน `FwProduct` (หน้าสินค้า/หน้ารวม/หน้าแรกแสดง "ติดต่อสอบถาม" แทนราคาแพ็กเกจ, ไม่มีปุ่ม/แถบ Fastwork) · ภาพ `public/catalog/elearning-*.webp` จากภาพหน้าจอเดโม (ข้อมูลสมมติ) · อยู่ branch เดียวกับปุ่มด้านล่าง
0. **ปุ่ม "ทดลองใช้ระบบ E-Learning ฟรี" (28/11/2569)** — branch `feat/elearning-demo-button` (ปุ่มที่ 3 ใน hero หน้าแรก → `elearningDemoUrl` ใน `app/site-data.ts` = https://hr-solution-demo.vercel.app (เจ้าของเลือกใช้ลิงก์ vercel ไปก่อน 28/11), เปิดแท็บใหม่) · merge เข้า `main` แล้ว · ถ้าจะใช้ชื่อสวยภายหลัง: เพิ่ม DNS ที่ Hostinger CNAME `demo` → `802ca0d36974bcc4.vercel-dns-017.com` (เดโมอยู่โปรเจกต์ Vercel แยก `hr-solution-demo`, ใช้ได้แล้วที่ https://hr-solution-demo.vercel.app · โค้ดเดโมอยู่ `C:\Users\touch\Desktop\Project E-Learning`)
1. **Domain** — ✅ ผูกแล้ว 25/11/2569 · ✅ เจ้าของยืนยันอีเมล Hostinger แล้ว (แจ้ง 5/12/2569)
   - Google Search Console: property แบบ Domain `hr-solution-service.com` ยืนยันด้วย TXT ใน DNS Hostinger แล้ว (บัญชี Google ของเจ้าของ) · ส่ง sitemap แล้ว Google อ่านได้ 28 หน้า · **ห้ามลบ TXT google-site-verification**
   - **ตรวจ 5/12/2569: ติด Google แล้ว** `site:hr-solution-service.com` ได้ ~38 รายการ (หน้าแรก สินค้า เกี่ยวกับ ติดต่อ บทความ ทั้ง TH/EN) ค้น "HR Solution Service สื่ออบรม 3D" ขึ้นอันดับ 1
   - อีเมล GSC 30/11/2569 "หน้าที่มีการเปลี่ยนเส้นทาง" (Page with redirect) = **ปกติ ไม่ต้องแก้** คือ URL ที่ตั้งใจ redirect: `http://`, apex → www (308), `.vercel.app` → www (308), `/` → `/th` (307) · ทุกหน้าใน sitemap ตอบ 200 + canonical ตรงตัวเอง + `index, follow` · ถ้าอีเมลแจ้งเหตุผลอื่น (เช่น 404, noindex, Soft 404, "Crawled - not indexed") ค่อยตรวจใหม่
   - Bing Webmaster Tools: import จาก GSC แล้ว (บัญชี Google maizamag.cha@gmail.com, site https://hr-solution-service.com/) · ส่ง sitemap แล้ว · IndexNow key อยู่ที่ public/a891b8299439cdf08068ef509d14b9a5.txt (ห้ามลบ)
   - **แผนคำค้น/บทความถัดไป: `../SEO_แผนคำค้น_2569-12.md`** (5/12/2569 จาก Google Autocomplete + ผลค้นหาจริง) เริ่มที่ "แบบประเมินทดลองงาน 3 เดือน" + ไฟล์ฟรี
   - บทความ (Thai) อยู่ที่ /th/articles · เพิ่มบทความที่ app/articles-data.ts (เฉพาะข้อเท็จจริงที่ตรวจกับต้นฉบับ) แล้ว sitemap อัปเดตเอง
   - ฟอนต์ self-host ด้วย fontsource (ห้ามกลับไปใช้ next/font/google เพราะ build บน Vercel เคยล้มเมื่อดึง Google Fonts ไม่ได้)
   - ยังไม่ได้: เปลี่ยนลิงก์เว็บใน YouTube/Facebook/TikTok/LINE OA/E-Book เป็นโดเมนใหม่
2. **สินค้า "ข้อสอบอบรม + เกียรติบัตร" (`training-exam`, เริ่ม ฿300)** — ไม่มีประกาศบน Fastwork แต่ยังแสดงบนเว็บ · รอเจ้าของตัดสินใจ เก็บ / ซ่อน
3. **คู่มือการใช้งาน (฿499) และไฟล์ HR สำเร็จรูป (฿250)** — ตอนนี้เป็นการ์ดลิงก์ไป Fastwork (`homeServices` ใน `app/home-data.ts`) ยังไม่มีหน้าสินค้าของตัวเอง · ภาพมีใน `05_Business/.../products/manual/out/` · ไฟล์ HR อ่านแพ็กเกจจาก Fastwork ได้แค่ 2 ตัว (250 / 599) ต้องเช็คก่อน
4. **คู่มือ Premium** บน Fastwork = 2,900 แต่บันทึกเก่าบอกเจ้าของตั้ง 2,990 → ถามเจ้าของ
5. ล้างโค้ดเก่าที่ไม่ใช้แล้ว (ทำเมื่อว่าง): `components/shared/*` หลายตัว (HeroVideo, SystemsSection, ProductGroups, FastworkNote, CallToAction, PageIntro, ProcessSteps ฯลฯ) และ CSS เดิมใน `app/globals.css` · แพ็กเกจ `@fontsource-variable/*` ใน package.json ไม่ได้ใช้แล้ว
6. ลบโฟลเดอร์/ไฟล์ขยะใน repo ที่ไม่เกี่ยว (`SCG/`, `stitch_reference_temp/`, zip) — ถามเจ้าของก่อน

## 4. กติกาจากเจ้าของ (ห้ามฝ่า)
- **ห้ามใช้รูปถ่ายเจ้าของ** บนเว็บ (สั่ง 25/11/2569)
- **ห้ามใช้ตัวเลขลดการลาออก** (QC 70% / ปวช.-ปวส. 50% / ตอบคอมเมนต์ 70%) ในทุกช่องทาง
- ใช้ตัวเลขจริงที่ตรวจได้เท่านั้น: 17 ปีในโรงงาน · Senior HR Manager 15+ ปี · องค์กร 1,000+ คน · ระบบที่ใช้จริง 15+ · วิทยากร GMP / ISO 9001/14001/45001 · n8n Certified
- ไม่ระบุชื่อนายจ้าง · ภาพระบบภายในต้องเป็นภาพจำลอง ไม่ใช่หน้าจอจริงที่มีข้อมูลบริษัท
- ช่องทางติดต่อที่โชว์: อีเมล `contact@hr-solution-service.com` (อีเมลบริษัท ตั้ง 5/12/2569 ส่งต่อเข้า touchwich.cha@gmail.com ดู `../../11_Email_บริษัท/HANDOFF.md`) + QR LINE (`public/line-qr.jpg`) + โทร
- LINE OA ID = `@575eylss` (LINE bot ของเจ้าของ) · `public/line-qr.jpg` = **QR ตัวจริงที่ LINE ออกให้ (มีโลโก้ LINE กลาง)** คัดจาก `05_Fastwork_ร้าน/ebook/v2/img/line_qr.jpg` เจ้าของยืนยัน 5/12/2569 · ใช้ไฟล์เดียวกันทั้งเว็บและ Portfolio
- โลโก้หัว/ท้ายเว็บ (`.rd-logo img`) วางบนวงกลมขาว + ขอบทอง เพราะโลโก้สีกรมท่าจมกับพื้นดำ (เจ้าของทัก 5/12/2569) ห้ามเอาพื้นขาวออก
- ไม่ใส่ช่อง YouTube "นิทานแสนสุข" บนเว็บธุรกิจ
- เปลี่ยนราคา = แก้ที่ `app/catalog-data.ts` และบน Fastwork พร้อมกัน
- ขึ้น production (push `main`) ต้องได้คำยืนยันจากเจ้าของก่อน · ทำงานบน branch แล้วส่ง Preview ให้ดู

## 5. แผนที่โค้ด (redesign 2026)
| ต้องการแก้ | ไฟล์ |
|---|---|
| ข้อความหน้าแรก (hero, ผลงาน 6 คลิป, บริการ, ขั้นตอน, ตัวเลข, ห้องระบบ 16 ระบบ, FAQ, CTA) | `app/home-data.ts` |
| สินค้า ราคา แพ็กเกจ ลิงก์ Fastwork | `app/catalog-data.ts` |
| ชื่อหน้า/คำอธิบาย SEO, ช่องทาง, ที่อยู่เว็บ, วันเผยแพร่คลิป (`videoPublished`), วันที่ sitemap (`siteUpdated`) | `app/site-data.ts` |
| สไตล์ใหม่ทั้งหมด (prefix `rd-`) + map สีเก่าเป็นธีมมืด | `app/redesign.css` (โหลดหลัง `globals.css`) |
| ฟอนต์ (Anuphan / IBM Plex Sans Thai / JetBrains Mono ผ่าน `next/font`) + JSON-LD ธุรกิจ | `app/[locale]/layout.tsx` |
| เมนู / ส่วนหัว / ส่วนท้าย / ปุ่ม LINE ลอย / เคอร์เซอร์ | `components/layout/Shell.tsx` |
| หน้าต่างๆ | `components/pages/*Page.tsx` |
| ส่วนที่ต้องโต้ตอบ (กล่อง 3D, กรองผลงาน + video modal, ขั้นตอน sticky, นับตัวเลข, ห้องระบบ, VideoGrid) | `components/home/HomeClient.tsx` |
| บล็อกใช้ร่วม (หัวหน้า RdIntro, แถบ Fastwork, CTA ท้ายหน้า) | `components/rd/Blocks.tsx` |
| redirect URL เก่า | `next.config.ts` |
| SEO helper (breadcrumb, Service JSON-LD) / sitemap / robots | `app/seo.ts`, `app/sitemap.ts`, `app/robots.ts` |

ต้นแบบดีไซน์ (HTML นิ่ง): `D:\00_HR_Solution_Service\05_Fastwork_ร้าน\web_mockup\home.html`

## 6. คำสั่ง
```powershell
npm run lint
npx tsc --noEmit -p .
npm run build
npx next start -p 3417   # ดูผลหลัง build ที่ http://localhost:3417/th
```
- เพิ่มคลิปผลงานหน้าแรก: ใส่ใน `homeWork.cases` (`app/home-data.ts`) + วันเผยแพร่ใน `videoPublished` (อ่าน `publishDate` จากหน้า YouTube ห้ามเดา)
- ภาพแชร์ `public/og.jpg` สร้างจาก HTML ด้วย Playwright + Edge (ฟอนต์ไทยต้องใช้ browser render; PIL บนเครื่องนี้วางสระ/วรรณยุกต์ไทยผิด)

## 7. ประวัติ
| วันที่ | งาน | commit |
|---|---|---|
| 25/11/2569 | Redesign หน้าแรก + shell + ธีมดำทอง | `acfb68e` |
| 28/11/2569 | สินค้าใหม่ ระบบ E-Learning (ติดต่อสอบถาม เริ่ม 9,999/ปี) + ปุ่มทดลองเดโมหน้าแรก | `01b1067` |
| 25/11/2569 | หน้าย่อยทั้งหมดสไตล์ใหม่ | `1f1e1c4` |
| 25/11/2569 | SEO + เตรียม domain + og.jpg | `e75b273` |
| 25/11/2569 | Merge ขึ้น production | `cbe102f` |
| 25/11/2569 | ผูก domain hr-solution-service.com + ตั้ง NEXT_PUBLIC_SITE_URL · .vercel.app และ apex redirect 308 → www | (ตั้งค่าใน Hostinger/Vercel) |
| 25/11/2569 | Google Search Console ยืนยันโดเมน + ส่ง sitemap (28 หน้า) | – |
| 29/11/2569 | สินค้าระบบรับสมัครงาน + ภาพสีจริง + ตัด 3 คลิป (branch `feat/recruit-product`) | (ดู git log) |
| 28/11/2569 | แก้ VideoObject `uploadDate` ให้มีเขตเวลา (+07:00) ตามที่ Search Console แจ้ง ใช้ `videoUploadDate()` ใน site-data.ts | (ดู git log) |
| 30/11/2569 | เปลี่ยน QR LINE เป็น `@575eylss` (QR สร้างเองจากลิงก์เพิ่มเพื่อน) | (ดู git log) |
