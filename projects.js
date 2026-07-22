export const projects = [
  { id:'项目-01', name:'神经信号', description:'面向工业信号的智能诊断与可解释分析系统。', technologies:['Python','PyTorch','FastAPI'], stars:128, updatedAt:'2026.07', importance:1.35, position:[-2.7,1.3,0], relations:['项目-02','项目-05'], repositoryUrl:'https://github.com/' },
  { id:'项目-02', name:'数据轨道', description:'高密度时序数据探索和多维可视化工作台。', technologies:['TypeScript','D3','WebGL'], stars:94, updatedAt:'2026.05', importance:1.18, position:[0.2,2.1,-0.8], relations:['项目-01','项目-03','项目-06'], repositoryUrl:'https://github.com/' },
  { id:'项目-03', name:'边缘视觉', description:'运行于边缘设备的轻量视觉识别实验框架。', technologies:['Python','ONNX','OpenCV'], stars:76, updatedAt:'2026.03', importance:1.05, position:[2.8,1.0,0.5], relations:['项目-02','项目-04'], repositoryUrl:'https://github.com/' },
  { id:'项目-04', name:'零号系统', description:'模块化服务编排、观测与故障恢复工具集。', technologies:['Go','Docker','gRPC'], stars:61, updatedAt:'2025.12', importance:.95, position:[2.2,-1.6,-.5], relations:['项目-03','项目-05'], repositoryUrl:'https://github.com/' },
  { id:'项目-05', name:'故障图谱', description:'设备故障模式、特征和实验结果的知识图谱。', technologies:['Python','Neo4j','React'], stars:83, updatedAt:'2026.06', importance:1.1, position:[-.6,-2.0,.7], relations:['项目-01','项目-04','项目-06'], repositoryUrl:'https://github.com/' },
  { id:'项目-06', name:'界面实验室', description:'面向工程数据产品的界面、动效与可用性实验。', technologies:['Three.js','React','CSS'], stars:47, updatedAt:'2026.04', importance:.9, position:[-3.0,-.8,-.8], relations:['项目-02','项目-05'], repositoryUrl:'https://github.com/' }
];
