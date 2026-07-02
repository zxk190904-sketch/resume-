import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Camera,
  Clapperboard,
  Mail,
  MapPin,
  MonitorPlay,
  Phone,
  Play,
  Sparkles,
  WandSparkles,
} from "lucide-react";
import BorderGlow from "./BorderGlow";
import "./styles.css";

gsap.registerPlugin(ScrollTrigger);

const metrics = [
  {
    value: "4+",
    label: "实战经验",
    description:
      "从天津传媒短视频账号起步，先后进入体育赛事视觉、地产营销影像、李宁商业 TVC 与门店动态海报项目，覆盖拍摄、剪辑、调色、AE 包装到 AI 辅助交付。",
    tags: ["短视频爆款剪辑", "品牌广告后期", "地产营销视频"],
  },
];

const projects = [
  {
    title: "李宁 TVC 后期",
    role: "动效设计 / AE 视觉合成",
    tag: "Brand TVC",
    video: "/videos/lining-tvc.mp4",
    previewVideo: "/previews/lining-tvc-preview.mp4",
    poster: "/posters/lining-tvc.jpg",
    videos: [
      { title: "李宁TVC后期", src: "/videos/lining-tvc.mp4" },
      { title: "李宁星旋翼书包TVC", src: "/videos/lining-bag.mp4" },
      { title: "25Q4TVC", src: "/videos/lining-25q4-tvc.mp4" },
    ],
    summary:
      "参与商业 TVC 成片制作，独立负责全片 AE 后期动效与视觉合成，完成产品流线光效、动态字幕、图形转场与粒子氛围特效。",
  },
  {
    title: "地产楼盘全系列营销短片",
    role: "拍摄剪辑负责人",
    tag: "Real Estate Film",
    video: "/videos/realestate-yunjingtai-mg.mp4",
    previewVideo: "/previews/realestate-yunjingtai-mg-preview.mp4",
    poster: "/posters/realestate-yunjingtai-mg.jpg",
    videos: [
      { title: "云璟台MG动画", src: "/videos/realestate-yunjingtai-mg.mp4" },
      { title: "林语上院", src: "/videos/realestate-linyu-shangyuan.mp4" },
      { title: "中国铁建-林语上院", src: "/videos/realestate-crcc-linyu-shangyuan.mp4" },
      { title: "云璟台地库后期", src: "/videos/realestate-yunjingtai-garage.mp4" },
      { title: "和颂封顶", src: "/videos/realestate-hesong-fengding.mp4" },
    ],
    summary:
      "长期服务中国铁建林语上院、西山国际城、和颂云笙、鸿坤云璟台，覆盖航拍实景、样板间、开盘活动、剪辑调色与动态包装。",
  },
  {
    title: "李宁全季度潮流动态海报",
    role: "动效设计 / 门店大屏物料",
    tag: "Motion Poster",
    video: "/videos/poster-26q3-zhui-guang.mp4",
    previewVideo: "/previews/poster-26q3-zhui-guang-preview.mp4",
    poster: "/posters/poster-26q3-zhui-guang.jpg",
    videos: [
      { title: "26Q3 一波段 追光 横版", src: "/videos/poster-26q3-zhui-guang.mp4" },
      { title: "26Q2 骄阳 鞋墙", src: "/videos/poster-26q2-jiao-yang.mp4" },
      { title: "26Q1 CNY 鞋墙", src: "/videos/poster-26q1-cny.mp4" },
      { title: "25Q4 怒放 主推墙", src: "/videos/poster-25q4-nu-fang.mp4" },
    ],
    summary:
      "承接全季度动态海报动效工作，输出多尺寸适配物料，落地全国 2000+ 线下门店背景墙与电子屏。",
  },
];

const strengths = [
  {
    icon: Camera,
    title: "商业拍摄与现场执行",
    text: "熟悉场地布光、机位把控、素材整理与品牌现场协作，能在高强度营销节点中稳定交付。",
  },
  {
    icon: Clapperboard,
    title: "剪辑调色与叙事节奏",
    text: "覆盖短视频、赛事集锦、产品宣传片、售楼处长片等类型，适配抖音、视频号、B 站与线下大屏。",
  },
  {
    icon: MonitorPlay,
    title: "AE 包装与品牌动效",
    text: "擅长二维 MG、图形转场、字幕包装、光影循环、TVC 后期合成与门店动态海报系统化输出。",
  },
  {
    icon: WandSparkles,
    title: "AI 影视生产工作流",
    text: "将 AI 脚本、智能配音、扩图修复、自动分镜、补帧和批量字幕融入制作流程，提升多项目并行效率。",
  },
];

const timeline = [
  {
    time: "2024.03 - 至今",
    company: "张家口灵风广告传播有限公司",
    title: "摄影师 / 剪辑师 / 动效设计师",
  },
  {
    time: "2023.05 - 2024.03",
    company: "张家口启航博文体育发展有限公司",
    title: "拍摄剪辑师 / 平面设计师",
  },
  {
    time: "2022.10 - 2023.04",
    company: "天津春江数字传媒科技有限公司",
    title: "剪辑包装师",
  },
];

function LazyProjectVideo({ src, poster, title }) {
  const wrapRef = useRef(null);
  const videoRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const element = wrapRef.current;
    if (!element) return undefined;

    if (!("IntersectionObserver" in window)) {
      setShouldLoad(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "520px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldLoad || !videoRef.current) return;
    videoRef.current.play().catch(() => {});
  }, [shouldLoad]);

  return (
    <div className="project-video-shell" ref={wrapRef}>
      {poster ? <img className="project-poster" src={poster} alt="" loading="lazy" /> : null}
      <video
        ref={videoRef}
        className={`project-video${isReady ? " is-loaded" : ""}`}
        src={shouldLoad ? src : undefined}
        poster={poster}
        muted
        loop
        playsInline
        autoPlay
        preload="none"
        aria-label={title}
        onCanPlay={() => setIsReady(true)}
      />
    </div>
  );
}

function App() {
  const appRef = useRef(null);
  const [activeProject, setActiveProject] = useState(null);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);

  useLayoutEffect(() => {
    const root = appRef.current;
    if (!root) return undefined;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      root.classList.add("motion-ready");
      return undefined;
    }

    const ctx = gsap.context(() => {
      root.classList.add("motion-ready");

      const opening = gsap.timeline({ defaults: { ease: "power4.out" } });
      opening
        .fromTo(".opening-curtain", { yPercent: 0 }, { yPercent: -105, duration: 1.55, ease: "expo.inOut", delay: 0.12 })
        .fromTo(".navbar", { y: -38, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.1 }, "-=0.86")
        .fromTo(".hero-video", { scale: 1.14, filter: "blur(8px) saturate(0.72) brightness(0.46)" }, { scale: 1.02, filter: "blur(1.2px) saturate(0.98) brightness(0.78)", duration: 2.25 }, "-=1.12")
        .fromTo(".hero .eyebrow", { yPercent: 130, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1.0 }, "-=1.42")
        .fromTo(".hero-title-main", { yPercent: 112, scaleX: 0.72, autoAlpha: 0 }, { yPercent: 0, scaleX: 1, autoAlpha: 1, duration: 1.35, transformOrigin: "left center" }, "-=0.72")
        .fromTo(".hero-title-sub", { yPercent: 112, scaleX: 1.36, autoAlpha: 0 }, { yPercent: 0, scaleX: 1, autoAlpha: 1, duration: 1.18, transformOrigin: "left center" }, "-=0.92")
        .fromTo(".hero-aside", { clipPath: "inset(0 0 100% 0)", y: 42, autoAlpha: 0 }, { clipPath: "inset(0 0 0% 0)", y: 0, autoAlpha: 1, duration: 1.1 }, "-=0.74")
        .fromTo(".hero-actions a", { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.1, duration: 0.72 }, "-=0.48");

      gsap.to(".hero-video", {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
      });

      gsap.utils.toArray(".section, .contact-section").forEach((section) => {
        const kicker = section.querySelector(".section-kicker");
        const heading = section.querySelector(".section-heading h2, .about-copy h2, .contact-content h2");
        const cards = section.querySelectorAll(".border-glow-card, .strength-card, .metric, .contact-actions, .footer-meta");
        const media = section.querySelectorAll(".project-media");

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 74%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
          defaults: { ease: "power4.out" },
        });

        if (kicker) timeline.fromTo(kicker, { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.75 });
        if (heading) {
          timeline.fromTo(
            heading,
            { yPercent: 85, scaleX: 0.82, autoAlpha: 0, clipPath: "inset(0 0 100% 0)" },
            { yPercent: 0, scaleX: 1, autoAlpha: 1, clipPath: "inset(0 0 0% 0)", duration: 1.15, transformOrigin: "left center" },
            kicker ? "-=0.28" : 0,
          );
        }
        if (media.length) {
          timeline.fromTo(
            media,
            { clipPath: "inset(0 0 100% 0)", scale: 1.08 },
            { clipPath: "inset(0 0 0% 0)", scale: 1, duration: 1.15, stagger: 0.16 },
            "-=0.46",
          );
        }
        if (cards.length) {
          timeline.fromTo(
            cards,
            { y: 86, autoAlpha: 0, rotateX: -8, transformPerspective: 900 },
            { y: 0, autoAlpha: 1, rotateX: 0, duration: 1.05, stagger: 0.13 },
            "-=0.72",
          );
        }
      });

      gsap.utils.toArray(".project-video").forEach((video) => {
        gsap.fromTo(
          video,
          { yPercent: -7, scale: 1.08 },
          {
            yPercent: 7,
            scale: 1.04,
            ease: "none",
            scrollTrigger: {
              trigger: video.closest(".project-card"),
              start: "top bottom",
              end: "bottom top",
              scrub: 1.4,
            },
          },
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <main className="site-shell" ref={appRef}>
      <div className="opening-curtain" aria-hidden="true">
        <span>ZXK</span>
      </div>
      <header className="navbar">
        <a className="brand" href="#hero" aria-label="回到首页">
          ZXK
        </a>
        <nav>
          <a href="#experience">经历</a>
          <a href="#projects">项目</a>
          <a href="#strengths">优势</a>
          <a href="#contact">联系</a>
        </nav>
        <a className="nav-cta" href="mailto:461368662@qq.com">
          联系合作 <ArrowUpRight size={16} />
        </a>
      </header>

      <section id="hero" className="hero">
        <div className="video-stage" aria-hidden="true">
          <video
            className="hero-video"
            src="/videos/hero-background.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
          <div className="frosted-glass" />
        </div>
        <div className="container hero-content">
          <div className="hero-grid">
            <div>
              <p className="eyebrow">Commercial Film / Motion Design / AI Workflow</p>
              <h1>
                <span className="hero-title-line">
                  <span className="hero-title-main">郑岫昆</span>
                </span>
                <span className="hero-title-line">
                  <span className="hero-title-sub">Visual Motion Portfolio</span>
                </span>
              </h1>
            </div>
            <div className="hero-aside">
              <p>
                商业拍摄剪辑师、影视后期包装师、品牌视频动效设计师。用镜头、剪辑、AE 动效与 AI 影视流程，为品牌内容建立更有质感的视觉表达。
              </p>
              <div className="hero-actions">
                <a className="primary-btn" href="#projects">
                  查看项目 <Play size={17} fill="currentColor" />
                </a>
                <a className="ghost-btn" href="mailto:461368662@qq.com">
                  联系我 <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="section about-section">
        <div className="container about-grid no-portrait">
          <div className="about-copy">
            <p className="section-kicker">Profile</p>
            <h2>从实拍到后期包装，覆盖品牌视频完整制作链路。</h2>
            <p>
              曾深耕短视频、体育品牌视觉、商业广告与地产营销视频板块，熟练使用 PR、AE、达芬奇、PS、Illustrator，能独立完成拍摄、剪辑、调色、二维 MG、TVC 动效与线下大屏视觉包装。
            </p>
            <div className="contact-strip">
              <span>
                <Phone size={16} /> 15320017303
              </span>
              <span>
                <Mail size={16} /> 461368662@qq.com
              </span>
              <span>
                <MapPin size={16} /> 天津
              </span>
            </div>
            <div className="metrics">
              {metrics.map((item) => (
                <div className="metric" key={item.label}>
                  <div className="metric-main">
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </div>
                  <div className="metric-detail">
                    <p>{item.description}</p>
                    <div className="metric-tags">
                      {item.tags.map((tag) => (
                        <em key={tag}>{tag}</em>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <BorderGlow className="about-panel" animated>
            <span>Current Focus</span>
            <h3>品牌商业视频、地产营销影像、线下大屏动态视觉</h3>
            <p>
              以实拍质感为基础，用剪辑节奏和动效系统统一品牌表达；结合 AI 工作流处理脚本、分镜、修复、补帧和多尺寸适配，让内容生产更快进入可投放状态。
            </p>
          </BorderGlow>
        </div>

        <div className="container timeline">
          {timeline.map((item) => (
            <BorderGlow className="timeline-card" key={item.company}>
              <span>{item.time}</span>
              <h3>{item.company}</h3>
              <p>{item.title}</p>
            </BorderGlow>
          ))}
        </div>
      </section>

      <section id="projects" className="section projects-section">
        <div className="container section-heading">
          <p className="section-kicker">Selected Work</p>
          <h2>精选项目</h2>
        </div>
        <div className="container project-grid">
          {projects.map((project, index) => (
            <BorderGlow className="project-card" key={project.title}>
              <div className="project-media">
                {project.previewVideo ? (
                  <LazyProjectVideo src={project.previewVideo} poster={project.poster} title={project.title} />
                ) : null}
                <span>{project.tag}</span>
                <button
                  aria-label={`播放 ${project.title}`}
                  onClick={() => {
                    if (!project.video) return;
                    setActiveVideoIndex(0);
                    setActiveProject(project);
                  }}
                  disabled={!project.video}
                >
                  <Play size={22} fill="currentColor" />
                </button>
                {!project.previewVideo ? <div className={`media-pulse media-${index + 1}`} /> : null}
              </div>
              <div className="project-body">
                <p>{project.role}</p>
                <h3>{project.title}</h3>
                <span>{project.summary}</span>
              </div>
            </BorderGlow>
          ))}
        </div>
      </section>

      <section id="strengths" className="section strengths-section">
        <div className="container section-heading">
          <p className="section-kicker">Capabilities</p>
          <h2>个人优势</h2>
        </div>
        <div className="container strengths-grid">
          {strengths.map(({ icon: Icon, title, text }) => (
            <article className="strength-card" key={title}>
              <Icon size={25} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="contact-backdrop" aria-hidden="true" />
        <div className="container contact-content">
          <p className="section-kicker">Contact</p>
          <h2>让下一支品牌视频，更锋利、更克制、更有记忆点。</h2>
          <div className="contact-actions">
            <a className="primary-btn" href="mailto:461368662@qq.com">
              <Mail size={18} /> 发送邮件
            </a>
            <a className="ghost-btn" href="tel:15320017303">
              <Phone size={18} /> 电话沟通
            </a>
          </div>
          <div className="footer-meta">
            <span>郑岫昆</span>
            <span>商业拍摄剪辑 / 影视后期包装 / 品牌视频动效</span>
            <span>
              <Sparkles size={15} /> AI-assisted visual workflow
            </span>
          </div>
        </div>
      </section>

      {activeProject ? (
        <div className="video-modal" role="dialog" aria-modal="true" aria-label={activeProject.title}>
          <button className="video-modal-close" onClick={() => setActiveProject(null)}>
            关闭
          </button>
          <div className="video-modal-inner">
            <video
              key={(activeProject.videos?.[activeVideoIndex]?.src) || activeProject.video}
              src={(activeProject.videos?.[activeVideoIndex]?.src) || activeProject.video}
              controls
              autoPlay
              playsInline
            />
            <div className="video-modal-caption">
              <div>
                <span>{activeProject.role}</span>
                <h3>{activeProject.videos?.[activeVideoIndex]?.title || activeProject.title}</h3>
              </div>
              {activeProject.videos?.length > 1 ? (
                <div className="video-switcher">
                  {activeProject.videos.map((video, index) => (
                    <button
                      className={index === activeVideoIndex ? "is-active" : ""}
                      key={video.src}
                      onClick={() => setActiveVideoIndex(index)}
                    >
                      {video.title}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
