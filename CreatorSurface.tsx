// Surface Laptop Ultra Creator Edition case study (Sync Chair template)
// @framerSupportedLayoutWidth fixed
// @framerSupportedLayoutHeight auto
// @framerIntrinsicWidth 1440
import * as React from "react"
import { useEffect, useRef } from "react"
import { RenderTarget } from "framer"

const CSS = "\r\n.cs *{box-sizing:border-box;margin:0}\r\n.cs{width:100%;overflow-x:clip;background:#0b0b0b;color:#e8e8e8;font:17px/1.55 \"Helvetica Neue\",Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;}\r\n.cs img{display:block;width:100%;height:auto}\r\n\r\n/* hero */\r\n.cs .hero{background:#fff}\r\n.cs .hero-t{padding:22vh 24px 0 22.5vw;max-width:calc(22.5vw + 760px)}\r\n.cs .hero-t p{font-size:22px;line-height:1.45}\r\n.cs .hero-t p b{font-weight:500;color:#fff}\r\n.cs .hero-t small{display:block;margin-top:18px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#8a8a8a}\r\n\r\n/* 12-col composition grid */\r\n.cs .cmp{display:grid;grid-template-columns:repeat(12,1fr);column-gap:24px;padding:0 3vw;align-items:start}\r\n.cs .cmp\u003e*{position:relative;grid-row:1}\r\n.cs .full{grid-column:1/-1;margin:0 -3vw}\r\n.cs .cap{font-size:clamp(16px,1.5vw,22px);color:#9a9a9a;padding-top:14px;max-width:34ch}\r\n.cs .cap.sm{font-size:13px;color:#8a8a8a;letter-spacing:.02em}\r\n.cs .over{z-index:2}\r\n\r\n/* chapter titles */\r\n.cs .ch{display:grid;grid-template-columns:repeat(12,1fr);column-gap:24px;padding:24vh 3vw 10vh;align-items:start}\r\n.cs .ch .n{grid-column:1/3;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:#8a8a8a;padding-top:1.4em}\r\n.cs .ch h2{grid-column:3/10;font-size:clamp(44px,6.4vw,112px);font-weight:500;letter-spacing:-.04em;line-height:.95}\r\n.cs .ch p{grid-column:3/8;font-size:clamp(17px,1.4vw,21px);line-height:1.5;margin-top:4vh;max-width:36ch;color:#bdbdbd}\r\n\r\n.cs .intro{padding:20vh 3vw 16vh;display:grid;grid-template-columns:repeat(12,1fr);column-gap:24px}\r\n.cs .intro .big{grid-column:3/11;grid-row:1;font-size:clamp(30px,3.6vw,58px);line-height:1.12;letter-spacing:-.025em;font-weight:500}\r\n.cs .intro .meta{grid-column:1/3;grid-row:1/3;font-size:12px;color:#9a9a9a;line-height:1.7;padding-top:10px;padding-right:12px}\r\n.cs .intro .meta b{display:block;color:#fff;font-weight:500;margin-top:12px}\r\n.cs .intro .meta b:first-child{margin-top:0}\r\n.cs .intro .sub{grid-column:3/8;font-size:clamp(18px,1.6vw,24px);margin-top:8vh;max-width:36ch;color:#bdbdbd}\r\n\r\n.cs .finale{position:relative;margin-top:24vh;overflow:hidden}\r\n.cs .finale h2{position:relative;margin:0 0 8vh;padding:0 4vw;font-size:clamp(48px,7.5vw,128px);font-weight:500;letter-spacing:-.045em;line-height:.92;color:#fff}\r\n\r\n.cs .credits{display:grid;grid-template-columns:repeat(12,1fr);column-gap:24px;padding:16vh 3vw 6vh;font-size:14px;color:#9a9a9a}\r\n.cs .credits div{grid-column:span 3}\r\n.cs .credits b{display:block;color:#fff;font-weight:500;margin-bottom:4px}\r\n.cs .foot{padding:10vh 3vw 6vh;font-size:12px;color:#6a6a6a}\r\n\r\n/* motion */\r\n.cs .rv{opacity:0;transform:translateY(80px);transition:opacity 1.2s cubic-bezier(.2,.7,.2,1),transform 1.4s cubic-bezier(.2,.7,.2,1)}\r\n.cs .rv.in{opacity:1;transform:none}\r\n.cs .wipe{clip-path:inset(12% 0 12% 0);transition:clip-path 1.6s cubic-bezier(.7,0,.2,1)}\r\n.cs .wipe.in{clip-path:inset(0 0 0 0)}\r\n.cs .wipe img{transform:scale(1.15);transition:transform 2.4s cubic-bezier(.2,.7,.2,1)}\r\n.cs .wipe.in img{transform:scale(1)}\r\n.cs [data-p]{will-change:transform}\r\n\r\n@media(max-width:820px){\r\n .cs .cmp,.cs .ch,.cs .intro,.cs .credits{grid-template-columns:1fr;column-gap:0}\r\n .cs .cmp\u003e*,.cs .ch\u003e*,.cs .intro\u003e*,.cs .credits div{grid-column:1/-1!important;grid-row:auto!important;margin-top:0!important}\r\n .cs .cmp\u003e*{margin-bottom:12px}\r\n .cs .hero-t{padding-left:24px}\r\n}\r\n"

const HTML = "\u003csection class=\"hero\"\u003e\u003cimg src=\"https://cdn.jsdelivr.net/gh/stevenhedesign/creator-surface-assets@d2db119b289c6686cfcf19b45382480895abbf5c/img/c01.jpg\" alt=\"Surface Laptop Ultra Creator Edition\"\u003e\u003c/section\u003e\r\n\u003cdiv class=\"hero-t rv\"\u003e\u003cp\u003e\u003cb\u003eSurface Laptop Ultra Creator Edition\u003c/b\u003e strips away polished refinement and lets the engineering speak for itself.\u003c/p\u003e\u003csmall\u003eLaptop · 2026\u003c/small\u003e\u003c/div\u003e\r\n\r\n\u003csection class=\"intro\"\u003e\r\n\u003cp class=\"big rv\"\u003eHonesty in Material. Honesty in Performance.\u003c/p\u003e\r\n\u003cdiv class=\"meta rv\"\u003e\u003cb\u003eProduct\u003c/b\u003eSurface Laptop Ultra Creator Edition\u003cb\u003eYear\u003c/b\u003e2026\u003cb\u003eRole\u003c/b\u003eSenior Industrial Designer (Contract)\u003c/div\u003e\r\n\u003cp class=\"sub rv\"\u003eWhat if we stripped away the polished refinement of modern laptops and let the engineering speak for itself?\u003c/p\u003e\r\n\u003c/section\u003e\r\n\r\n\u003cdiv class=\"cmp\"\u003e\r\n \u003cdiv class=\"rv\" style=\"grid-column:1/6\"\u003e\u003cimg src=\"https://cdn.jsdelivr.net/gh/stevenhedesign/creator-surface-assets@d2db119b289c6686cfcf19b45382480895abbf5c/img/c08.jpg\" alt=\"\"\u003e\u003c/div\u003e\r\n \u003cdiv class=\"rv over\" style=\"grid-column:6/13;margin-top:26vh\"\u003e\u003cimg src=\"https://cdn.jsdelivr.net/gh/stevenhedesign/creator-surface-assets@d2db119b289c6686cfcf19b45382480895abbf5c/img/c10.jpg\" alt=\"\"\u003e\u003cp class=\"cap sm\"\u003eRaw materials. Visible technology.\u003c/p\u003e\u003c/div\u003e\r\n\u003c/div\u003e\r\n\r\n\u003csection class=\"ch\"\u003e\u003cspan class=\"n rv\"\u003e01 — Material\u003c/span\u003e\u003ch2 class=\"rv\"\u003eRaw,\u003cbr\u003enot refined.\u003c/h2\u003e\r\n\u003cp class=\"rv\"\u003eRandomized brushed aluminum replaces the usual flawless finish. Every lid carries its own pattern.\u003c/p\u003e\u003c/section\u003e\r\n\u003cdiv class=\"cmp\"\u003e\r\n \u003cdiv class=\"full wipe\"\u003e\u003cimg src=\"https://cdn.jsdelivr.net/gh/stevenhedesign/creator-surface-assets@d2db119b289c6686cfcf19b45382480895abbf5c/img/c11.jpg\" alt=\"\"\u003e\u003c/div\u003e\r\n\u003c/div\u003e\r\n\u003cdiv class=\"cmp\" style=\"margin-top:14vh\"\u003e\r\n \u003cdiv class=\"rv\" style=\"grid-column:2/12\"\u003e\u003cimg src=\"https://cdn.jsdelivr.net/gh/stevenhedesign/creator-surface-assets@d2db119b289c6686cfcf19b45382480895abbf5c/img/p01.jpg\" alt=\"\"\u003e\u003cp class=\"cap sm\"\u003eFive brushing patterns, side by side.\u003c/p\u003e\u003c/div\u003e\r\n \u003cdiv class=\"rv\" style=\"grid-column:3/11;grid-row:2;margin-top:14vh\"\u003e\u003cimg src=\"https://cdn.jsdelivr.net/gh/stevenhedesign/creator-surface-assets@d2db119b289c6686cfcf19b45382480895abbf5c/img/c06.jpg\" alt=\"\"\u003e\u003cp class=\"cap\"\u003eBrushed in every direction.\u003c/p\u003e\u003c/div\u003e\r\n\u003c/div\u003e\r\n\r\r\n\u003csection class=\"finale\"\u003e\u003ch2 class=\"rv\"\u003ePerformance\u003cbr\u003eyou can see.\u003c/h2\u003e\u003cimg src=\"https://cdn.jsdelivr.net/gh/stevenhedesign/creator-surface-assets@d2db119b289c6686cfcf19b45382480895abbf5c/img/c03.jpg\" alt=\"\"\u003e\u003c/section\u003e\r\n\r\n\u003csection class=\"ch\"\u003e\u003cspan class=\"n rv\"\u003e02 — Keys\u003c/span\u003e\u003ch2 class=\"rv\"\u003eSee-through\u003cbr\u003ekeys.\u003c/h2\u003e\r\n\u003cp class=\"rv\"\u003eTranslucent keycaps let light, and the structure beneath, show through.\u003c/p\u003e\u003c/section\u003e\r\n\u003cdiv class=\"cmp\"\u003e\r\n \u003cdiv class=\"rv\" style=\"grid-column:1/9\"\u003e\u003cimg src=\"https://cdn.jsdelivr.net/gh/stevenhedesign/creator-surface-assets@d2db119b289c6686cfcf19b45382480895abbf5c/img/c04.jpg\" alt=\"\"\u003e\u003c/div\u003e\r\n \u003cdiv class=\"rv over\" style=\"grid-column:5/13;grid-row:2;margin-top:12vh\" data-p=\".06\"\u003e\u003cimg src=\"https://cdn.jsdelivr.net/gh/stevenhedesign/creator-surface-assets@d2db119b289c6686cfcf19b45382480895abbf5c/img/c05.jpg\" alt=\"\"\u003e\u003c/div\u003e\r\n\u003c/div\u003e\r\n\u003cdiv class=\"cmp\" style=\"margin-top:16vh\"\u003e\r\n \u003cdiv class=\"rv\" style=\"grid-column:1/8\"\u003e\u003cimg src=\"https://cdn.jsdelivr.net/gh/stevenhedesign/creator-surface-assets@d2db119b289c6686cfcf19b45382480895abbf5c/img/p03.jpg\" alt=\"\"\u003e\u003cp class=\"cap sm\"\u003eClear keycap samples on the deck.\u003c/p\u003e\u003c/div\u003e\r\n \u003cdiv class=\"rv\" style=\"grid-column:9/13;margin-top:20vh\"\u003e\u003cimg src=\"https://cdn.jsdelivr.net/gh/stevenhedesign/creator-surface-assets@d2db119b289c6686cfcf19b45382480895abbf5c/img/p04.jpg\" alt=\"\"\u003e\u003cp class=\"cap sm\"\u003eBacklight check: Enter and Shift read yellowish.\u003c/p\u003e\u003c/div\u003e\r\n\u003c/div\u003e\r\n\u003cdiv class=\"cmp\" style=\"margin-top:12vh\"\u003e\r\n \u003cdiv class=\"rv\" style=\"grid-column:3/9\"\u003e\u003cimg src=\"https://cdn.jsdelivr.net/gh/stevenhedesign/creator-surface-assets@d2db119b289c6686cfcf19b45382480895abbf5c/img/p02.jpg\" alt=\"\"\u003e\u003cp class=\"cap\"\u003eThe working keyboard on the bench.\u003c/p\u003e\u003c/div\u003e\r\n\u003c/div\u003e\r\n\r\n\u003csection class=\"ch\"\u003e\u003cspan class=\"n rv\"\u003e03 — Engineering\u003c/span\u003e\u003ch2 class=\"rv\"\u003eShow the\u003cbr\u003einside.\u003c/h2\u003e\r\n\u003cp class=\"rv\"\u003eLaser-etched internal components turn hidden engineering into a visible expression of performance.\u003c/p\u003e\u003c/section\u003e\r\n\u003cdiv class=\"cmp\"\u003e\r\n \u003cdiv class=\"full wipe\"\u003e\u003cimg src=\"https://cdn.jsdelivr.net/gh/stevenhedesign/creator-surface-assets@d2db119b289c6686cfcf19b45382480895abbf5c/img/c02.jpg\" alt=\"\"\u003e\u003c/div\u003e\r\n\u003c/div\u003e\r\n\u003cdiv class=\"cmp\" style=\"margin-top:14vh\"\u003e\r\n \u003cdiv class=\"rv\" style=\"grid-column:1/7\"\u003e\u003cimg src=\"https://cdn.jsdelivr.net/gh/stevenhedesign/creator-surface-assets@d2db119b289c6686cfcf19b45382480895abbf5c/img/c07.jpg\" alt=\"\"\u003e\u003c/div\u003e\r\n \u003cdiv class=\"rv\" style=\"grid-column:7/13;margin-top:30vh\"\u003e\u003cimg src=\"https://cdn.jsdelivr.net/gh/stevenhedesign/creator-surface-assets@d2db119b289c6686cfcf19b45382480895abbf5c/img/c09.jpg\" alt=\"\"\u003e\u003cp class=\"cap\"\u003eThe circuit, etched into the surface.\u003c/p\u003e\u003c/div\u003e\r\n\u003c/div\u003e\r\n\u003cdiv class=\"cmp\" style=\"margin-top:14vh\"\u003e\r\n \u003cdiv class=\"rv\" style=\"grid-column:1/10\"\u003e\u003cimg src=\"https://cdn.jsdelivr.net/gh/stevenhedesign/creator-surface-assets@d2db119b289c6686cfcf19b45382480895abbf5c/img/p05.jpg\" alt=\"\"\u003e\u003cp class=\"cap sm\"\u003eD-cover window experiment. It cost 25% in performance and was pushed back by the thermal team.\u003c/p\u003e\u003c/div\u003e\r\n \u003cdiv class=\"rv\" style=\"grid-column:7/13;grid-row:2;margin-top:12vh\"\u003e\u003cimg src=\"https://cdn.jsdelivr.net/gh/stevenhedesign/creator-surface-assets@d2db119b289c6686cfcf19b45382480895abbf5c/img/p06.jpg\" alt=\"\"\u003e\u003cp class=\"cap sm\"\u003eThermal test heat map.\u003c/p\u003e\u003c/div\u003e\r\n\u003c/div\u003e\r\n\r\n\u003csection class=\"ch\"\u003e\u003cspan class=\"n rv\"\u003e04 — Build\u003c/span\u003e\u003ch2 class=\"rv\"\u003eEvery part\u003cbr\u003eon the table.\u003c/h2\u003e\r\n\u003cp class=\"rv\"\u003eShell, keyboard and internals, laid out before final assembly.\u003c/p\u003e\u003c/section\u003e\r\n\u003cdiv class=\"cmp\"\u003e\r\n \u003cdiv class=\"rv\" style=\"grid-column:1/6\"\u003e\u003cimg src=\"https://cdn.jsdelivr.net/gh/stevenhedesign/creator-surface-assets@d2db119b289c6686cfcf19b45382480895abbf5c/img/p07.jpg\" alt=\"\"\u003e\u003c/div\u003e\r\n \u003cdiv class=\"rv\" style=\"grid-column:6/13;margin-top:24vh\"\u003e\u003cimg src=\"https://cdn.jsdelivr.net/gh/stevenhedesign/creator-surface-assets@d2db119b289c6686cfcf19b45382480895abbf5c/img/c12.jpg\" alt=\"\"\u003e\u003cp class=\"cap\"\u003ePrototypes, then every part laid out.\u003c/p\u003e\u003c/div\u003e\r\n\u003c/div\u003e\r\n\r\n\u003csection class=\"credits\"\u003e\r\n\u003cdiv\u003e\u003cb\u003eProduct\u003c/b\u003eSurface Laptop Ultra Creator Edition\u003c/div\u003e\r\n\u003cdiv\u003e\u003cb\u003eYear\u003c/b\u003e2026\u003c/div\u003e\r\n\u003cdiv\u003e\u003cb\u003eRole\u003c/b\u003eSenior Industrial Designer (Contract)\u003c/div\u003e\r\n\u003c/section\u003e\r\n\u003cp class=\"foot\"\u003eCopyright © 2026 - Steven He, All Rights Reserved\u003c/p\u003e\r\n"

export default function CreatorSurface(props: any) {
    const root = useRef<HTMLDivElement>(null)
    const onCanvas = RenderTarget.current() === RenderTarget.canvas
    useEffect(() => {
        const el = root.current
        if (!el) return
        const items = Array.from(el.querySelectorAll<HTMLElement>(".rv,.wipe"))
        if (onCanvas) { items.forEach((n) => n.classList.add("in")); return }
        // a centering flex parent pushes the top of a tall page out of reach; pin it to the top
        let a: HTMLElement | null = el.parentElement
        for (let i = 0; a && i < 4; i++, a = a.parentElement) {
            const d = getComputedStyle(a).display
            if (d.includes("flex") || d.includes("grid")) {
                a.style.alignItems = "flex-start"
                a.style.justifyContent = "flex-start"
                a.style.alignContent = "flex-start"
            }
        }
        // fallback for any other centering: push down until the top is reachable
        const fixTop = () => {
            let sp: HTMLElement | null = el.parentElement
            while (sp && !/(auto|scroll)/.test(getComputedStyle(sp).overflowY)) sp = sp.parentElement
            for (let k = 0; k < 30; k++) {
                const top = sp
                    ? el.getBoundingClientRect().top - sp.getBoundingClientRect().top + sp.scrollTop
                    : el.getBoundingClientRect().top + window.scrollY
                if (top >= -0.5) break
                el.style.marginTop = (parseFloat(el.style.marginTop) || 0) - top + "px"
            }
        }
        fixTop()
        window.addEventListener("resize", fixTop)
        // reveal anything already scrolled to or past, so nothing stays hidden
        const reveal = () => {
            const vh = window.innerHeight
            items.forEach((n) => { if (!n.classList.contains("in") && n.getBoundingClientRect().top < vh * 0.95) n.classList.add("in") })
        }
        const P = Array.from(el.querySelectorAll<HTMLElement>("[data-p]")).map((n) => ({
            el: n,
            t: (n.tagName === "IMG" ? n : n.querySelector("img")) as HTMLElement,
            s: +(n.dataset.p || 0),
        }))
        const mobile = window.matchMedia("(max-width:820px)")
        let tick = false
        const par = () => {
            tick = false
            reveal()
            if (mobile.matches) return
            const vh = window.innerHeight
            P.forEach(({ el, t, s }) => {
                const r = el.getBoundingClientRect()
                if (r.bottom < -200 || r.top > vh + 200 || !t) return
                t.style.transform = "translate3d(0," + ((r.top + r.height / 2 - vh / 2) * s).toFixed(1) + "px,0)"
            })
        }
        const onScroll = () => { if (!tick) { tick = true; requestAnimationFrame(par) } }
        window.addEventListener("scroll", onScroll, { passive: true, capture: true })
        window.addEventListener("resize", onScroll)
        const iv = window.setInterval(reveal, 400)
        par()
        return () => {
            window.removeEventListener("scroll", onScroll, true)
            window.removeEventListener("resize", onScroll)
            window.removeEventListener("resize", fixTop)
            window.clearInterval(iv)
        }
    }, [onCanvas])
    return (
        <div ref={root} className="cs" style={{ ...props.style, width: "100%", height: "auto", minHeight: "auto", position: "relative", alignSelf: "flex-start", flexShrink: 0 }}>
            <style>{CSS}</style>
            <div dangerouslySetInnerHTML={{ __html: HTML }} />
        </div>
    )
}