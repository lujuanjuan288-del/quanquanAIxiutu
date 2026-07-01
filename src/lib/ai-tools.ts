// 基于龙门AI真实API的工具数据 (https://www.lmai888.com/lm/api/)

export interface ToolParamOption {
  name: string;
  value: string;
  displayName: string;
  addPowers: number;
  defaultValue: boolean;
}

export interface ToolParam {
  nodeKey: string;
  nodeName: string;
  fieldName: string;
  fieldType: "image" | "text" | "multiple" | "slider";
  required: number; // 0 or 1
  multipleValues?: ToolParamOption[];
  defaultValue?: string;
}

export interface AiTool {
  appId: number;
  appName: string;
  appCode: string;
  appDescription: string;
  typeName: string;
  powerCost: number;
  isHot: boolean;
  appIcon: string;
  canBatchProcess: boolean;
  nodeList: ToolParam[];
  appInstruction?: string;
}

export type ToolCategory = {
  typeName: string;
  tools: AiTool[];
};

// ============================================================
// 从 https://www.lmai888.com/lm/api/ai/applications/active/with-power 获取的真实数据
// ============================================================
export const aiTools: AiTool[] = [
  // === 室内精修 (typeId: 1) ===
  {
    appId: 55, appName: "室内精修(打光+平整床)", appCode: "mn018",
    appDescription: "全图精修，室内打光、修被子(平整)、去除杂物、统一色温、降低窗外曝光",
    typeName: "室内精修", powerCost: 50, isHot: false, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "571", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },
  {
    appId: 44, appName: "客房一键精修(自然光-被子蓬松版)🔥", appCode: "mn001",
    appDescription: "自然光风格客房精修，被子蓬松效果",
    typeName: "室内精修", powerCost: 50, isHot: true, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },
  {
    appId: 45, appName: "客房一键精修(自然光-被子平整版)🔥", appCode: "mn002",
    appDescription: "自然光风格客房精修，被子平整效果",
    typeName: "室内精修", powerCost: 50, isHot: true, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },
  {
    appId: 46, appName: "客房一键精修(打光-被子蓬松版)", appCode: "mn003",
    appDescription: "打光风格客房精修，被子蓬松效果",
    typeName: "室内精修", powerCost: 50, isHot: true, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },
  {
    appId: 47, appName: "客房一键精修（打光-被子平整版）", appCode: "mn004",
    appDescription: "打光风格客房精修，被子平整效果",
    typeName: "室内精修", powerCost: 50, isHot: true, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },
  {
    appId: 40, appName: "修床2.2自然蓬松版", appCode: "mn009",
    appDescription: "AI智能修床，自然蓬松效果，保留轻微褶皱感",
    typeName: "室内精修", powerCost: 50, isHot: true, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },
  {
    appId: 39, appName: "修床2.1光滑无褶皱版", appCode: "mn010",
    appDescription: "AI智能修床，光滑无褶皱效果",
    typeName: "室内精修", powerCost: 50, isHot: true, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },
  {
    appId: 43, appName: "平整床型（光滑）", appCode: "mn011",
    appDescription: "床型平整光滑处理",
    typeName: "室内精修", powerCost: 50, isHot: false, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },
  {
    appId: 42, appName: "蓬松床型(有轻微褶皱)", appCode: "mn012",
    appDescription: "床型蓬松处理，保留自然轻微褶皱",
    typeName: "室内精修", powerCost: 50, isHot: true, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },
  {
    appId: 38, appName: "自然光蓬松房型精修", appCode: "mn013",
    appDescription: "自然光下房型精修，蓬松床型效果",
    typeName: "室内精修", powerCost: 50, isHot: false, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },
  {
    appId: 37, appName: "自然光平整房型精修", appCode: "mn014",
    appDescription: "自然光下房型精修，平整床型效果",
    typeName: "室内精修", powerCost: 50, isHot: false, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },
  {
    appId: 36, appName: "公区精修", appCode: "mn015",
    appDescription: "酒店公区（大堂、走廊等）AI精修",
    typeName: "室内精修", powerCost: 50, isHot: false, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },
  {
    appId: 35, appName: "公区一键精修（打光+修脏）🔥", appCode: "mn016",
    appDescription: "公区打光+修脏一键完成",
    typeName: "室内精修", powerCost: 50, isHot: true, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },
  {
    appId: 34, appName: "卫生间精修", appCode: "mn017",
    appDescription: "卫生间AI精修，修正色温、修脏",
    typeName: "室内精修", powerCost: 50, isHot: false, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },
  {
    appId: 33, appName: "卫生间精修（修正色温+修脏）🔥", appCode: "mn019",
    appDescription: "卫生间色温修正+修脏一键完成",
    typeName: "室内精修", powerCost: 50, isHot: true, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },
  {
    appId: 22, appName: "一键打光", appCode: "mn020",
    appDescription: "AI智能打光，提升室内明亮度",
    typeName: "室内精修", powerCost: 50, isHot: false, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },
  {
    appId: 21, appName: "室内一键打光", appCode: "mn021",
    appDescription: "室内AI一键智能打光",
    typeName: "室内精修", powerCost: 50, isHot: false, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },
  {
    appId: 13, appName: "一键阳光", appCode: "mn022",
    appDescription: "AI智能识别并添加室内阳光效果",
    typeName: "室内精修", powerCost: 78, isHot: true, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },
  {
    appId: 32, appName: "一键修脏", appCode: "mn023",
    appDescription: "AI智能识别并去除画面中的污渍、杂物",
    typeName: "室内精修", powerCost: 50, isHot: false, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },
  {
    appId: 31, appName: "客房修脏（房型+卫生间）🔥", appCode: "mn024",
    appDescription: "客房+卫生间一键修脏",
    typeName: "室内精修", powerCost: 50, isHot: true, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },
  {
    appId: 20, appName: "8k室内高清放大", appCode: "mn025",
    appDescription: "AI超分辨率技术，将室内图片放大至8K",
    typeName: "室内精修", powerCost: 50, isHot: false, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },

  // === 外立面精修 (typeId: 2) ===
  {
    appId: 14, appName: "外立面精修（白天）", appCode: "lmw001",
    appDescription: "白天外立面的全面精修，去杂物、优化材质、校正透视",
    typeName: "外立面精修", powerCost: 115, isHot: true, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },
  {
    appId: 15, appName: "外立面精修（夜晚）", appCode: "lmw002",
    appDescription: "夜晚外立面的全面精修，灯光优化、去杂物",
    typeName: "外立面精修", powerCost: 115, isHot: true, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },
  {
    appId: 16, appName: "外立面日转夜", appCode: "lmw003",
    appDescription: "将白天外立面照片转为夜景效果",
    typeName: "外立面精修", powerCost: 78, isHot: true, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },
  {
    appId: 17, appName: "外立面精修白天", appCode: "lmw004",
    appDescription: "外立面白天精修",
    typeName: "外立面精修", powerCost: 115, isHot: false, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },
  {
    appId: 18, appName: "外立面精修夜晚", appCode: "lmw005",
    appDescription: "外立面夜景精修",
    typeName: "外立面精修", powerCost: 115, isHot: false, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },
  {
    appId: 19, appName: "日转夜", appCode: "lmw006",
    appDescription: "白天转夜景效果",
    typeName: "外立面精修", powerCost: 78, isHot: false, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },
  {
    appId: 11, appName: "外立面砍树去杂物", appCode: "lmw007",
    appDescription: "智能识别并移除遮挡建筑的树木和杂物",
    typeName: "外立面精修", powerCost: 78, isHot: false, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },
  {
    appId: 12, appName: "外立面去杂物", appCode: "lmw008",
    appDescription: "AI智能识别并去除外立面杂物",
    typeName: "外立面精修", powerCost: 78, isHot: false, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },
  {
    appId: 10, appName: "外立面点亮灯光", appCode: "lmw009",
    appDescription: "为外立面夜景智能点亮窗户灯光",
    typeName: "外立面精修", powerCost: 78, isHot: false, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },
  {
    appId: 9, appName: "外立面窗户亮灯", appCode: "lmw010",
    appDescription: "智能为外立面窗户添加亮灯效果",
    typeName: "外立面精修", powerCost: 78, isHot: false, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },
  {
    appId: 8, appName: "8k外立面放大", appCode: "lmw011",
    appDescription: "外立面图片8K超分辨率放大",
    typeName: "外立面精修", powerCost: 50, isHot: false, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },

  // === 通用 (typeId: 3) ===
  {
    appId: 58, appName: "image 2.0 官方版", appCode: "lmyy035",
    appDescription: "OpenAI Image 2.0 具备自主推理能力，支持高清输出、多语言清晰文字渲染，可生成风格统一商用视觉素材",
    typeName: "通用", powerCost: 100, isHot: true, appIcon: "", canBatchProcess: false,
    nodeList: [
      { nodeKey: "3", nodeName: "修改原图上传", fieldName: "image", fieldType: "image", required: 0 },
      { nodeKey: "1", nodeName: "参考图1", fieldName: "image", fieldType: "image", required: 0 },
      { nodeKey: "5", nodeName: "参考图2", fieldName: "image", fieldType: "image", required: 0 },
      { nodeKey: "6", nodeName: "参考图3", fieldName: "image", fieldType: "image", required: 0 },
      { nodeKey: "4", nodeName: "分辨率", fieldName: "resolution", fieldType: "multiple", required: 1, multipleValues: [
        { name: "2k", value: "2k", displayName: "2k", addPowers: 0, defaultValue: true },
        { name: "4k", value: "4k", displayName: "4k", addPowers: 25, defaultValue: false },
      ]},
      { nodeKey: "8", nodeName: "提示词输入", fieldName: "text", fieldType: "text", required: 1 },
    ],
    appInstruction: "AI 生图具备强随机性，画面效果高度依赖上传原图素材。不会写提示词的用户请勿使用此功能。",
  },
  {
    appId: 56, appName: "民宿风", appCode: "mn019",
    appDescription: "民宿风格AI修图",
    typeName: "通用", powerCost: 50, isHot: false, appIcon: "", canBatchProcess: false,
    nodeList: [
      { nodeKey: "20", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 },
      { nodeKey: "22", nodeName: "为窗户添加飘逸窗纱", fieldName: "启用2", fieldType: "multiple", required: 0, multipleValues: [
        { name: "有窗户", value: "true", displayName: "有窗户", addPowers: 0, defaultValue: true },
        { name: "无窗户", value: "false", displayName: "无窗户", addPowers: 0, defaultValue: false },
      ]},
      { nodeKey: "22", nodeName: "为电视添加黑白渐变画面", fieldName: "启用3", fieldType: "multiple", required: 0, multipleValues: [
        { name: "有电视或投影幕布", value: "true", displayName: "有电视或投影幕布", addPowers: 0, defaultValue: true },
        { name: "无", value: "false", displayName: "无", addPowers: 0, defaultValue: false },
      ]},
      { nodeKey: "22", nodeName: "保留原图床尾巾", fieldName: "启用4", fieldType: "multiple", required: 0, multipleValues: [
        { name: "有床尾巾", value: "true", displayName: "有床尾巾", addPowers: 0, defaultValue: true },
        { name: "无", value: "false", displayName: "无", addPowers: 0, defaultValue: false },
      ]},
      { nodeKey: "22", nodeName: "添加果盘、红酒等装饰品", fieldName: "启用5", fieldType: "multiple", required: 0, multipleValues: [
        { name: "添加果盘、红酒等", value: "true", displayName: "添加果盘、红酒等", addPowers: 0, defaultValue: true },
        { name: "不添加", value: "false", displayName: "不添加", addPowers: 0, defaultValue: false },
      ]},
      { nodeKey: "17", nodeName: "出图分辨率", fieldName: "resolution", fieldType: "multiple", required: 0, multipleValues: [
        { name: "2k", value: "2k", displayName: "2k", addPowers: 0, defaultValue: true },
      ]},
    ],
  },
  {
    appId: 57, appName: "提示词全能修图-全能修改版", appCode: "lmyy030",
    appDescription: "输入提示词，对图片进行任意修改",
    typeName: "通用", powerCost: 50, isHot: true, appIcon: "", canBatchProcess: false,
    nodeList: [
      { nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 1 },
      { nodeKey: "2", nodeName: "提示词输入", fieldName: "text", fieldType: "text", required: 1 },
    ],
  },
  {
    appId: 54, appName: "提示词全能修图-局部修改版", appCode: "lmyy031",
    appDescription: "通过提示词和涂抹区域，对图片局部进行修改",
    typeName: "通用", powerCost: 78, isHot: true, appIcon: "", canBatchProcess: false,
    nodeList: [
      { nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 1 },
      { nodeKey: "2", nodeName: "提示词输入", fieldName: "text", fieldType: "text", required: 1 },
    ],
  },
  {
    appId: 53, appName: "提示词全能修图-局部修改版2.0", appCode: "lmyy032",
    appDescription: "提示词局部修图2.0版本",
    typeName: "通用", powerCost: 50, isHot: false, appIcon: "", canBatchProcess: false,
    nodeList: [
      { nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 1 },
      { nodeKey: "2", nodeName: "提示词输入", fieldName: "text", fieldType: "text", required: 1 },
    ],
  },
  {
    appId: 52, appName: "提示词全能修图-多图融合参考版", appCode: "lmyy033",
    appDescription: "通过多张参考图和提示词，融合生成新图片",
    typeName: "通用", powerCost: 78, isHot: true, appIcon: "", canBatchProcess: false,
    nodeList: [
      { nodeKey: "1", nodeName: "修改原图上传", fieldName: "image", fieldType: "image", required: 1 },
      { nodeKey: "2", nodeName: "参考图上传", fieldName: "image", fieldType: "image", required: 1 },
      { nodeKey: "3", nodeName: "提示词输入", fieldName: "text", fieldType: "text", required: 1 },
    ],
  },
  {
    appId: 51, appName: "提示词全能修图-多图融合参考版2.0", appCode: "lmyy034",
    appDescription: "多图融合2.0版本",
    typeName: "通用", powerCost: 50, isHot: false, appIcon: "", canBatchProcess: false,
    nodeList: [
      { nodeKey: "1", nodeName: "修改原图上传", fieldName: "image", fieldType: "image", required: 1 },
      { nodeKey: "2", nodeName: "参考图上传", fieldName: "image", fieldType: "image", required: 1 },
      { nodeKey: "3", nodeName: "提示词输入", fieldName: "text", fieldType: "text", required: 1 },
    ],
  },
  {
    appId: 7, appName: "8k扩图", appCode: "lmyy028",
    appDescription: "AI智能扩图，8K分辨率输出",
    typeName: "通用", powerCost: 50, isHot: false, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },
  {
    appId: 6, appName: "地拍转航拍", appCode: "lmyy029",
    appDescription: "将地面拍摄的图片转为航拍视角",
    typeName: "通用", powerCost: 115, isHot: false, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },

  // === 室内氛围 (typeId: 4) ===
  {
    appId: 5, appName: "室内阳光", appCode: "lmf001",
    appDescription: "AI智能添加室内阳光效果，增强空间氛围",
    typeName: "室内氛围", powerCost: 78, isHot: false, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },
  {
    appId: 4, appName: "室内氛围(日落黄昏)", appCode: "lmf002",
    appDescription: "将室内图片转为日落黄昏氛围",
    typeName: "室内氛围", powerCost: 78, isHot: false, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },
  {
    appId: 3, appName: "室内氛围(蓝调夜景)", appCode: "lmf003",
    appDescription: "将室内图片转为蓝调夜景氛围",
    typeName: "室内氛围", powerCost: 78, isHot: false, appIcon: "", canBatchProcess: true,
    nodeList: [{ nodeKey: "1", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 }],
  },

  // === 民宿风（测试版beta）(typeId: 9) ===
  {
    appId: 2, appName: "民宿风（综合选项）", appCode: "lmb001",
    appDescription: "民宿风格综合选项，包含窗户纱帘、电视画面、床尾巾、果盘红酒等",
    typeName: "民宿风（测试版beta）", powerCost: 78, isHot: true, appIcon: "", canBatchProcess: false,
    nodeList: [
      { nodeKey: "20", nodeName: "图片载入", fieldName: "image", fieldType: "image", required: 0 },
      { nodeKey: "22", nodeName: "为窗户添加飘逸窗纱", fieldName: "启用2", fieldType: "multiple", required: 0, multipleValues: [
        { name: "有窗户", value: "true", displayName: "有窗户", addPowers: 0, defaultValue: true },
        { name: "无窗户", value: "false", displayName: "无窗户", addPowers: 0, defaultValue: false },
      ]},
    ],
  },

  // === 图生视频 (typeId: 10) ===
  {
    appId: 62, appName: "提示词全能视频—图生视频", appCode: "lmyy037",
    appDescription: "可单图或者多图生成视频，根据提示词进行视频生成",
    typeName: "图生视频", powerCost: 290, isHot: true, appIcon: "", canBatchProcess: false,
    nodeList: [
      { nodeKey: "5", nodeName: "上传图片1", fieldName: "image", fieldType: "image", required: 1 },
      { nodeKey: "43", nodeName: "上传图片2", fieldName: "image", fieldType: "image", required: 0 },
      { nodeKey: "45", nodeName: "上传图片3", fieldName: "image", fieldType: "image", required: 0 },
      { nodeKey: "47", nodeName: "上传图片4", fieldName: "image", fieldType: "image", required: 0 },
      { nodeKey: "49", nodeName: "上传图片5", fieldName: "image", fieldType: "image", required: 0 },
      { nodeKey: "8", nodeName: "生成视频时长", fieldName: "duration", fieldType: "multiple", required: 1, multipleValues: [
        { name: "5", value: "5", displayName: "5秒", addPowers: 0, defaultValue: true },
        { name: "10", value: "10", displayName: "10秒", addPowers: 290, defaultValue: false },
        { name: "15", value: "15", displayName: "15秒", addPowers: 580, defaultValue: false },
      ]},
      { nodeKey: "8", nodeName: "视频比例", fieldName: "ratio", fieldType: "multiple", required: 0, multipleValues: [
        { name: "16:9", value: "16:9", displayName: "16:9", addPowers: 0, defaultValue: true },
        { name: "9:16", value: "9:16", displayName: "9:16", addPowers: 0, defaultValue: false },
      ]},
      { nodeKey: "34", nodeName: "提示词输入", fieldName: "text", fieldType: "text", required: 1 },
    ],
    appInstruction: "视频生成具有强随机性，同样的提示词，每次生成的结果都会不一样。不能接受结果随机性的用户请勿使用该功能。",
  },
  {
    appId: 61, appName: "单图房型视频（测试版）", appCode: "lmyy036",
    appDescription: "用一张图片生成5-7个角度的房型展示视频",
    typeName: "图生视频", powerCost: 580, isHot: true, appIcon: "", canBatchProcess: false,
    nodeList: [
      { nodeKey: "5", nodeName: "上传图片", fieldName: "image", fieldType: "image", required: 0 },
      { nodeKey: "8", nodeName: "生成视频时长", fieldName: "duration", fieldType: "multiple", required: 1, multipleValues: [
        { name: "10", value: "10", displayName: "10秒", addPowers: 0, defaultValue: true },
        { name: "15", value: "15", displayName: "15秒", addPowers: 220, defaultValue: false },
      ]},
      { nodeKey: "36", nodeName: "视频分镜数量", fieldName: "cond", fieldType: "multiple", required: 1, multipleValues: [
        { name: "5个", value: "true", displayName: "5个", addPowers: 0, defaultValue: true },
        { name: "7个", value: "false", displayName: "7个", addPowers: 0, defaultValue: false },
      ]},
      { nodeKey: "8", nodeName: "视频比例", fieldName: "ratio", fieldType: "multiple", required: 1, multipleValues: [
        { name: "16:9", value: "16:9", displayName: "16:9", addPowers: 0, defaultValue: true },
        { name: "4:3", value: "4:3", displayName: "4:3", addPowers: 0, defaultValue: false },
        { name: "1:1", value: "1:1", displayName: "1:1", addPowers: 0, defaultValue: false },
        { name: "9:16", value: "9:16", displayName: "9:16", addPowers: 0, defaultValue: false },
      ]},
    ],
    appInstruction: "请选择精修图进行上传来保证最佳质量。视频生成具有强随机性。",
  },
];

// ============================================================
// 分类工具
// ============================================================
export function getToolsByCategory(category: string): AiTool[] {
  if (category === "all") return aiTools;
  if (category === "hot") return aiTools.filter((t) => t.isHot);
  return aiTools.filter((t) => t.typeName === category);
}

export function searchTools(query: string): AiTool[] {
  const q = query.toLowerCase();
  return aiTools.filter(
    (t) =>
      t.appName.toLowerCase().includes(q) ||
      t.appDescription.toLowerCase().includes(q) ||
      t.typeName.includes(q)
  );
}

export function getCategoryIcon(type: string): string {
  const icons: Record<string, string> = {
    "室内精修": "🏨",
    "外立面精修": "🏢",
    "通用": "🔧",
    "室内氛围": "🌅",
    "民宿风（测试版beta）": "🏡",
    "图生视频": "🎬",
  };
  return icons[type] || "🖼️";
}

export function getCategoryList(): string[] {
  const cats = new Set(aiTools.map((t) => t.typeName));
  return Array.from(cats);
}
