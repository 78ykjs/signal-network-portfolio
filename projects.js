export const projects = [
  { id:'PRJ-01', name:'NEURAL SIGNAL', description:'面向工业信号的智能诊断与可解释分析系统。', technologies:['PYTHON','PYTORCH','FASTAPI'], stars:128, updatedAt:'2026.07', importance:1.35, position:[-2.7,1.3,0], relations:['PRJ-02','PRJ-05'], repositoryUrl:'https://github.com/' },
  { id:'PRJ-02', name:'DATA ORBIT', description:'高密度时序数据探索和多维可视化工作台。', technologies:['TYPESCRIPT','D3','WEBGL'], stars:94, updatedAt:'2026.05', importance:1.18, position:[0.2,2.1,-0.8], relations:['PRJ-01','PRJ-03','PRJ-06'], repositoryUrl:'https://github.com/' },
  { id:'PRJ-03', name:'EDGE VISION', description:'运行于边缘设备的轻量视觉识别实验框架。', technologies:['PYTHON','ONNX','OPENCV'], stars:76, updatedAt:'2026.03', importance:1.05, position:[2.8,1.0,0.5], relations:['PRJ-02','PRJ-04'], repositoryUrl:'https://github.com/' },
  { id:'PRJ-04', name:'SYSTEM ZERO', description:'模块化服务编排、观测与故障恢复工具集。', technologies:['GO','DOCKER','GRPC'], stars:61, updatedAt:'2025.12', importance:.95, position:[2.2,-1.6,-.5], relations:['PRJ-03','PRJ-05'], repositoryUrl:'https://github.com/' },
  { id:'PRJ-05', name:'FAULT ATLAS', description:'设备故障模式、特征和实验结果的知识图谱。', technologies:['PYTHON','NEO4J','REACT'], stars:83, updatedAt:'2026.06', importance:1.1, position:[-.6,-2.0,.7], relations:['PRJ-01','PRJ-04','PRJ-06'], repositoryUrl:'https://github.com/' },
  { id:'PRJ-06', name:'INTERFACE LAB', description:'面向工程数据产品的界面、动效与可用性实验。', technologies:['THREE.JS','REACT','CSS'], stars:47, updatedAt:'2026.04', importance:.9, position:[-3.0,-.8,-.8], relations:['PRJ-02','PRJ-05'], repositoryUrl:'https://github.com/' }
];
