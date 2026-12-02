/* Sourced natural history; motion parameters are illustrative design choices. */
const TIDE_CATALOG={
  "sheep": {
    "name": "Costasiella kuroshimae",
    "group": "囊舌类 · Costasiellidae",
    "region": "日本琉球群岛有原始描述记录；同属近似种容易混淆。",
    "feature": "绿色背突带浅色尖端，白色头部带深色标记。",
    "habit": "与藻类相关的微型海蛞蝓；不属于裸鳃类。“叶羊”俗称也用于其他同属物种。",
    "animation": "低位小范围缓游，叶片轻摆。",
    "motion": {
      "speed": 14,
      "turn": 0.9,
      "zone": 0.72,
      "range": 0.22,
      "wave": 0.65,
      "surge": false
    },
    "sources": [
      {
        "label": "Sea Slug Forum · Australian Museum",
        "url": "https://www.seaslugforum.net/costkuro.htm"
      }
    ]
  },
  "bunny": {
    "name": "Jorunna parva",
    "group": "裸鳃类 · Discodorididae",
    "region": "日本有多处记录；旧资料中部分异地记录的鉴定仍有讨论。",
    "feature": "短小身体、细密表面突起；成对嗅角与后方鳃簇。",
    "habit": "底栖活动；“兔耳”外形来自嗅角，不是真正的耳朵。不同色型不可只凭颜色鉴定。",
    "animation": "低位连续探索，转弯较灵活。",
    "motion": {
      "speed": 18,
      "turn": 1.05,
      "zone": 0.76,
      "range": 0.25,
      "wave": 0.8,
      "surge": false
    },
    "sources": [
      {
        "label": "Sea Slug Forum · Australian Museum",
        "url": "https://seaslugforum.net/showall/joruparv.htm"
      },
      {
        "label": "JAMSTEC · 物种记录",
        "url": "https://www.godac.jamstec.go.jp/bismal/e/view/9024943"
      }
    ]
  },
  "dragon": {
    "name": "Glaucus atlanticus",
    "group": "裸鳃类 · Glaucidae",
    "region": "世界温带与热带海域。",
    "feature": "蓝银色身体，侧面伸出成组的指状背突。",
    "habit": "腹面朝上漂浮在海面，随风与洋流移动；取食僧帽水母等，并可保留其刺细胞。",
    "animation": "上层长距离漂移，转弯缓慢。",
    "motion": {
      "speed": 26,
      "turn": 0.33,
      "zone": 0.24,
      "range": 0.16,
      "wave": 0.45,
      "surge": false
    },
    "sources": [
      {
        "label": "Sea Slug Forum · Australian Museum",
        "url": "https://www.seaslugforum.net/find/glauatla"
      }
    ]
  },
  "ember": {
    "name": "Flabellinopsis iodinea",
    "group": "裸鳃类 · Flabellinopsidae",
    "region": "东太平洋；加利福尼亚及邻近海域有记录。",
    "feature": "紫色身体、橙色背突与红色嗅角。",
    "habit": "取食水螅；受扰时可以通过身体左右摆动离开底质游泳。旧资料名为 Flabellina iodinea。",
    "animation": "较明显的侧向起伏，速度呈缓慢脉冲。",
    "motion": {
      "speed": 27,
      "turn": 0.8,
      "zone": 0.49,
      "range": 0.5,
      "wave": 2,
      "surge": true
    },
    "sources": [
      {
        "label": "Sea Slug Forum · Australian Museum",
        "url": "https://www.seaslugforum.net/find/flabiodi"
      },
      {
        "label": "ITIS · 现用学名",
        "url": "https://www.itis.gov/servlet/SingleRpt/SingleRpt?search_topic=TSN&search_value=78654"
      }
    ]
  },
  "sakura": {
    "name": "Hypselodoris bullockii",
    "group": "裸鳃类 · Chromodorididae",
    "region": "热带西太平洋与东印度洋。",
    "feature": "粉紫色或浅色身体，浅色外套膜边缘，黄橙色嗅角与鳃。",
    "habit": "有取食海绵的记录；体色存在变化，不宜单凭配色判断物种。",
    "animation": "中低位宽弧巡游，保持舒缓节奏。",
    "motion": {
      "speed": 19,
      "turn": 0.5,
      "zone": 0.62,
      "range": 0.28,
      "wave": 0.85,
      "surge": false
    },
    "sources": [
      {
        "label": "Sea Slug Forum · Australian Museum",
        "url": "https://www.seaslugforum.net/find/hypsbull"
      },
      {
        "label": "WoRMS · 学名",
        "url": "https://www.marinespecies.org/aphia.php?id=560043&p=taxdetails"
      }
    ]
  },
  "violet": {
    "name": "Hypselodoris apolegma",
    "group": "裸鳃类 · Chromodorididae",
    "region": "西太平洋。",
    "feature": "浓紫色身体，白色外套膜边缘向内呈网状过渡，黄橙色嗅角和鳃。",
    "habit": "底栖海蛞蝓；与 H. bullockii 容易混淆，现作为独立物种收录。",
    "animation": "中低位缓游，较长的平顺路线。",
    "motion": {
      "speed": 20,
      "turn": 0.42,
      "zone": 0.65,
      "range": 0.3,
      "wave": 0.75,
      "surge": false
    },
    "sources": [
      {
        "label": "Sea Slug Forum · Australian Museum",
        "url": "https://www.seaslugforum.net/find/hypsapol"
      },
      {
        "label": "WoRMS · 学名",
        "url": "https://www.marinespecies.org/aphia.php?id=560044&p=taxdetails"
      }
    ]
  },
  "peacock": {
    "name": "Chromodoris lochi",
    "group": "裸鳃类 · Chromodorididae",
    "region": "热带西太平洋。",
    "feature": "蓝白色底色与深色纵纹，嗅角及鳃为单一浅色至粉橙色。",
    "habit": "有取食海绵的观察记录；与其他蓝白条纹近似种需要结合嗅角与鳃的特征区分。",
    "animation": "中层缓游，较稳定的前进速度。",
    "motion": {
      "speed": 23,
      "turn": 0.58,
      "zone": 0.55,
      "range": 0.24,
      "wave": 1,
      "surge": false
    },
    "sources": [
      {
        "label": "Sea Slug Forum · Australian Museum",
        "url": "https://seaslugforum.net/showall/chroloch.htm"
      }
    ]
  },
  "lemon": {
    "name": "Jorunna funebris",
    "group": "裸鳃类 · Discodorididae",
    "region": "热带印度洋—西太平洋。",
    "feature": "白色身体带深色斑环，嗅角和鳃深色；背面呈细颗粒质感。",
    "habit": "取食海绵，观察中常与食物海绵相伴。",
    "animation": "低位宽范围探索，较慢但持续前进。",
    "motion": {
      "speed": 16,
      "turn": 0.65,
      "zone": 0.79,
      "range": 0.2,
      "wave": 0.7,
      "surge": false
    },
    "sources": [
      {
        "label": "Sea Slug Forum · Australian Museum",
        "url": "https://www.seaslugforum.net/find/jorufune"
      }
    ]
  }
};
for(const [key,entry] of Object.entries(TIDE_CATALOG))Object.assign(TIDE_SPECIES[key],{name:entry.name,motion:entry.motion});
