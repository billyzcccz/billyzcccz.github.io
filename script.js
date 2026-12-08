(function () {
  const PROJECTS = {
    mercury: {
      cat: "FORCE CONTROL · ROS2 HUMBLE · C++17",
      titleEn: "7-DoF Force-Controlled Grinding & Closed-Loop Compliant Control",
      titleZh: "7 自由度机械臂恒力打磨与实时闭环柔顺控制",
      meta: "Jul 2026 – Sep 2026 · Research Intern, Ningbo Institute of Digital Twin (Eastern Institute of Technology, Ningbo)",
      links: [
        { label: "Portfolio Slide 06 (PDF)", url: "assets/files/Chengzhen_Zhang_Portfolio.pdf#page=6" }
      ],
      bulletsEn: [
        "Built a 250 Hz 7-DoF constant-force grinding control stack in ROS2 Humble, MoveIt2, and ros2_control, configuring MIT five-parameter actuator outputs for real motors and direct sim-to-real switching in Isaac Sim.",
        "Implemented a two-axis covariance-scaled sequential Kalman force estimator and an outer admittance loop (Ki = 0.001) using position feedback and joint torque residuals; core modules passed 5/5 C++17 unit tests (<0.1 N error @ 10 N).",
        "Added weighted damped least-squares (WDLS, λ = 0.05) inverse kinematics to avoid joint distortion near singularities (736× Δq reduction vs. pseudoinverse IK at σ = 0.016) and integrated hand-eye calibration in deburr_system."
      ],
      bulletsZh: [
        "在 ROS2 Humble / MoveIt2 / ros2_control 下搭建 250 Hz 七自由度恒力打磨控制栈，配置 MIT 五参数电机接口并打通 Isaac Sim 仿真与实机直接切换。",
        "结合位置反馈与关节力矩残差实现两轴协方差缩放序列卡尔曼外力估计器与导纳外环（Ki = 0.001），核心模块通过 5/5 项 C++17 单元测试（10 N 下误差 <0.1 N）。",
        "引入 WDLS（λ = 0.05）阻尼逆解抑制奇异点畸变（较伪逆逆解实现 736× 关节步长收敛），并在 deburr_system 中集成手眼标定与执行工作流。"
      ],
      images: [
        { src: "assets/images/mercury_7dof_cover.png", cap: "250 Hz 7-DoF Force-Controlled Grinding Architecture & C++17 Verified Outcomes" }
      ]
    },
    carwash: {
      cat: "MECHANICAL DFM · TRACKED MOBILE ROBOT",
      titleEn: "Embodied Car-Wash Robot Tracked Redesign, DFM & Tipping Verification",
      titleZh: "具身洗车机器人双驱履带重构、DFM 量产设计与倾覆校验",
      meta: "Mar – Jun & Sep – Nov 2026 · Robotics R&D Intern & Systems Engineer, Shenzhen InnoX · Yuandong Innovation",
      links: [
        { label: "Portfolio Slide 02 (PDF)", url: "assets/files/Chengzhen_Zhang_Portfolio.pdf#page=2" }
      ],
      bulletsEn: [
        "Redesigned an early omni-caster base that jammed on wash-bay drainage grates into a dual-drive tracked chassis (400 mm platform, 354.65 mm track span) with modular maintenance shells.",
        "Integrated RDK X5, RPLIDAR-C1, stereo camera mounts, a 24V solenoid foam-water loop, and splash-protected internal drag-chain wiring onto a 1.968 m lifting column.",
        "Performed rigid-body quasistatic tipping analysis on the 42.04 kg assembly (verifying 29.5 N minimum lateral stability bound), delivered ~10k RMB DFM/BOM packages, and validated traversal in underground garage SUV trials."
      ],
      bulletsZh: [
        "针对早期全向轮底盘在洗车地沟格栅卡死的痛点，重构为双驱履带移动底盘（400 mm 平台、354.65 mm 跨距）与模块化维护外壳。",
        "在 1.968 m 升降立柱内集成 RDK X5、RPLIDAR-C1 激光雷达、双目支架、24V 电磁阀水泡回路及防溅内置拖链走线。",
        "完成 42.04 kg 满载准静态刚体防倾覆校验（最小临界侧向力 29.5 N），交付万元级样机 DFM/BOM 清单并完成地下车库实车遍历测试。"
      ],
      images: [
        { src: "assets/images/cw_lift_shell_cad.jpg", cap: "Tracked Base & Internal Drag-Chain Lift SolidWorks CAD" },
        { src: "assets/images/cw_field_garage.jpg", cap: "Underground Garage Mobile Column Prototype Trial" },
        { src: "assets/images/cw_tipping_en.jpg", cap: "42.04 kg Support Polygon & Quasistatic Tipping Margin (29.5 N min)" }
      ]
    },
    hri: {
      cat: "MULTIMODAL HRI · TEMPORAL SEQUENCE MODELING",
      titleEn: "Continuous Emotion State Estimation & Causal Temporal Gating for HRI",
      titleZh: "面向人机交互的连续情感状态估计与因果时序门控",
      meta: "Oct 2026 – Present · Lead Researcher, Shenzhen MSU-BIT University",
      links: [
        { label: "Portfolio Slide 04 (PDF)", url: "assets/files/Chengzhen_Zhang_Portfolio.pdf#page=4" }
      ],
      bulletsEn: [
        "Extracted 22-dimensional facial geometric features via YuNet, enet_b2_7, and MediaPipe FaceMesh to decouple brief facial twitches from genuine affective transitions.",
        "Formulated AdaptiveSES and MultiChannelGate temporal modules, reaching 0.0099 ID MAE on an independent 600 ID + 600 OOD holdout set (vs. 0.0193 for GRU, −48.7%) and cutting Case 009 recovery delay from 75 to 31 steps.",
        "Validated cross-dataset generalization across K-EmoCon (21 subjects) and BIRAFFE2 (102 subjects), lowering external arousal MAE from 0.688 to 0.635 while preserving zero-shot physiological signal bounds."
      ],
      bulletsZh: [
        "基于 YuNet、enet_b2_7 与 MediaPipe FaceMesh 提取 22 维面部几何特征，区分短暂微表情抖动与真实持续情感转移。",
        "设计 AdaptiveSES 与 MultiChannelGate 模块，在 600 ID + 600 OOD 独立留出集上取得 0.0099 ID MAE（较 GRU 0.0193 降低 48.7%），Case 009 恢复延迟由 75 步缩至 31 步。",
        "在 K-EmoCon（21 人）与 BIRAFFE2（102 人）完成跨库验证，误差由 0.688 降至 0.635，并严谨界定零样本生理信号边界。"
      ],
      images: [
        { src: "assets/images/hri_benchmark_en.jpg", cap: "Holdout 600+600 ID MAE (−48.7%), Case 009 Recovery (75 → 31 steps) & Cross-Dataset Transfer" }
      ]
    },
    edgeposture: {
      cat: "EDGE AI · ONNX INT8 QUANTIZATION",
      titleEn: "Edge Posture Monitoring & ONNX INT8 Quantization Root-Cause Analysis",
      titleZh: "边缘坐姿监测系统与 ONNX INT8 量化全盲根因排障",
      meta: "Mar 2025 – Oct 2025 · 9th National IC Competition: South China 1st & National 3rd Prize",
      links: [
        { label: "GitHub Repository", url: "https://github.com/billyzcccz/EdgePosture-AirBox-MaixCam" },
        { label: "Portfolio Slide 04 (PDF)", url: "assets/files/Chengzhen_Zhang_Portfolio.pdf#page=4" }
      ],
      bulletsEn: [
        "Deployed a low-power edge vision and voice feedback pipeline on MaixCAM (SG2002 dual-core MCU) and Sophgo AirBox (BM1684X TPU).",
        "Diagnosed complete 0.0% zero-detection collapse caused by full ONNX INT8 quantization; layer-by-layer error analysis isolated quantization sensitivity inside the detection-head decoder.",
        "Restored 100.0% detection recall via selective INT8/FP32 mixed quantization while reducing CPU inference latency by 49% (85.2 to 43.4 ms) across unseen views."
      ],
      bulletsZh: [
        "在 MaixCAM (SG2002) 与算能 AirBox (BM1684X TPU) 上部署低功耗边缘姿态监测与语音反馈系统（获集创赛华南一等奖、全国三等奖）。",
        "针对全模型 ONNX INT8 量化引发的 0.0% 全盲故障开展逐层算子误差溯源，定位出检测头坐标解码层的量化敏感区。",
        "采用解码层保留 FP32 的混合精度量化方案恢复 100.0% 检出召回率，并将跨视角 CPU 推理耗时降低 49%（85.2 → 43.4 ms）。"
      ],
      images: [
        { src: "assets/images/ep_hardware.jpg", cap: "MaixCAM (SG2002) Pan-Tilt Edge Hardware Prototype" },
        { src: "assets/images/ep_quant.jpg", cap: "Full INT8 Collapse (0.0%) vs. Mixed INT8/FP32 Recovery (100.0% Recall · 43.4 ms)" }
      ]
    },
    drowning: {
      cat: "COMPUTER VISION · BALLISTIC MECHATRONICS",
      titleEn: "Vision-Guided Drowning Rescue & Multi-Stage Ballistic Launch System",
      titleZh: "视觉引导岸基溺水救援与多级摩擦轮发射系统",
      meta: "Nov 2025 – Nov 2026 · Project Lead & 2nd Inventor of Patent CN 202611392309.9 (Substantive Exam OA2)",
      links: [
        { label: "Portfolio Slide 03 (PDF)", url: "assets/files/Chengzhen_Zhang_Portfolio.pdf#page=3" }
      ],
      bulletsEn: [
        "Led system architecture and hardware-software bring-up for an automated shore-based lifebuoy launcher running on an Intel NUC11PAH with OpenVINO.",
        "Replaced single-frame classification with multi-target tracking and sliding-window confidence scoring, raising drowning detection accuracy from 83.0% to 92.0% across 100 pool test videos.",
        "Implemented monocular water-plane homography with a +0.50 m body-safe landing offset and 5/8/10 m ballistic calibration, cutting mean landing error from 0.84 m to 0.34 m (−59.5%) within ~5 s response."
      ],
      bulletsZh: [
        "主导基于 Intel NUC11PAH + OpenVINO 的岸基自动救生圈发射系统架构与联调（发明专利 CN 202611392309.9 进入实审二通，第二发明人）。",
        "以多目标追踪与滑动窗口置信度积分替代单帧检测，在 100 段泳池视频上将识别准确率从 83.0% 提升至 92.0%。",
        "实现带 +0.50 m 防砸安全偏置的单目水面单应性映射与 5/8/10 m 射程标定，平均落点误差由 0.84 m 降至 0.34 m（−59.5%），响应时间约 5 s。"
      ],
      images: [
        { src: "assets/images/dr_launcher_real.jpg", cap: "Fabricated Aluminum Multi-Stage Six-Wheel Ballistic Launcher" },
        { src: "assets/images/dr_ablation_en.jpg", cap: "Water-Plane Homography (+0.50 m Safe Offset) & Pool Trial Ablations (n = 100 Videos)" }
      ]
    },
    robomaster: {
      cat: "ROBOTICS · SIM-TO-REAL · GRANTED PATENT",
      titleEn: "RoboMaster Custom Robots, CAD-to-Gazebo Sim2Real & Path Tracking",
      titleZh: "RoboMaster 四型竞赛机器人研发、Sim2Real 对齐与轨迹跟踪",
      meta: "Jan 2024 – Apr 2026 · Team Captain & Mechanical Lead · Granted Patent CN 120540325 B",
      links: [
        { label: "Portfolio Slide 05 (PDF)", url: "assets/files/Chengzhen_Zhang_Portfolio.pdf#page=5" }
      ],
      bulletsEn: [
        "Designed 4 custom competition robots in SolidWorks: swerve omnidirectional sentry with dual tilted Livox Mid-360 vibration-isolated mounts, hybrid omni-mecanum hero gimbal, and Gen I/II dart launchers.",
        "Mapped exact CAD link and sensor offsets into the team's ROS2/Gazebo Sim2Real stack (pb2025_robot_description) and led hardware-in-the-loop chassis bring-up.",
        "Co-invented a curvature-adaptive dual-PID path tracking framework (Granted Patent CN 120540325 B, Oct 17, 2025), achieving <10 cm tracking error and winning 2nd (2024) & 3rd (2026) Prizes in RMUL (featured on CCTV-2 Finance)."
      ],
      bulletsZh: [
        "作为队长兼机械负责人使用 SolidWorks 设计 4 台竞赛机器人（双倾斜 Mid-360 减振舵轮哨兵、全向英雄云台及两代飞镖架）。",
        "将物理 CAD 关节及雷达偏置精确映射至 ROS2/Gazebo URDF 仿真栈（pb2025_robot_description），完成底盘硬件在环联调。",
        "合作发明曲率自适应双 PID 路径跟踪方法（授权发明专利 CN 120540325 B），实现 <10 cm 弯道跟踪精度，获 RMUL 全国二等奖（2024）与三等奖（2026），受 CCTV-2 报道。"
      ],
      images: [
        { src: "assets/images/rm_arena_cover.jpg", cap: "RMUL Competition Arena Match Deployment" },
        { src: "assets/images/rm_4robots_cad.jpg", cap: "Four Custom SolidWorks Competition Robot Assemblies" },
        { src: "assets/images/cctv_zhang_robot.jpg", cap: "CCTV-2 Finance Feature on Undergraduate Robotics Prototyping (May 2025)" }
      ]
    },
    ct3d: {
      cat: "3D INDUSTRIAL GEOMETRY & WEARABLE HARDWARE",
      titleEn: "CT3D Part-Level 3D Mesh Pipeline & Wearable sEMG Gesture Wristband",
      titleZh: "CT3D 工业组件级三维生成流水线 & 柔性 sEMG 肌电手环",
      meta: "Jul 2025 – Feb 2026 · 2025 Tianyuan Cup National 3rd Prize (1st Author) & InnoX Re:X 120h Hackathon",
      links: [
        { label: "CT3D-PartSeg GitHub", url: "https://github.com/billyzcccz/CT3D-PartSeg" },
        { label: "Portfolio Slide 06 (PDF)", url: "assets/files/Chengzhen_Zhang_Portfolio.pdf#page=6" }
      ],
      bulletsEn: [
        "CT3D-PartSeg (First Author): Automated text-to-editable-part pipeline connecting Stable Diffusion, Hunyuan3D-2.1, Blender orthogonal rendering, and YOLOv11-seg wheel segmentation (mAP50 ~0.68, Recall ~0.80).",
        "Combined elliptical fitting with 3D ray-cast back-projection union voting in the post-processor to export separated part-level .glb meshes.",
        "Wearable sEMG Wristband (InnoX Re:X 120h Sprint): Designed a wearable wristband housing with embedded flexible FPC electrodes integrating three sEMG channels onto ESP32-S3 / ADS1115."
      ],
      bulletsZh: [
        "CT3D-PartSeg（第一完成人，2025 天元杯 AI 赛道全国三等奖）：串联 Stable Diffusion、Hunyuan3D-2.1、Blender 正交渲染与 YOLOv11-seg（mAP50 ~0.68，Recall ~0.80）。",
        "在后处理模块融合椭圆拟合与三维射线反投影并集投票，自动拆分导出可独立编辑的组件级 .glb 网格。",
        "柔性 sEMG 手势手环（深圳科创学院 Re:X 120h 极客冲刺）：设计嵌入式柔性 FPC 电极外壳，集成三通道肌电传感与 ESP32-S3 / ADS1115 采集链路。"
      ],
      images: [
        { src: "assets/images/ct3d_webui_cover.jpg", cap: "CT3D-PartSeg WebUI: Text-to-Multi-View Diffusion & Part-Level 3D GLB Export" }
      ]
    }
  };

  // Theme Toggle (Light / Dark)
  const themeToggle = document.getElementById("themeToggle");
  const iconMoon = document.getElementById("iconMoon");
  const iconSun = document.getElementById("iconSun");

  function applyTheme(dark) {
    document.documentElement.classList.toggle("dark", dark);
    if (iconMoon && iconSun) {
      iconMoon.style.display = dark ? "none" : "block";
      iconSun.style.display = dark ? "block" : "none";
    }
  }

  const savedTheme = localStorage.getItem("cz_theme");
  if (savedTheme === "dark") applyTheme(true);

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const isDark = !document.documentElement.classList.contains("dark");
      applyTheme(isDark);
      localStorage.setItem("cz_theme", isDark ? "dark" : "light");
    });
  }

  // Language Toggle (EN / 中文)
  const langBtn = document.getElementById("langToggle");
  function getLang() {
    return document.body.getAttribute("data-lang") || "en";
  }
  if (langBtn) {
    langBtn.addEventListener("click", function () {
      const next = getLang() === "en" ? "zh" : "en";
      document.body.setAttribute("data-lang", next);
      document.documentElement.setAttribute("lang", next === "en" ? "en" : "zh-CN");
      langBtn.textContent = next === "en" ? "中文" : "EN";
    });
  }

  // Category Filter Pills
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projCards = document.querySelectorAll(".proj-card");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      const f = btn.getAttribute("data-filter");
      projCards.forEach(function (card) {
        const match = f === "all" || card.getAttribute("data-cat") === f;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // Fullscreen Image Lightbox
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightboxImg");
  const lbCap = document.getElementById("lightboxCap");
  const lbClose = document.getElementById("lightboxClose");

  function openLightbox(src, cap) {
    lbImg.src = src;
    lbCap.textContent = cap || "";
    lb.classList.add("open");
  }
  function closeLightbox() {
    lb.classList.remove("open");
    lbImg.src = "";
  }
  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lb) {
    lb.addEventListener("click", function (e) {
      if (e.target === lb) closeLightbox();
    });
  }

  // Project Detail Modal (HugoBlox subpage experience)
  const pModal = document.getElementById("projectModal");
  const pClose = document.getElementById("projectModalClose");

  function openProject(key) {
    const p = PROJECTS[key];
    if (!p) return;
    const zh = getLang() === "zh";
    document.getElementById("artCat").textContent = p.cat;
    document.getElementById("artTitle").textContent = zh ? p.titleZh : p.titleEn;
    document.getElementById("artMeta").textContent = p.meta;

    const linksEl = document.getElementById("artLinks");
    linksEl.innerHTML = "";
    (p.links || []).forEach(function (l) {
      const a = document.createElement("a");
      a.className = "hb-pill";
      a.href = l.url;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = l.label + " ↗";
      linksEl.appendChild(a);
    });

    const ul = document.getElementById("artBullets");
    ul.innerHTML = "";
    (zh ? p.bulletsZh : p.bulletsEn).forEach(function (b) {
      const li = document.createElement("li");
      li.textContent = b;
      ul.appendChild(li);
    });

    const gal = document.getElementById("artGallery");
    gal.innerHTML = "";
    (p.images || []).forEach(function (im) {
      const fig = document.createElement("figure");
      fig.className = "art-fig";
      const img = document.createElement("img");
      img.src = im.src;
      img.alt = im.cap;
      img.addEventListener("click", function () { openLightbox(im.src, im.cap); });
      const cap = document.createElement("figcaption");
      cap.textContent = im.cap + " (click to zoom)";
      fig.appendChild(img);
      fig.appendChild(cap);
      gal.appendChild(fig);
    });

    pModal.classList.add("open");
  }

  function closeProject() {
    pModal.classList.remove("open");
  }

  projCards.forEach(function (card) {
    card.addEventListener("click", function () {
      openProject(card.getAttribute("data-proj"));
    });
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProject(card.getAttribute("data-proj"));
      }
    });
  });

  document.querySelectorAll("[data-open-proj]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openProject(btn.getAttribute("data-open-proj"));
    });
  });

  if (pClose) pClose.addEventListener("click", closeProject);
  if (pModal) {
    pModal.addEventListener("click", function (e) {
      if (e.target === pModal) closeProject();
    });
  }

  // Instant Search Modal (Pagefind-style)
  const SEARCH_INDEX = Object.keys(PROJECTS).map(function (k) {
    const p = PROJECTS[k];
    return {
      title: p.titleEn,
      sub: p.cat + " · " + p.meta,
      text: (p.titleEn + " " + p.titleZh + " " + p.cat + " " + p.meta + " " + p.bulletsEn.join(" ")).toLowerCase(),
      action: function () { openProject(k); }
    };
  }).concat([
    {
      title: "Granted Patent CN 120540325 B — Curvature-Adaptive Dual-PID Path Tracking",
      sub: "Patents & Research Outputs · Authorized Oct 17, 2025",
      text: "patent cn 120540325 b pid path tracking robomaster sentry",
      action: function () { location.hash = "#publications"; }
    },
    {
      title: "Education & Coursework — SMBU ECE (GPA 3.69/4.0, IELTS 7.0) & BIT Exchange",
      sub: "Programming (98), Data Science (95), NLP & LLMs (94), Machine Learning (91)",
      text: "education smbu bit gpa 3.69 ielts 7.0 coursework llm machine learning parallel",
      action: function () { location.hash = "#skills"; }
    }
  ]);

  const sModal = document.getElementById("searchModal");
  const sToggle = document.getElementById("searchToggle");
  const sInput = document.getElementById("searchInput");
  const sResults = document.getElementById("searchResults");

  function renderSearch(q) {
    const query = (q || "").trim().toLowerCase();
    sResults.innerHTML = "";
    const hits = query
      ? SEARCH_INDEX.filter(function (item) { return item.text.indexOf(query) !== -1; })
      : SEARCH_INDEX.slice(0, 6);

    if (!hits.length) {
      const empty = document.createElement("div");
      empty.style.padding = "16px";
      empty.style.color = "var(--ink-muted)";
      empty.style.fontSize = "13.5px";
      empty.textContent = "No matching items found.";
      sResults.appendChild(empty);
      return;
    }

    hits.forEach(function (h) {
      const div = document.createElement("div");
      div.className = "search-hit";
      div.innerHTML = '<div class="search-hit-title"></div><div class="search-hit-sub"></div>';
      div.querySelector(".search-hit-title").textContent = h.title;
      div.querySelector(".search-hit-sub").textContent = h.sub;
      div.addEventListener("click", function () {
        sModal.classList.remove("open");
        h.action();
      });
      sResults.appendChild(div);
    });
  }

  function openSearch() {
    sModal.classList.add("open");
    sInput.value = "";
    renderSearch("");
    setTimeout(function () { sInput.focus(); }, 30);
  }

  if (sToggle) sToggle.addEventListener("click", openSearch);
  if (sInput) {
    sInput.addEventListener("input", function () { renderSearch(sInput.value); });
  }
  if (sModal) {
    sModal.addEventListener("click", function (e) {
      if (e.target === sModal) sModal.classList.remove("open");
    });
  }

  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearch();
    } else if (e.key === "Escape") {
      if (lb.classList.contains("open")) closeLightbox();
      else if (pModal.classList.contains("open")) closeProject();
      else if (sModal.classList.contains("open")) sModal.classList.remove("open");
    }
  });
})();
