import Image from "next/image";
import { Cairo, JetBrains_Mono } from "next/font/google";
import CopyButton from "./CopyButton";
import styles from "./prompts.module.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "700", "900"],
  variable: "--font-cairo",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-mono",
});

export const metadata = {
  title: "أهم 10 برومبتات لتوليد الصور",
  description:
    "10 برومبتات جاهزة لتوليد الصور، 5 للدراسة و5 لحسابات إنستا. اضغط نسخ وجرّب.",
};

const study = [
  {
    name: "/mindmap",
    desc: "خريطة ذهنية بتلخصلك أي مادة بفروع وألوان.",
    prompt:
      "Clean mind map of [TOPIC], central idea in the middle, 6 main branches with short keywords, color-coded, simple icons, white background.",
  },
  {
    name: "/cheatsheet",
    desc: "ورقة ملخص بصفحة وحدة لمراجعة ما قبل الامتحان.",
    prompt:
      "One-page study cheat sheet for [TOPIC], organized sections with headings, key formulas or definitions in boxes, color highlights, A4 portrait, clean layout.",
  },
  {
    name: "/timeline",
    desc: "خط زمني للأحداث أو مراحل أي موضوع.",
    prompt:
      "Horizontal timeline of [TOPIC] with 6 to 8 key events, dates above, short labels below, consistent icons, minimal flat style.",
  },
  {
    name: "/diagram",
    desc: "رسم بيشرح كيف بتشتغل عملية أو نظام خطوة خطوة.",
    prompt:
      "Simple labeled diagram explaining how [PROCESS] works, step arrows, numbered stages, minimal flat style, high readability.",
  },
  {
    name: "/flashcards",
    desc: "بطاقات مراجعة، سؤال قدام وجواب ورا.",
    prompt:
      "Set of 6 study flashcards about [TOPIC], question on the front and short answer on the back, consistent card design, soft colors.",
  },
];

const insta = [
  {
    name: "/cover",
    desc: "غلاف كاروسيل بمساحة فاضية للعنوان.",
    prompt:
      "Eye-catching Instagram carousel cover about [TOPIC], 4:5 vertical, empty headline area in the center, high contrast, one accent color, modern design.",
  },
  {
    name: "/storybg",
    desc: "خلفية ستوري جاهزة بمكان للنص والستيكرات.",
    prompt:
      "Vertical 9:16 Instagram story background in [COLOR] tones, subtle gradient and soft shapes, large clean space in the middle for text and stickers.",
  },
  {
    name: "/avatar",
    desc: "صورة بروفايل كرتونية للحساب.",
    prompt:
      "Stylized 3D cartoon avatar portrait of [DESCRIPTION], friendly expression, soft studio light, solid background color, centered face for a circular crop.",
  },
  {
    name: "/quote",
    desc: "بوست اقتباس بسيط بتضيف عليه الكلام.",
    prompt:
      "Minimal quote post design, [COLOR] background, large centered empty space for text, subtle texture, small corner area for a username, square 1:1.",
  },
  {
    name: "/icons",
    desc: "أيقونات موحدة لأغلفة الـ Highlights.",
    prompt:
      "Set of 6 matching minimal line icons for Instagram highlight covers about [TOPICS], simple strokes in [COLOR] on a dark circle, consistent style.",
  },
];

function Section({ title, items, start }) {
  return (
    <>
      <h2 className={styles.tag}>{title}</h2>
      {items.map((item, i) => (
        <article key={item.name} className={styles.card}>
          <div className={styles.top}>
            <span className={styles.num}>{start + i}</span>
            <div>
              <h3 dir="ltr" className={styles.name}>
                {item.name}
              </h3>
              <p className={styles.desc}>{item.desc}</p>
            </div>
          </div>
          <pre dir="ltr" className={styles.code}>
            {item.prompt}
          </pre>
          <CopyButton text={item.prompt} />
        </article>
      ))}
    </>
  );
}

export default function PromptsPage() {
  return (
    <div
      dir="rtl"
      lang="ar"
      className={`${cairo.variable} ${mono.variable} ${styles.page}`}
    >
      <main className={styles.main}>
        <header className={styles.header}>
          <div className={styles.logo}>N.</div>
          <span className={styles.handle}>@dev_noor.7</span>
        </header>

        <h1 className={styles.title}>
          أهم <mark>10 برومبتات</mark> لتوليد الصور
        </h1>
        <p className={styles.sub}>
          اضغط نسخ، الصق بالـ ChatGPT، وبدّل الكلمات اللي بين [ ] بموضوعك.
        </p>

        <Section title="// للدراسة" items={study} start={1} />
        <Section title="// لحسابات إنستا" items={insta} start={6} />

        <ul className={styles.notes}>
          <li>
            الأسماء متل /mindmap اختصارات للحفظ، مو أوامر رسمية. الصق البرومبت
            الكامل.
          </li>
          <li>
            النص العربي داخل الصور المولّدة ممكن يطلع بحروف غلط، فأضف النص
            بنفسك بـ Canva.
          </li>
          <li>إذا ما التزم بالأبعاد، اطلب منه يعيدها بالمقاس.</li>
        </ul>

        <div className={styles.me}>
          <Image src="/noor-avatar.webp" alt="Noor" width={76} height={76} />
          <p>
            Noor
            <br />
            <span>@dev_noor.7 · شغل وتعلّم ومشاريع</span>
          </p>
        </div>
      </main>
    </div>
  );
}
