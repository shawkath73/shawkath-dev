"use client";

import { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

// Initial default data
const initialData = {
    hero: {
    name: "Shawkath",
    title: "Building Intelligent Digital Solutions",
    subtitle: "Full-Stack Developer | AI & Machine Learning",
    description: "I build full-stack applications and AI-powered systems, combining modern web technologies, intelligent agents, and machine learning to solve real-world problems.",
    cta: "Let's Connect"
},

about: {
    title: "About Me",
    description: "I'm a Computer Science and Engineering student passionate about full-stack development and applied AI. I enjoy turning ideas into working systems, from intelligent agents and automated workflows to machine learning and computer vision applications. My work focuses on building practical, scalable solutions that combine software engineering with intelligent technologies.",
    skills: [
        "Python",
        "React",
        "TypeScript",
        "Next.js",
        "FastAPI",
        "Gemini API",
        "OpenCV",
        "PostgreSQL",
        "Docker"
    ],
    image: "/about-image.jpg"
},
    projects: [
        {
            "id": 1,
            "title": "INCIDENTPILOT: CLOUD REMEDIATION AGENT",
            "description": "An AI-powered cloud remediation agent that diagnoses misconfigurations in a simulated AWS environment using Gemini and pgvector-based runbook retrieval. Proposes allowlisted fixes, requires human approval, and verifies remediation through post-fix rescanning.",
            "tech": [
            "Python",
            "FastAPI",
            "Gemini API",
            "pgvector",
            "boto3"
            ],
            "github": "https://github.com/shawkath73/IncidentPilot",
            "live": "https://incidentpilot-gl0j.onrender.com/",
            "featured": true,
            "category": "AI AGENTS / CLOUD"
        },
        {
            "id": 2,
            "title": "SELF-IMPROVING CODE AGENT",
            "description": "A full-stack AI coding agent that generates Python solutions, validates them through automated Pytest execution, classifies execution failures, and performs bounded retries using structured feedback. Stores successful execution trajectories for memory-assisted code generation.",
            "tech": [
            "Python",
            "FastAPI",
            "React",
            "Gemini API",
            "Pytest"
            ],
            "github": "https://github.com/shawkath73/Self-Improving-Coding-Agent",
            "live": "https://self-improving-coding-agent.vercel.app/",
            "featured": true,
            "category": "FULL-STACK / AI AGENTS"
        },
        {
            "id": 3,
            "title": "FOGPILOT: ADAPTIVE DEHAZING MONITOR",
            "description": "An adaptive multi-agent computer vision system for real-time image and video dehazing. Uses Sensor, Planner, Worker, and Critic agents to select among DCP, CAP, CLAHE, and Retinex algorithms, with quality evaluation, adaptive escalation, and live performance monitoring.",
            "tech": [
            "Python",
            "FastAPI",
            "React",
            "OpenCV",
            "WebSocket"
            ],
            "github": "https://github.com/shawkath73/FogPilot",
            "live": "https://fog-pilot.vercel.app/",
            "featured": false,
            "category": "COMPUTER VISION / AI AGENTS"
        }
    ],
    services: [
        {
            id: 1,
            title: "Full-Stack Web Development",
            description: "Building responsive full-stack applications with modern frontend frameworks, backend APIs, and database integration.",
            icon: "Code",
            tags: ["React", "Next.js", "FastAPI"]
        },
        {
            id: 2,
            title: "AI Agent Development",
            description: "Developing intelligent AI agents with tool calling, RAG pipelines, execution feedback loops, and automated task orchestration.",
            icon: "Bot",
            tags: ["Python", "Gemini API", "RAG", "FastAPI"]
        },
        {
            id: 3,
            title: "Machine Learning & Computer Vision",
            description: "Building machine learning solutions and computer vision systems for predictive analytics, image processing, and intelligent automation.",
            icon: "BrainCircuit",
            tags: ["Python", "OpenCV", "NumPy", "Scikit-learn"]
        }
    ],
    experience: [
        {
            id: 1,
            company: "Shell India × Edunet Foundation",
            position: "AI & Data Analytics Intern",
            duration: "Oct 2025 – Nov 2025",
            description: "Built an ML pipeline predicting solar plant AC power output using Random Forest, achieving R² of 0.9637. Engineered time-based features and handled dataset merging with Pandas."
        },
        {
            id: 2,
            company: "IIIT Kottyam",
            position: "Research Intern",
            duration: "May 2026 – August 2026",
            description: "Contributed to breast cancer subtype classification research using the HyperCLSA framework. Gained exposure to Hypergraph Neural Networks, contrastive learning, and multi-head attention mechanisms for multi-omics data integration."
        }
    ],
    blog: [
        {
            id: 1,
            slug: "fog-sight-image-dehazing-study",
            title: "Fog-Sight: Benchmarking Image Dehazing Algorithms with OpenCV",
            excerpt: "A deep dive into DCP, CAP, CLAHE, and Retinex — comparing four classical dehazing algorithms on real-world foggy scenes and measuring fog reduction, contrast gain, and processing speed.",
            date: "2025-11-12",
            image: "/blog-dehazing.png",
            category: "Computer Vision",
            readTime: "8 min read",
            content: [
                {
                    type: "intro",
                    text: "Poor visibility in outdoor imagery — caused by fog, haze, or smoke — degrades the performance of virtually every downstream vision system: object detection, autonomous navigation, surveillance. This article documents my study comparing four classical single-image dehazing algorithms, all implemented in Python with OpenCV, evaluated on a common dataset of foggy scenes."
                },
                {
                    type: "heading",
                    text: "Why Dehazing Matters"
                },
                {
                    type: "paragraph",
                    text: "Haze forms when light scatters off tiny suspended particles in the atmosphere. The result is low contrast, faded colours, and a milky white veil over distant objects. For a self-driving car or a surveillance camera, this is catastrophic. Single-image dehazing attempts to reverse this physical process using only the degraded image as input — no depth sensors, no multiple exposures."
                },
                {
                    type: "heading",
                    text: "The Four Algorithms"
                },
                {
                    type: "paragraph",
                    text: "Dark Channel Prior (DCP): He et al.'s landmark 2009 paper observed that in most haze-free patches, at least one colour channel has very low intensity. This 'dark channel' is used to estimate the transmission map, which then drives the dehazing. DCP produces visually stunning results on heavily hazed images but can over-saturate bright regions such as skies."
                },
                {
                    type: "paragraph",
                    text: "Colour Attenuation Prior (CAP): Instead of relying on intensity, CAP exploits the difference between brightness and saturation in the HSV colour space to estimate scene depth. It is computationally cheaper than DCP and handles uniform haze well, though it struggles with non-uniform distributions."
                },
                {
                    type: "paragraph",
                    text: "CLAHE (Contrast-Limited Adaptive Histogram Equalization): A classical contrast enhancement technique, not strictly a dehazing method. Applied per channel in LAB colour space, CLAHE redistributes intensity values locally to boost contrast. It is extremely fast and does not require any haze model, making it a strong baseline."
                },
                {
                    type: "paragraph",
                    text: "Retinex (Multi-Scale): Based on Land's Retinex theory of human colour perception, MSR decomposes an image into illumination and reflectance components. It naturally enhances contrast and recovers colour fidelity, though it can introduce halos around high-contrast edges."
                },
                {
                    type: "heading",
                    text: "Evaluation Metrics"
                },
                {
                    type: "paragraph",
                    text: "Each algorithm was scored on three dimensions: (1) PSNR and SSIM against reference haze-free ground-truth images, measuring objective quality; (2) Contrast Gain, computed as the ratio of standard deviation of the output versus the input; and (3) Processing Time per frame on a standard CPU, critical for real-time applications."
                },
                {
                    type: "heading",
                    text: "Key Findings"
                },
                {
                    type: "paragraph",
                    text: "DCP achieved the highest PSNR on dense-haze scenes but was the slowest (averaging 1.8 seconds per image). CLAHE was the fastest (under 20 ms) and offered the best contrast gain for lightly hazed images. CAP struck a middle ground — better quality than CLAHE and nearly twice as fast as DCP. Retinex excelled at colour fidelity recovery but introduced noticeable halo artifacts in high-contrast boundaries."
                },
                {
                    type: "paragraph",
                    text: "No single algorithm dominated across all conditions. The practical recommendation: use CLAHE as a real-time pre-processor, fall back to CAP for moderate haze, and deploy DCP only when processing time is not a constraint and haze is severe."
                },
                {
                    type: "heading",
                    text: "Conclusion"
                },
                {
                    type: "paragraph",
                    text: "This study reinforced that classical dehazing methods are still competitive and interpretable benchmarks, even as deep learning approaches (DehazeNet, AOD-Net) gain traction. The full implementation and test dataset are available on GitHub. Next steps: integrating a lightweight CNN-based transmission estimator into the DCP pipeline to close the speed gap."
                }
            ]
        },
        {
            id: 2,
            slug: "cleansky-monitor-ml-aqi-forecasting",
            title: "CleanSky Monitor: Building a 48-Hour AQI Forecasting Platform with XGBoost & Next.js",
            excerpt: "How I combined real-time OpenWeatherMap API data with an XGBoost model (R² 0.9295) and a Flask REST API to forecast air quality 48 hours ahead — then wrapped it in an interactive Next.js dashboard.",
            date: "2026-01-18",
            image: "/blog-airquality.png",
            category: "Full-Stack / ML",
            readTime: "10 min read",
            content: [
                {
                    type: "intro",
                    text: "Air quality is invisible until it is dangerous. CleanSky Monitor is a full-stack platform I built to make AQI trends visible and predictable — combining live meteorological data, a trained gradient-boosted model, and a React dashboard into a single deployable application."
                },
                {
                    type: "heading",
                    text: "The Problem Space"
                },
                {
                    type: "paragraph",
                    text: "Most public AQI displays show current readings. But for someone with respiratory conditions, or a city planner deciding whether to issue a smog alert, what matters is the next 24–48 hours. Accurate short-range forecasting requires knowing not just current pollutant levels but also temperature, humidity, wind speed, and temporal patterns."
                },
                {
                    type: "heading",
                    text: "Data Pipeline"
                },
                {
                    type: "paragraph",
                    text: "The OpenWeatherMap Air Pollution API provides hourly readings of PM2.5, PM10, NO2, O3, CO, and SO2, plus the composite AQI. I collected 90 days of historical data for Kottayam, Kerala and engineered lag features (t-1, t-2, t-6, t-24 hours), rolling means, and time-of-day / day-of-week encodings. This gave a feature matrix of 62 columns."
                },
                {
                    type: "heading",
                    text: "Model — XGBoost Regressor"
                },
                {
                    type: "paragraph",
                    text: "XGBoost was chosen over LSTM because the dataset was relatively small (< 2,160 rows after windowing) and tabular. After a RandomizedSearchCV over 200 parameter combinations, the final model used max_depth=6, n_estimators=400, learning_rate=0.05, and subsample=0.8. On the held-out test set (last 15 days), it achieved R² = 0.9295 and MAE of 3.2 AQI units — well within operational accuracy."
                },
                {
                    type: "paragraph",
                    text: "Feature importance analysis confirmed that the 24-hour lag of PM2.5 and the hour-of-day encoding were the most predictive features, followed by wind speed and humidity. The model was serialised with joblib and versioned in the repository."
                },
                {
                    type: "heading",
                    text: "Backend — Flask REST API"
                },
                {
                    type: "paragraph",
                    text: "A lightweight Flask application exposes two endpoints: GET /forecast which fetches the latest readings, runs inference, and returns a 48-point JSON forecast; and GET /current which proxies the live AQI reading. The API is stateless and deployed on Render's free tier. Each request fetches fresh meteorological data from OpenWeatherMap, builds the feature vector, and calls the loaded XGBoost model — total latency under 300 ms."
                },
                {
                    type: "heading",
                    text: "Frontend — Next.js Dashboard"
                },
                {
                    type: "paragraph",
                    text: "The dashboard is built in Next.js 14 with Recharts for the forecast timeline and a custom AQI colour band component. Key design decisions: server components for SEO on the landing page, client components for interactive charts, and SWR for polling the Flask API every 10 minutes. The AQI colour scale follows WHO 2021 guidelines (Good / Moderate / Unhealthy / Hazardous)."
                },
                {
                    type: "heading",
                    text: "Results & Deployment"
                },
                {
                    type: "paragraph",
                    text: "The platform is live at cleansky-monitor.vercel.app. Since launch it has served consistent 48-hour forecasts with an observed real-world MAE of 4.1 AQI units — slightly higher than the test-set figure but still highly actionable. Future work includes multi-city support and an alerting system via Telegram bot."
                }
            ]
        },
        {
            id: 3,
            slug: "gcn-breast-cancer-subtyping",
            title: "Graph Convolutional Networks for Breast Cancer Molecular Subtyping Across Multi-Omics Data",
            excerpt: "Applying PyTorch Geometric GCNs to classify breast cancer into PAM50 subtypes — comparing a single-omics mRNA baseline against a multi-omics fusion of mRNA, miRNA, and DNA methylation.",
            date: "2026-05-30",
            image: "/blog-gcn.png",
            category: "Deep Learning",
            readTime: "12 min read",
            content: [
                {
                    type: "intro",
                    text: "Molecular subtyping of breast cancer — categorising tumours into Luminal A, Luminal B, HER2-enriched, Basal-like, and Normal-like subtypes — directly informs treatment decisions. This article documents my research internship project at IIIT Kottayam, where I implemented Graph Convolutional Networks to perform this classification from multi-omics data using PyTorch Geometric."
                },
                {
                    type: "heading",
                    text: "Why Graph Neural Networks for Genomics?"
                },
                {
                    type: "paragraph",
                    text: "Gene expression data is inherently relational: genes do not act in isolation but as members of regulatory pathways and protein-protein interaction (PPI) networks. A GCN can encode this topology directly into its computation graph, allowing the model to learn not just from individual gene values but from their neighbourhood context in the biological network."
                },
                {
                    type: "heading",
                    text: "Dataset & Graph Construction"
                },
                {
                    type: "paragraph",
                    text: "The TCGA-BRCA dataset was used, containing 1,097 tumour samples with PAM50 labels and three omic layers: mRNA expression (20,502 genes), miRNA expression (1,881 features), and DNA methylation beta values (485,512 CpG sites). After variance-based filtering, each layer was reduced to the top 2,000 most variable features."
                },
                {
                    type: "paragraph",
                    text: "The patient similarity graph was constructed by computing pairwise cosine similarity of mRNA profiles and placing an edge between any two patients whose similarity exceeded a threshold of 0.85. This produced a sparse graph with 1,097 nodes and an average degree of 14.3. Node features for the baseline model were the 2,000 mRNA features."
                },
                {
                    type: "heading",
                    text: "Architecture — GCN Baseline"
                },
                {
                    type: "paragraph",
                    text: "The baseline GCN consists of two GCNConv layers (512 and 256 hidden units respectively), each followed by batch normalisation and ELU activation, then a dropout layer (p=0.4), and a final linear classifier outputting 5 logits. The model was trained with AdamW (lr=1e-3, weight_decay=1e-4) for 200 epochs using a stratified 80/10/10 train/val/test split."
                },
                {
                    type: "heading",
                    text: "Multi-Omics Fusion Pipeline"
                },
                {
                    type: "paragraph",
                    text: "Each omic layer is processed by a separate feature encoder (two-layer MLP with 512 hidden units). The encoded representations are concatenated and passed through a cross-attention module to learn inter-omics dependencies before being fed into the graph convolution layers. This late-fusion strategy allows each encoder to specialise while the attention layer learns how to weight the contributions of mRNA, miRNA, and methylation for each patient."
                },
                {
                    type: "heading",
                    text: "Results"
                },
                {
                    type: "paragraph",
                    text: "The mRNA-only baseline achieved 78.4% macro F1 on the test set. Adding miRNA pushed this to 83.1%. The full three-omics fusion model reached 87.6% macro F1, with the largest improvements in the HER2-enriched and Basal-like classes — which are historically the hardest to separate. The attention weights revealed that DNA methylation contributed most to Luminal A vs. Luminal B discrimination, while miRNA was critical for HER2 identification."
                },
                {
                    type: "heading",
                    text: "Lessons & Next Steps"
                },
                {
                    type: "paragraph",
                    text: "The primary challenge was the high dimensionality and low sample count — a classic genomics problem. Variance filtering and strong regularisation were essential. The HyperCLSA framework explored during the internship extends this approach with hypergraph convolutions that can model higher-order gene relationships; integrating that into this pipeline is the planned next step. Code is available on GitHub under GCN-implementation."
                }
            ]
        }
    ],
    contact: {
        email: "shawkathvimuhammed@gmail.com",
        phone: "+91 9946739471",
        location: "Kottayam, Kerala, India",
        social: {
            github: "https://github.com/shawkath73",
            linkedin: "https://www.linkedin.com/in/muhammed-shawkath-v-i-b246b6285",
            twitter: "https://x.com/TheMyst48853387"
        }
    }
};

export function DataProvider({ children }) {
    const [data, setData] = useState(initialData);

    useEffect(() => {
        // Load data from localStorage
        const savedData = localStorage.getItem('portfolioData');
        if (savedData) {
            try {
                setData(JSON.parse(savedData));
            } catch (e) {
                console.error('Error loading data:', e);
            }
        }
    }, []);

    const updateData = (section, newData) => {
        setData(prev => {
            const updated = { ...prev, [section]: newData };
            localStorage.setItem('portfolioData', JSON.stringify(updated));
            return updated;
        });
    };

    const addItem = (section, item) => {
        setData(prev => {
            const updated = {
                ...prev,
                [section]: Array.isArray(prev[section])
                    ? [...prev[section], { ...item, id: Date.now() }]
                    : prev[section]
            };
            localStorage.setItem('portfolioData', JSON.stringify(updated));
            return updated;
        });
    };

    const updateItem = (section, id, updatedItem) => {
        setData(prev => {
            const updated = {
                ...prev,
                [section]: prev[section].map(item =>
                    item.id === id ? { ...item, ...updatedItem } : item
                )
            };
            localStorage.setItem('portfolioData', JSON.stringify(updated));
            return updated;
        });
    };

    const deleteItem = (section, id) => {
        setData(prev => {
            const updated = {
                ...prev,
                [section]: prev[section].filter(item => item.id !== id)
            };
            localStorage.setItem('portfolioData', JSON.stringify(updated));
            return updated;
        });
    };

    return (
        <DataContext.Provider value={{ data, updateData, addItem, updateItem, deleteItem }}>
            {children}
        </DataContext.Provider>
    );
}

export function useData() {
    const context = useContext(DataContext);
    if (!context) {
        throw new Error('useData must be used within DataProvider');
    }
    return context;
}
