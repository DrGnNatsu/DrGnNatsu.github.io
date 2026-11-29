export type ServiceTier = {
  id: string
  name: string
  description: string
  features: string[]
  idealFor: string
}

export const services: ServiceTier[] = [
  {
    id: 'computer-vision',
    name: 'Computer Vision Engineering',
    description:
      'Designing and optimizing end-to-end visual perception systems—from multi-scale feature extraction and motion estimation to real-time detection and inference acceleration.',
    features: [
      'PyTorch & OpenCV vision model pipelines',
      'Real-time object detection & spatial rule engines',
      'Inference latency & accuracy optimization',
      'Quantization, pruning, and model compression for edge deployment',
    ],
    idealFor: 'Teams building real-time vision and video analytics products',
  },
  {
    id: 'ml-engineer',
    name: 'ML/AI Engineering',
    description:
      'Developing, training, and rigorously benchmarking machine learning models, reinforcement learning policies, and numerical simulation workflows with automated validation.',
    features: [
      'Model training, convergence & policy optimization',
      'Quantitative evaluation & benchmarking suites',
      'Automated regression & stress-testing harnesses',
      'Numerical simulation & data analysis (NumPy, Scikit-learn)',
    ],
    idealFor: 'R&D teams needing reliable model evaluation and reproducibility',
  },
  {
    id: 'ai-engineer',
    name: 'AI Engineering & Systems',
    description:
      'Translating research algorithms into production-ready software—bridging Python ML pipelines, robotics middleware, and scalable backend microservices.',
    features: [
      'FastAPI & Spring Boot RESTful microservices',
      'ROS 2 autonomous systems & simulation integration',
      'PostgreSQL data modeling & role-based access control',
      'Dockerized deployments & automated API testing',
    ],
    idealFor: 'Engineering teams shipping AI capabilities into production',
  },
]

export const engagementProcess = [
  {
    step: 1,
    title: 'Discovery',
    description:
      'We define the problem, success metrics, and constraints together.',
  },
  {
    step: 2,
    title: 'Prototype',
    description:
      'A working prototype validates the approach before full build.',
  },
  {
    step: 3,
    title: 'Build & Deploy',
    description: 'Production-grade implementation with monitoring and docs.',
  },
  {
    step: 4,
    title: 'Handoff',
    description: 'Knowledge transfer and optional ongoing support retainer.',
  },
]
