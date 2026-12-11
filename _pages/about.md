---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>
# <span style="font-weight: 700; color: #263B34; font-size: 28px;">Short Bio</span>
<p style="font-family: Arial, sans-serif;">
    Hello! I am Yichen Luo, a Ph.D. student in Computer Science at 
    <a href="https://www.wm.edu/" target="_blank" style="color: #35705D; text-decoration: underline;">William & Mary</a>, 
    under the mentorship of 
    <a href="https://sidilu.org/" target="_blank" style="color: #35705D; text-decoration: underline;">Dr. Sidi Lu</a>. 
    I earned my B.E. degree from Shanghai Dianji University in 2023. My research interests span the <em> Internet of Things, 
    autonomous driving, sensor systems, edge intelligence, and vehicle computing </em>. I focus on designing innovative solutions 
    for connected and intelligent vehicles, leveraging cutting-edge technologies to enhance performance and safety.
</p>

<div><hr style="border: 0; border-top: 1px solid #dcdcdc; margin: 10px 0;"></div>




<br>
<span class='anchor' id='publications'></span>
# <span style="font-weight: 700; color: #263B34; font-size: 28px;">Publications</span>


<div class="pub-component" markdown="0">
<style>
/* Scoped to the Publications section; no changes to research projects or navigation. */
.pub-list {
  --pub-green: #35705d;
  --pub-ink: #323b37;
  --pub-muted: #555e59;
  --pub-border: #dce3de;
  font-family: Arial, sans-serif;
  color: var(--pub-ink);
  width: 100%;
  min-width: 0;
}
.pub-list .pub-year-group { display: grid; grid-template-columns: minmax(56px, 68px) minmax(0, 1fr); gap: 14px; margin: 0 0 22px; }
.pub-list .pub-year { margin: 12px 0 0; font-size: 20px; line-height: 1.3; font-weight: 700; color: var(--pub-muted); border: 0; padding: 0; }
.pub-list .pub-year-cards { display: grid; gap: 12px; min-width: 0; }
.pub-list .pub-card { box-sizing: border-box; min-width: 0; border: 1px solid var(--pub-border); border-radius: 12px; background: #fff; padding: 16px 18px; overflow-wrap: anywhere; transition: border-color .2s ease, box-shadow .25s ease; }
.pub-list .pub-card:has(details[open]) { border-color: #b2c7bb; box-shadow: 0 4px 16px rgba(22,87,64,.07); }
.pub-list .pub-title { margin: 0 0 7px; padding: 0; border: 0; font-size: 17px; font-weight: 600; line-height: 1.45; }
.pub-list .pub-title a { color: var(--pub-green); text-decoration: none; }
.pub-list .pub-title a:hover { text-decoration: underline; }
.pub-list .pub-authors, .pub-list .pub-venue { font-size: 14px; line-height: 1.6; margin: 0 0 4px; font-weight: 400; }
.pub-list .pub-venue { color: var(--pub-muted); }
.pub-list .pub-links { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
.pub-list .pub-resource { box-sizing: border-box; display: inline-flex; align-items: center; justify-content: center; color: var(--pub-green); background: #f5f8f5; border: 1px solid #dfe8e1; border-radius: 7px; padding: 5px 10px; min-height: 34px; font-size: 13px; line-height: 1.3; font-weight: 500; text-decoration: none; }
.pub-list .pub-resource:hover { background: #e8f0eb; text-decoration: none; }
.pub-list .pub-disclosure { margin: 10px 0 0; border-top: 1px solid #e9eeea; }
.pub-list .pub-toggle { display: flex; justify-content: space-between; align-items: center; gap: 12px; min-height: 40px; padding: 8px 0 0; cursor: pointer; list-style: none; color: var(--pub-green); font-size: 14px; font-weight: 600; touch-action: manipulation; user-select: none; box-sizing: border-box; }
.pub-list .pub-toggle::-webkit-details-marker { display: none; }
.pub-list .pub-toggle::marker { content: ''; }
.pub-list .pub-toggle svg { flex: none; transition: transform .28s ease; }
.pub-list .pub-less, .pub-list .pub-disclosure[open] .pub-more { display: none; }
.pub-list .pub-disclosure[open] .pub-less { display: inline; }
.pub-list .pub-disclosure[open] .pub-toggle svg { transform: rotate(180deg); }
.pub-list .pub-reveal { min-width: 0; }
.pub-list .pub-abstract { margin: 8px 0 0; padding: 12px 14px; border-left: 3px solid #82a693; border-radius: 0 7px 7px 0; background: #f7f9f7; }
.pub-list .pub-abstract p { margin: 0; color: var(--pub-ink); font-size: 14px; line-height: 1.75; font-weight: 400; text-align: left; }
.pub-list a:focus-visible, .pub-list summary:focus-visible { outline: 2px solid var(--pub-green); outline-offset: 3px; }
@media (max-width: 900px) {
  .pub-list .pub-year-group { grid-template-columns: minmax(0,1fr); gap: 8px; }
  .pub-list .pub-year { margin: 0; font-size: 18px; }
  .pub-list .pub-card { padding: 14px; }
  .pub-list .pub-title { font-size: 16px; }
  .pub-list .pub-resource, .pub-list .pub-toggle { min-height: 44px; }
  .pub-list .pub-abstract { padding: 10px 11px; }
  .pub-list .pub-abstract p { font-size: 15px; }
}
@media (prefers-reduced-motion: reduce) { .pub-list *, .pub-list *::before, .pub-list *::after { transition: none !important; animation: none !important; } }

/* Defensive resets for the existing Jekyll theme. */
.pub-list { box-sizing: border-box; max-width: 100%; container-type: inline-size; }
.pub-list .pub-year-group, .pub-list .pub-year-cards, .pub-list .pub-card { width: 100%; max-width: 100%; box-sizing: border-box; }
.pub-list a::before, .pub-list a::after { content: none !important; display: none !important; }
.pub-list .pub-card { overflow-wrap: break-word; overflow-wrap: anywhere; }
.pub-list .pub-title a { display: inline; }
.pub-list .pub-resource { max-width: 100%; min-height: 44px; }
.pub-list .pub-toggle { min-height: 44px; }
.pub-list .pub-toggle svg { display: block; width: 18px; height: 18px; max-width: 18px; max-height: 18px; }
.pub-list .pub-disclosure:not([open]) > .pub-reveal { display: none; }
@container (max-width: 620px) {
  .pub-list .pub-year-group { grid-template-columns: minmax(0, 1fr); gap: 8px; }
  .pub-list .pub-year { margin: 0; font-size: 18px; }
  .pub-list .pub-card { padding: 14px; }
  .pub-list .pub-title { font-size: 16px; }
}

</style>
<div class="pub-list" markdown="0">
<section class="pub-year-group" aria-labelledby="pub-year-2026">
  <h2 class="pub-year" id="pub-year-2026">2026</h2>
  <div class="pub-year-cards">
    <article class="pub-card" aria-labelledby="pub-p13">
      <h3 class="pub-title" id="pub-p13"><span style="color: #225843;">“Right now, it’s the wild west”: qualitative insights into the security, privacy, and safety of teleoperated Connected and Autonomous Vehicles (CAVs).</span></h3>
      <p class="pub-authors"><b>Yichen Luo<sup>*</sup></b>, Victor Olaiya<sup>*</sup>, Sidi Lu, and Adwait Nadkarni. <span style="font-size: 0.9em; color: #48564e;">(* Equal contribution)</span></p>
      <p class="pub-venue">The 48th IEEE Symposium on Security and Privacy (S&amp;P), Montreal, Canada.</p>
      <div class="pub-links" aria-label="Publication resources">
        <a class="pub-resource" href="https://sp2027.ieee-security.org/" target="_blank" rel="noopener noreferrer">Conference</a>
      </div>
    </article>

    <article class="pub-card" aria-labelledby="pub-p12">
      <h3 class="pub-title" id="pub-p12"><a href="https://sidilu.org/paper/SAVER-camera.pdf" target="_blank" rel="noopener noreferrer">SAVER: scene-aware vision-language reinforcement learning framework for adaptive perception in SDVs</a></h3>
      <p class="pub-authors">Sumaiya, <b>Yichen Luo</b>, Peipei Zhou, Sidi Lu, and Zheng Dong.</p>
      <p class="pub-venue">IEEE Internet of Things Journal.</p>
      <div class="pub-links" aria-label="Publication resources">
        <a class="pub-resource" href="https://sidilu.org/paper/SAVER-camera.pdf" target="_blank" rel="noopener noreferrer">PDF</a>
        <a class="pub-resource" href="https://ieee-iotj.org/" target="_blank" rel="noopener noreferrer">Journal</a>
      </div>
      <details class="pub-disclosure">
        <summary class="pub-toggle">
          <span class="pub-toggle-label"><span class="pub-more">Abstract</span><span class="pub-less">Hide abstract</span></span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6.5 9.5 5.5 5.5 5.5-5.5"/></svg>
        </summary>
        <div class="pub-reveal">
          <div class="pub-abstract">
            <p>Driving scenes vary widely in weather, lighting, road type, and object density, yet most perception stacks still rely on a single detector tuned for global average accuracy. Across 21 state-of-the-art detectors, we observe large scene-dependent shifts in both accuracy and latency, showing that neither a single detector nor a fixed globally calibrated policy is sufficient across driving conditions for software-defined vehicles (SDVs). We present SAVER, a scene-aware perception orchestration framework that combines vision-language-model (VLM) reasoning with reinforcement learning (RL). Rather than introducing a separate VLM inference path, SAVER is designed to align with the growing use of language-grounded reasoning in automotive embedded software stacks, repurposing intermediate scene-reasoning signals to guide detector selection, risk-aware latency budgeting, and human-auditable explanation. Its structured three-stage VLM pipeline extracts scene context, estimates environment-driven difficulty and priority-object-driven complexity, and maps them to detector and budget decisions, while a lightweight RL memory uses past scenes, decisions, and rewards to stabilize routing over time and correct brittle one-shot choices. We further implement and evaluate seven routing baselines, spanning static context lookup, heuristic confidence-based policies, learned routing, retrieval-based routing, contextual bandit learning, and a DynamicDet-inspired difficulty-aware policy. Across these baselines, SAVER consistently achieves the highest accuracy while satisfying the corresponding latency budgets. Across DAWN, Ithaca365, and nuScenes, SAVER achieves performance close to the best static detector reference under latency constraints: VLM-only SAVER remains within about 1 to 3 mean Average Precision (mAP) points of this static reference, while adding RL further reduces the gap to about 0.5 to 2 points while consistently matching the best static detector reference baseline.</p>
          </div>
        </div>
      </details>
    </article>
  </div>
</section>
<section class="pub-year-group" aria-labelledby="pub-year-2025">
  <h2 class="pub-year" id="pub-year-2025">2025</h2>
  <div class="pub-year-cards">
    <article class="pub-card" aria-labelledby="pub-p11">
      <h3 class="pub-title" id="pub-p11"><a href="https://sidilu.org/paper/VLM_Augumented_Perception_SEC25_EdgeCAV_camera.pdf">Context-aware perception: VLM-augmented all-weather detection for Autonomous Driving</a></h3>
      <p class="pub-authors">Johora Akter Polin, <b>Yichen Luo</b>, and Sidi Lu.</p>
      <p class="pub-venue">ACM/IEEE Symposium on Edge Computing (SEC) / International Workshop on Edge Computing for Connected and Autonomous Vehicles, Washington, D.C.</p>
      <div class="pub-links" aria-label="Publication resources">
        <a class="pub-resource" href="https://sidilu.org/paper/VLM_Augumented_Perception_SEC25_EdgeCAV_camera.pdf" target="_blank" rel="noopener noreferrer">PDF</a>
        <a class="pub-resource" href="https://acm-ieee-sec.org/2025/" target="_blank" rel="noopener noreferrer">Workshop</a>
      </div>
    </article>
    <article class="pub-card" aria-labelledby="pub-p10">
      <h3 class="pub-title" id="pub-p10"><a href="https://sidilu.org/paper/OTA_VTC'25_Camera.pdf" target="_blank" rel="noopener noreferrer">Incremental over-the-air update for software-defined vehicles with C-V2X</a></h3>
      <p class="pub-authors"><b>Yichen Luo</b> and Sidi Lu.</p>
      <p class="pub-venue">IEEE 101st Vehicular Technology Conference (VTC), Oslo, Norway.</p>
      <div class="pub-links" aria-label="Publication resources">
        <a class="pub-resource" href="https://sidilu.org/paper/OTA_VTC'25_Camera.pdf" target="_blank" rel="noopener noreferrer">PDF</a>
        <a class="pub-resource" href="https://events.vtsociety.org/vtc2025-spring/" target="_blank" rel="noopener noreferrer">Conference</a>
      </div>
    </article>
    <article class="pub-card" aria-labelledby="pub-p9">
      <h3 class="pub-title" id="pub-p9"><a href="https://sidilu.org/paper/sensys25-final878.pdf">Mitigating in-transit vision noise for enhanced vehicle safety</a></h3>
      <p class="pub-authors"><b>Yichen Luo</b>, Junzhou Chen, Xinyu Chen, and Sidi Lu.</p>
      <p class="pub-venue">The 23rd ACM Conference on Embedded Networked Sensor Systems (SenSys), Irvine, CA.</p>
      <div class="pub-links" aria-label="Publication resources">
        <a class="pub-resource" href="https://sidilu.org/paper/sensys25-final878.pdf" target="_blank" rel="noopener noreferrer">PDF</a>
        <a class="pub-resource" href="https://sensys.acm.org/2025/" target="_blank" rel="noopener noreferrer">Conference</a>
      </div>
      <details class="pub-disclosure">
        <summary class="pub-toggle">
          <span class="pub-toggle-label"><span class="pub-more">Abstract</span><span class="pub-less">Hide abstract</span></span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6.5 9.5 5.5 5.5 5.5-5.5"/></svg>
        </summary>
        <div class="pub-reveal">
          <div class="pub-abstract">
            <p>Software-defined vehicles (SDVs) rely on cameras for intelligent and safety-critical applications but face challenges from dynamic environmental noise, including weather and occlusions. Unlike static sensors, SDV cameras encounter noise patterns influenced by driving speed, a factor often overlooked in prior research. To address this gap, we conduct a quantitative analysis of the in-transit noise impact using data from public datasets, the CARLA simulator, a robotic vehicle, and a real vehicle. Our findings suggest that maintaining a speed below 40km/h may serve as a threshold for ensuring reliable camera-based applications under noisy urban conditions. In addition, we propose TransitNet, a novel model designed to mitigate in-transit camera noise and enhance driving safety, particularly at higher speeds. Compared to multiple baselines, experimental results show that TransitNet improves the F-measure by 5.1%, mAP@50 by 3.6%, and increases FPS by 56.7% across all datasets. We also provide detailed observations and insights from extensive testing.</p>
          </div>
        </div>
      </details>
    </article>
  </div>
</section>
<section class="pub-year-group" aria-labelledby="pub-year-2024">
  <h2 class="pub-year" id="pub-year-2024">2024</h2>
  <div class="pub-year-cards">
    <article class="pub-card" aria-labelledby="pub-2024-1">
      <h3 class="pub-title" id="pub-2024-1"><a href="{{ '/pdf/SEC24-VEC.pdf' | relative_url }}">An Efficient Data Transmission Framework for Connected Vehicles</a></h3>
      <p class="pub-authors"><b>Yichen Luo</b>, Yongtao Yao, Junzhou Chen, Sidi Lu, and Weisong Shi.</p>
      <p class="pub-venue">The 9th ACM/IEEE Symposium on Edge Computing (SEC), Rome, Italy.</p>
      <div class="pub-links" aria-label="Publication resources">
        <a class="pub-resource" href="{{ '/pdf/SEC24-VEC.pdf' | relative_url }}" target="_blank" rel="noopener noreferrer">PDF</a>
        <a class="pub-resource" href="https://drive.google.com/file/d/17voEyOaxGxl2kotKK8oH6yGPm6_HoXTP/view?usp=sharing" target="_blank" rel="noopener noreferrer">Video</a>
        <a class="pub-resource" href="https://drive.google.com/file/d/1aquo75jCKTwzXN7moM1T5BfhhcfT3Kh_/view?usp=sharing" target="_blank" rel="noopener noreferrer">Poster</a>
        <a class="pub-resource" href="https://acm-ieee-sec.org/2024/" target="_blank" rel="noopener noreferrer">Conference</a>
      </div>
      <details class="pub-disclosure">
        <summary class="pub-toggle">
          <span class="pub-toggle-label"><span class="pub-more">Abstract</span><span class="pub-less">Hide abstract</span></span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6.5 9.5 5.5 5.5 5.5-5.5"/></svg>
        </summary>
        <div class="pub-reveal">
          <div class="pub-abstract">
            <p>Connected vehicles (CVs) face challenges in continuous big data transmission, resulting in high transmission bandwidth costs and impacting real-time decision-making. To address this, we propose two dynamic, driving-aware compression mechanisms based on reinforcement learning and temporal compressive sensing to intelligently compress video data. These mechanisms adapt to driving conditions, reducing bandwidth while preserving sufficient information for accurate applications such as object detection and ensuring high-quality reconstruction when needed. We also implement a Vehicle-EdgeServer-Cloud (VEC) closed-loop framework that integrates these mechanisms. Specifically, a lightweight vehicle model performs real-time detection on compressed data (measurements), while the EdgeServer receives measurements and reconstructs scenes if needed. The measurements, reconstructed video, and analysis results are then sent to the cloud for vehicle model updates. Unlike conventional methods, our framework seamlessly adapts across vehicles, EdgeServers, and the cloud, supporting efficient data transmission and dynamic model updates. Extensive evaluations were conducted on our designed roadside unit platform and robotic vehicle, both equipped with industry-grade sensors and computing units. The results demonstrate an 18× reduction in bandwidth at 320KB/s while maintaining high detection accuracy and reconstruction quality compared to non-adaptive measurements, highlighting the framework's promising real-world applications for CVs.</p>
          </div>
        </div>
      </details>
    </article>
    <article class="pub-card" aria-labelledby="pub-2024-2">
      <h3 class="pub-title" id="pub-2024-2"><a href="{{ '/pdf/IOTJ_24_Towards_Real-Time.pdf' | relative_url }}">Towards Real-Time and Efficient Perception Workflows in Software-Defined Vehicles</a></h3>
      <p class="pub-authors">Sumaiya, Reza Jafarpourmarzouni, <b>Yichen Luo</b>, Sidi Lu, and Zheng Dong.</p>
      <p class="pub-venue">IEEE Internet of Things Journal.</p>
      <div class="pub-links" aria-label="Publication resources">
        <a class="pub-resource" href="{{ '/pdf/IOTJ_24_Towards_Real-Time.pdf' | relative_url }}" target="_blank" rel="noopener noreferrer">PDF</a>
        <a class="pub-resource" href="https://ieee-iotj.org/" target="_blank" rel="noopener noreferrer">Journal</a>
      </div>
      <details class="pub-disclosure">
        <summary class="pub-toggle">
          <span class="pub-toggle-label"><span class="pub-more">Abstract</span><span class="pub-less">Hide abstract</span></span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6.5 9.5 5.5 5.5 5.5-5.5"/></svg>
        </summary>
        <div class="pub-reveal">
          <div class="pub-abstract">
            <p>With the growing demand for software-defined vehicles (SDVs), deep learning-based perception models have become increasingly important in intelligent transportation systems. However, these models face significant challenges in enabling real-time and efficient SDV solutions due to their substantial computational requirements, often unavailable in resource-constrained vehicles. As a result, these models typically suffer from low throughput, high latency, and excessive GPU/memory usage, making them impractical for real-time SDV applications. To address these challenges, our research focuses on optimizing model and workflow performance by integrating pruning and quantization techniques across various computational environments, utilizing frameworks such as PyTorch, ONNX, ONNX Runtime, and TensorRT. We systematically explore and evaluate three distinct pruning methods in combination with multi-precision quantization workflows (FP32, FP16, and INT8) and present the results based on four evaluation metrics: inference throughput, latency, GPU/memory usage, and accuracy. Our designed techniques, including pruning and quantization, along with optimized workflows, can achieve up to 18$\times$ faster inference speed and 16.5$\times$ higher throughput, while reducing GPU/memory usage by up to 30%, all with minimal impact on accuracy. Our work suggests using the Torch-ONNX-TensorRT workflow quantized with FP16 precision and group pruning as the optimal strategy for maximizing inference performance. It demonstrates great potential in optimizing real-time, efficient perception workflows in SDVs, contributing to the enhanced application of deep learning models in resource-constrained environments.</p>
          </div>
        </div>
      </details>
    </article>
    <article class="pub-card" aria-labelledby="pub-2024-3">
      <h3 class="pub-title" id="pub-2024-3"><a href="{{ '/pdf/MOST24-Raindrop.pdf' | relative_url }}">Impact of Raindrops on Camera-Based Detection in Software-Defined Vehicles</a></h3>
      <p class="pub-authors"><b>Yichen Luo</b>, Daoxuan Xu, Gang Zhou, Yifan Sun, and Sidi Lu.</p>
      <p class="pub-venue">IEEE International Conference on Mobility, Operations, Services, and Technologies (MOST), Dallas, TX.</p>
      <div class="pub-links" aria-label="Publication resources">
        <a class="pub-resource" href="{{ '/pdf/MOST24-Raindrop.pdf' | relative_url }}" target="_blank" rel="noopener noreferrer">PDF</a>
        <a class="pub-resource" href="https://drive.google.com/file/d/1yBGxDYc8-d9_UiVdmmfR_kt42lkxN1K6/view?usp=sharing" target="_blank" rel="noopener noreferrer">Poster</a>
        <a class="pub-resource" href="https://ieeemobility.org/MOST2024/" target="_blank" rel="noopener noreferrer">Conference</a>
      </div>
      <details class="pub-disclosure">
        <summary class="pub-toggle">
          <span class="pub-toggle-label"><span class="pub-more">Abstract</span><span class="pub-less">Hide abstract</span></span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6.5 9.5 5.5 5.5 5.5-5.5"/></svg>
        </summary>
        <div class="pub-reveal">
          <div class="pub-abstract">
            <p>Raindrops adhering to windshields or camera lenses substantially impair visibility, leading to significant camera-based detection challenges for software-defined vehicles in both daytime and nighttime conditions. Addressing the impact of raindrops is thus crucial. This work begins by classifying four prevalent types of raindrops within the BDD100K dataset, identifying microsphere raindrops as particularly impactful in rainy conditions. We then conduct a quantitative analysis focusing on the density and diameter of raindrops, underscoring the pronounced impacts of small-density raindrops on detection performance. To mitigate raindrop interference, we introduce and assess the SR3 model for raindrop removal, applying it to both synthetic raindrop-degraded data and real-world rainy data. Besides, we propose YOLO-RA, a novel and fast model to resolve the issues of missing small-size objects and erroneous detections in irrelevant regions. Next, a novel pipeline that combines SR3 with YOLO-RA markedly improves accuracy and processing speed. Finally, we discuss our experimental observations extensively and offer detailed explanations, contributing to understanding SDVs' operational effectiveness in adverse weather conditions.</p>
          </div>
        </div>
      </details>
    </article>
  </div>
</section>
<section class="pub-year-group" aria-labelledby="pub-year-2023">
  <h2 class="pub-year" id="pub-year-2023">2023</h2>
  <div class="pub-year-cards">
    <article class="pub-card" aria-labelledby="pub-2023-4">
      <h3 class="pub-title" id="pub-2023-4"><a href="https://link.springer.com/content/pdf/10.1007/978-3-031-53401-0_19.pdf">Improved Solar Photovoltaic Panel Defect  Detection Technology Based on YOLOv5</a></h3>
      <p class="pub-authors">Shangxian Teng, Zhonghua Liu, <b>Yichen Luo</b>, and Pengpeng Zhang.</p>
      <p class="pub-venue">The 6th EAI International Conference on 6G for Future Wireless Networks, Shanghai, China.</p>
      <div class="pub-links" aria-label="Publication resources">
        <a class="pub-resource" href="https://link.springer.com/content/pdf/10.1007/978-3-031-53401-0_19.pdf" target="_blank" rel="noopener noreferrer">PDF</a>
        <a class="pub-resource" href="https://5gwn.eai-conferences.org/2023/" target="_blank" rel="noopener noreferrer">Conference</a>
      </div>
    </article>
    <article class="pub-card" aria-labelledby="pub-2023-5">
      <h3 class="pub-title" id="pub-2023-5"><a href="https://link.springer.com/content/pdf/10.1007/978-3-031-53404-1_12.pdf">Multiple Color Feature and Contextual Attention Mechanism Based on YOLOX</a></h3>
      <p class="pub-authors">Shuaidi Shan, Pengpeng Zhang, Xinlei Wang, Shangxian Teng, and <b>Yichen Luo</b>.</p>
      <p class="pub-venue">The 6th EAI International Conference on 6G for Future Wireless Networks, Shanghai, China.</p>
      <div class="pub-links" aria-label="Publication resources">
        <a class="pub-resource" href="https://link.springer.com/content/pdf/10.1007/978-3-031-53404-1_12.pdf" target="_blank" rel="noopener noreferrer">PDF</a>
        <a class="pub-resource" href="https://5gwn.eai-conferences.org/2023/" target="_blank" rel="noopener noreferrer">Conference</a>
      </div>
    </article>
  </div>
</section>
</div>
<script>
/* Native details/summary with progressive animation; no React dependency. */
(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('.pub-list .pub-disclosure').forEach(details => {
    const summary = details.querySelector('summary');
    const panel = details.querySelector('.pub-reveal');
    if (!summary || !panel || typeof panel.animate !== 'function') return;
    let animation = null;
    let desired = details.open;
    const reset = () => { panel.style.removeProperty('height'); panel.style.removeProperty('overflow'); panel.style.removeProperty('opacity'); };
    summary.addEventListener('click', event => {
      if (reduced.matches) {
        if (animation) { animation.cancel(); animation = null; }
        reset();
        // Complete any pending close before allowing the native toggle.
        details.open = desired;
        desired = !details.open;
        return;
      }
      event.preventDefault();
      const from = details.open ? panel.getBoundingClientRect().height : 0;
      const opacity = details.open ? Number(getComputedStyle(panel).opacity) : 0;
      if (animation) { animation.cancel(); animation = null; }
      reset();
      desired = !desired;
      if (desired) details.open = true;
      const to = desired ? panel.getBoundingClientRect().height : 0;
      panel.style.overflow = 'hidden';
      const current = panel.animate([
        { height: `${from}px`, opacity },
        { height: `${to}px`, opacity: desired ? 1 : 0 }
      ], { duration: 300, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'both' });
      animation = current;
      current.onfinish = () => {
        if (animation !== current) return;
        if (!desired) details.open = false;
        current.cancel(); animation = null; reset();
      };
    });
    details.addEventListener('toggle', () => { if (!animation) desired = details.open; });
  });
})();

</script>
</div>


<div><hr style="border: 0; border-top: 1px solid #dcdcdc; margin: 10px 0;"></div>



<br>
{% include research-projects.html %}

<span class='anchor' id='internships'></span>
# <span style="font-weight: bold; color: #654f4fcb; font-size: 28px;">💻 Internships </span>
  <div style="font-family: Arial, sans-serif; line-height: 1.6; margin: 12px;">
        <div style="margin-bottom: 10px; display: flex; justify-content: space-between; align-items: center; font-size: 16px;">
            <span>
                2024.07 - 2024.08, 
                <a href="https://www.thecarlab.org/" target="_blank" style="color: #35705D; text-decoration: underline;">The CAR Lab</a>, Newark, DE, USA
            </span>
            <span>Research Intern | The CAR Lab</span>
        </div>
        <div style="margin-bottom: 10px; display: flex; justify-content: space-between; align-items: center; font-size: 16px;">
            <span>Mentor: <a href="https://www.weisongshi.org/" target="_blank" style="color: #35705D; text-decoration: underline;">Weisong Shi</a></span>
        </div>
        <div style="font-size: 14px;">
            <em>My role</em>: Develop a software over-the-air (OTA) update framework for heterogeneous software-defined vehicles (SDVs), leveraging a robotic vehicle and an industry-grade roadside unit (RSU) for efficient deployment and management.
        </div>
    </div>
<div><hr style="border: 0; border-top: 1px solid #dcdcdc; margin: 10px 0;"></div>


  <div style="font-family: Arial, sans-serif; line-height: 1.6; margin: 12px;">
        <div style="margin-bottom: 10px; display: flex; justify-content: space-between; align-items: center; font-size: 16px;">
            <span>
                2022.06 - 2022.11, 
              <a href="https://www.bayer.com.cn/en/" target="_blank" style="color: #35705D; text-decoration: underline;">Bayer Consumer Health</a>, SH, CN
            </span>
            <span>Algorithm Engineer Intern | Digital Transformation & IT Department</span>
        </div>
        <div style="margin-bottom: 10px; display: flex; justify-content: space-between; align-items: center; font-size: 16px">
            <span>Manager: <a href="fisher.jia@bayer.com" target="_blank" style="color: #35705D; text-decoration: underline;">Fisher Jia</a></span>
        </div>
        <div style="font-size: 14px;">
          <em>My role</em>:<br>
        </div>
          <div style="font-size: 14px; margin-left: 15px;">
            <li>Analyze e-commerce market share, applying basic methods to study various Chinese e-commerce brands. Collect data through a crawler, perform data analysis, and discuss findings with the Department of Marketing.</li>
            <li>Investigate the root causes of failures in an OCR technology designed for small ticket image recognition. Serve as the project manager to improve and test the system's design.</li>
            <li>Support the company's training department by: i) Designing a survey system, including creating survey questionnaires, web pages, QR codes, and conducting final testing; ii) Using the Python pandas package to clean survey data collected by colleagues; iii) Providing technical support for live broadcasts, such as testing the live video environment in the initial stages and monitoring the live broadcast. Additionally, prepare a final technical report.</li>
        </div>
    </div>
<div><hr style="border: 0; border-top: 1px solid #dcdcdc; margin: 10px 0;"></div>


  <div style="font-family: Arial, sans-serif; line-height: 1.6; margin: 12px;">
        <div style="margin-bottom: 10px; display: flex; justify-content: space-between; align-items: center; font-size: 16px;">
            <span>
                2021.06 - 2021.08, 
              <a href="https://www.iquanzhan.com/about.html" target="_blank" style="color: #35705D; text-decoration: underline;">Fullstack Intelligence Co., Ltd</a>, SH, CN
            </span>     
            <span>Algorithm Engineer | Smart City Infrastructure Solution </span>
        </div>
        <div style="margin-bottom: 10px; display: flex; justify-content: space-between; align-items: center; font-size: 16px">
            <span>Manager: <a href="fahedxy@gmail.com" target="_blank" style="color: #35705D; text-decoration: underline;">Hao Chen</a></span><br>
        </div>
        <div style="font-size: 14px;">
          <em>Goal</em>: The system enables real-time video collection and analysis of vehicles on the road, providing accurate and timely insights into traffic conditions.<br>
          <em>My role</em>:<br>
        </div>
        <div style="font-size: 14px; margin-left: 15px;">
          <li>Real-time video monitoring from buses and taxis facilitates traffic road inspections through the integration of accessed video data.</li>
          <li>AI-powered vision systems detect road issues, generate problem reports, and automatically notify responsible units for resolution.</li>
          <li>The PDCA closed-loop inspection framework enhances highway administration and ensures road safety and efficiency.</li>
        </div>
    </div>
<div><hr style="border: 0; border-top: 1px solid #dcdcdc; margin: 10px 0;"></div>




<br>
<span class='anchor' id='services-activities'></span>
# <span style="font-weight: bold; color: #654f4fcb; font-size: 28px;">🛎️ Services and Activities</span>

# <span style="font-size: 20px;">Community and Journal Reviewers</span>
<ul style="font-family: Arial, sans-serif;">
  <li>The 33rd International Conference on Computer Communications and Networks (ICCCN 2024)</li>
  <li>IEEE Transactions on Intelligent Transportation Systems (T-ITS)</li>
</ul>

# <span style="font-size: 20px;">University Service</span>
<ul style="font-family: Arial, sans-serif;">
  <li>Graduate Chaperone to guide a team of 14 undergraduate female students to the Grace Hopper Celebration of Women in Computing (<a href="https://ghc.anitab.org/" target="_blank" style=" color: #35705D; text-decoration: none;">GHC</a>), Philadelphia, PA, USA, 2024.</li>
</ul>

# <span style="font-size: 20px;">Activities</span>
<ul style="font-family: Arial, sans-serif;">
  <li>TribeCTF – W&M’s first Capture-the-Flag (<a href="https://tribectf.cs.wm.edu/" target="_blank" style="color: #35705D; text-decoration: none;">CTF</a>), Williamsburg, VA, USA.</li>
  <li>Capital Women in Computing (<a href="https://capwic.org/" target="_blank" style="color: #35705D; text-decoration: none;">CAPWIC</a>) conference, VA, USA, 2024.</li>
</ul>
<div><hr style="border: 0; border-top: 1px solid #dcdcdc; margin: 10px 0;"></div>

<br>
<span class='anchor' id='honors-awards'></span>
<span style="font-weight: bold; color: #654f4fcb; font-size: 28px;">🎖 Honors and Awards</span>
<ul style="font-family: Arial, sans-serif;">
  <li>Dec 2024: NSF ACM/IEEE Symposium on Edge Computing (SEC) Student Travel Grant.</li>
  <li>Oct 2024: International Student Opportunity Scholarship at William & Mary.</li>
  <li>July 2024: Research Assistant Fellowship, Vehicle Computing Lab.</li>
  <li>May 2024: NSF IEEE International Conference on Mobility: Operations, Services, and Technologies (MOST) Student Travel Grant Award.</li>
  <div><hr style="border: 0; border-top: 1px solid #dcdcdc; margin: 10px 0;"></div>
  
  <li>2019 - 2023: Academic Excellence Scholarship, Shanghai Dianji Univ., Top 1%.</li>
  <li>July 2023: Big Model Innovation and Creative Applications Competition, Top 1%.</li>
  <li>May 2022 - May 2023: Research Leader in Shanghai 2022 College Student Innovation Competition.</li>
  <li>2021: “MathorCup” National Mathematical Modeling Challenge for undergraduate.</li>
  <li>May 2020 - May 2021: Research member in Shanghai 2020 College Student Innovation Competition.</li>
</ul>
<div><hr style="border: 0; border-top: 1px solid #dcdcdc; margin: 10px 0;"></div>


<span class='anchor' id='educations'></span>
# <span style="font-weight: bold; color: #654f4fcb; font-size: 28px;">📖 Educations</span>

<ul style="font-family: Arial, sans-serif;">
  <li>2023.09 - current, William & Mary, USA.</li>
  <li>2019.09 - 2023.06, Shanghai Dianji University, China.</li>
</ul>
<div><hr style="border: 0; border-top: 1px solid #dcdcdc; margin: 10px 0;"></div>
