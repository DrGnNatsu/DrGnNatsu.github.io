# Pham Hoang Phuong — AI Engineer

**Location:** Remote or Ho Chi Minh City, Vietnam  
**Portfolio:** [drgnnatsu.github.io](https://drgnnatsu.github.io) · **GitHub:** [@DrGnNatsu](https://github.com/DrGnNatsu) · **LinkedIn:** [in/natsupham](https://www.linkedin.com/in/natsupham/) · **Email:** [phphuong.career@gmail.com](mailto:phphuong.career@gmail.com)

---

## Summary

AI Engineer with 1+ years of experience developing, optimizing, and deploying machine learning models and intelligent systems. Strong background spanning computer vision, autonomous agent policies, and backend services, with a proven track record in accelerating inference latency, cutting training convergence times, and building automated evaluation pipelines. Adept at translating research-driven algorithms into production-ready software, bridging algorithmic design with scalable systems using **PyTorch**, **ROS 2**, and **FastAPI** microservices.

---

## Technical Skills

| Category               | Technologies & Tools                                             |
| :--------------------- | :--------------------------------------------------------------- |
| **Languages**          | Python, TypeScript                                               |
| **AI / ML Frameworks** | PyTorch, OpenCV, NumPy, Pandas, Scikit-learn                     |
| **Agentic Systems**    | Coding Agents, Structured Outputs, Custom Agent Skills           |
| **Robotics & Systems** | ROS 2, Linux, Docker, Git                                        |
| **Backend & Web**      | FastAPI, Spring Boot, ReactJS, RESTful APIs, Postman, PostgreSQL |

---

## Experience

### AI Research Intern — EyeCode Tech · _Remote_

**Oct 2026 – Present**

- **Hyperbolic Policy Optimization:** Integrated hyperbolic manifold policies into autonomous navigation agents using **PPO** within **ROS 2** (ARENA framework), accelerating training convergence by **3x** compared to Euclidean-distance baselines.
- **Benchmarking Suite Design:** Engineered a comprehensive evaluation framework from scratch for unstandardized tasks, establishing quantitative metric tracking for **success rate, navigation time, and memory overhead**.
- **Dynamic Scenario Stress-Testing:** Formulated multi-variable simulation test suites modeling varying obstacle densities, pedestrian movement patterns, and scaled goal distances to validate policy robustness.

### Research Assistant — Visual Systems and Computer Graphics (VSGS) · _Hybrid_

**Jan 2026 – Present**

- **Computational Fluid Dynamics (CFD):** Collaborated with lab researchers to co-develop core numerical simulation algorithms for dynamic fluid computation, modeling fluid flow interactions and boundary conditions.
- **Human-in-the-Loop Verification:** Designed automated validation harnesses and test suites to evaluate numerical convergence and flow stability, specifically catching simulation anomalies, boundary condition failures, and edge cases.
- **Tooling Improvement:** Engineered reproducible regression tests and automated validation scripts whenever algorithms or pipelines produced invalid outputs, preventing recurring defects across experimental iterations.

---

## Selected Projects

### [Multi-Scale Optical Flow Estimation](https://drgnnatsu.github.io/projects/multi-scale-optical-flow/) _(In Progress)_

`PyTorch` · `ViT` · `FPN` · `Laplacian Pyramid`

Engineered a multi-scale optical flow estimation framework combining dual-pyramid feature fusion with global motion reasoning at the coarsest resolution.

- **Coarsest-Level Vision Transformer:** Integrated a Vision Transformer (ViT) exclusively at the coarsest pyramid level, capturing long-range spatial dependencies while preventing quadratic computational bottlenecks.
- **High-Frequency Information Refinement:** Applied Laplacian Pyramid responses to reconstruct fine boundary details lost during upsampling, significantly sharpening motion boundaries.
- **SOTA Benchmark Performance:** Reduced overall Endpoint Error (EPE) by **4%** and occlusion-specific EPE by **10%** relative to DPFlow (2025 SOTA) with zero added training overhead.
- **Latency Optimization:** Delivered an inference latency of **160 ms**, outperforming the 2026 SOTA model (WAFT) by **25%**.

### [Vehicle Fault Detection System](https://github.com/DrGnNatsu/Vehicle_Fault_Detection) · [Demo](https://youtu.be/zC11Yu2PCm4)

`FastAPI` · `React` · `DSL` · `PostgreSQL` · `Postman`

Full-stack AI platform for real-time traffic monitoring, decoupling spatial logic from model inference via a custom Domain-Specific Language (DSL).

- **Custom DSL Implementation:** Engineered a declarative DSL allowing operators to configure arbitrary detection zones and traffic violation rules dynamically without model retraining or code redeployment.
- **Backend Architecture & RBAC:** Built high-throughput RESTful endpoints using **FastAPI** with granular Role-Based Access Control (Police, Administrator, Public access tiers).
- **Automated API Testing:** Implemented automated Postman test suites to validate authentication, endpoint contracts, and role permissions, ensuring zero regression across deployments.

### [PGTuner — PostgreSQL Configuration Tuner](https://github.com/IchiruTake/pgtuner) · [Live](https://ichirutake.github.io/pgtuner/)

`HTML` · `Tailwind CSS` · `CSS` · `Jinja` · `PostgreSQL`

Web-based PostgreSQL configuration tuning tool that analyzes hardware specs and workload patterns (OLTP, OLAP, mixed) to generate optimized `postgresql.conf` recommendations.

---

## Education

### Bachelor of Science in Computer Science — International University – VNU-HCMC

**Expected April 2027** · **GPA: 3.71 / 4.0**

- **Teaching Assistant:** Mentored 100+ undergraduate students over 1 semester; designed OOP assignments and grading rubrics; facilitated Software Engineering review sessions covering SDLC methodologies, use-case modeling, and UML sequence diagrams.
- **Honors:** Academic Merit Scholarship (Semesters 1 & 2, 2023–2024).
- **Relevant Coursework:** Data Structures & Algorithms (`A+`), Artificial Intelligence (`A+`), Linear Algebra & Calculus (`A+`).

---

## Certifications

- **Hardware Acceleration:** AMD ROCm Certified Associate, PyTorch on AMD
- **Specializations:** Scalable AI Models & Transformer Architectures (DataCamp), MongoDB Data Modeling
- **Languages:** English (IELTS 6.0)
