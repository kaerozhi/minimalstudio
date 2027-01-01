---
title: "为什么我的角色 LoRA 表现不佳？MOSS 脸模兼容性横评"
date: 2027-01-01
categories:
  - AI
tags:
  - 分享
  - Moss Image
  - LoRA
  - 横评
description: "我测试了 7 款加速 LoRA、10 款特调底模、14 款风格 LoRA，希望能找到答案"
photos:
  - https://media.kaerozhi.com/2027/01/5b4674364d9416df8a0b10455880ffdd.png
---

上一期我分享了 [MOSS Image 电影感 LoRA 组合](/blog/moss-image-cinematic-lora-recipes/)，建议用角色 LoRA 破除人物的 AI 感。但评论区不少同学反馈：**挂了角色 LoRA 之后，出来的脸还是不对劲，效果不佳。**

问题到底出在谁身上？是加速 LoRA、特调底模，还是叠加的写实风格 LoRA 在偷偷改脸？

这一期我干脆做了一轮硬核横向评测——用 **纯白、中性灰、纯黑** 三种不同亮度的棚拍背景严格控制变量，把 **7 款加速 LoRA、10 款特调底模、14 款常用写实风格 LoRA** 全部拉出来排一遍，按「从夯到拉」给大家一份最直观的参考。

---

## 一、控制变量与基准参照点

为了既看清五官骨相还原，又兼顾从亮到暗的环境光线渲染，本轮评测统一锁定：

- **官方参照基准**：`MOSS-Image-SFT (INT8)` · **50 步 · CFG 3.5**
- **锁定角色模特**：大家都熟悉的刘小姐（`lyfV2_c2-st10000`，权重 `1.0`）
- **三背景控制变量**：纯白 / 中性灰 / 纯黑，固定同一种子（Seed `20261231`）

这里要说明一下：设官模 50 步作为基准，**并不是说官模就一定好看**——说实话官模直出观感确实平平无奇，当初 MOSS 刚出来时大家也觉得不如 Krea2，但它胜在干净、没有额外风格偏移，拿来当脸部还原度的「标尺」非常合适。

![官方基准参照：MOSS SFT INT8 50 步（CFG 3.5）](https://media.kaerozhi.com/2027/01/28b52552dbf6e5fb5bb4828de963fd73.png)

---

## 二、第一轮：7 款加速 LoRA 横评

固定官模 SFT（INT8），CFG 1，统一跑 8 步或 4 步。

先说结论：**如果你最在乎人脸还原度，首选 `DMD Latest`（1.19 GB），直接给夯。** 从纯白到纯黑的环境渲染非常扎实，没有奇怪的偏色或过曝。

另外让我非常意外的是两款超级迷你黑马：**4.7 MB 的 `DMD Rank1`** 和 **16.9 MB 的 `Turbo v1 Rank4`**——这么小的体积能守住这个还原度和观感，双双给到**顶级**，硬盘吃紧的同学完全可以冲。

:::gallery
![DMD Latest（夯）：明暗渲染扎实，还原度首选](https://media.kaerozhi.com/2027/01/edaf270c771a4064ccdf1d43cc36bd7c.png)

![Lodestones DMD2（人上人）：明显偏亮，有过曝美白倾向](https://media.kaerozhi.com/2027/01/d12d7640e66476fe141ed483fb0c54a5.png)
:::

### 一个容易忽略的坑：过曝叠加翻车

我之前最常用的其实是 `Lodestones DMD2`，但这次三背景拉出来一对比就发现——**它和 `4step v2.0 Rank1` 都有明显的偏亮过曝倾向**。

单看可能觉得有点「美白提亮」效果，但问题在于：**很多特调底模本身就融合了风格 LoRA，自带美白或提亮倾向**；如果你的加速 LoRA 也偏过曝，两者叠在一起就很容易过曝成灾难。

不过 `4step v2.0 Rank1` 有个实打实的优点就是**快**——在我本机跑一张 2.5MP 的图，`DMD Latest` 8 步大概 10 秒左右，换 4 步能直接压到 **5–6 秒**，需要快速抽卡试构图时依然很好用。

### 第一轮「从夯到拉」汇总

| 评级 | 模型名称 | 步数 / 体积 | 实测简评 |
| :--- | :--- | :--- | :--- |
| **夯** | **DMD Latest** | 8 步 · 1.19 GB | 明暗环境渲染顶级，稳脸闭眼冲（与 DMD 0.7 同哈希） |
| **顶级** | **DMD Rank1** | 8 步 · 4.7 MB | 超迷你体积黑马，还原度稳，肤质略逊 Latest |
| **顶级** | **Turbo v1 Rank4** | 8 步 · 16.9 MB | 体积小表现惊艳，性价比极高 |
| **人上人** | **Lodestones DMD2** | 8 步 | 还原 OK，但明显偏亮易叠爆曝光 |
| **人上人** | **4step v2.0 Rank1** | 4 步 | 出图极快（5–6s），略过曝、细节微损 |
| **NPC** | **OmniTurbo v2** | 8 步 | 虽然美，但微妙地换了个人 |
| **拉完了** | **4step Distill r64** | 4 步 | 明显变脸，不建议用 |

---

## 三、第二轮：10 款特调底模横评

选对加速 LoRA 能稳住底子，**但真正剧烈改脸的往往在底模这一层**。本轮统一挂 `DMD Latest`、CFG 1、8 步、同种子横向对比。

### 开场特别说明：为什么排除猫佬（catlover 1937）的 Moody Moss Mix？

在正式进入第二轮前，先交代一款社区人气极高的特调底模——著名大佬 **catlover 1937** 发布的 **Moody Moss Mix** 系列。

该系列的最大特征就是默认脸模是一位极具辨识度的**小圆脸可爱甜妹**（社区别名也直接叫「**小圆脸**」），直出非常讨喜。但也正因为这个「小圆脸」底层脸模的权重特别强，挂载外部角色 LoRA 时脸模兼容性会比较受限，因此本次脸部还原度横评未将其纳入评比范围。

![catlover 1937 · Moody Moss Mix 示例（标志性小圆脸甜妹默认脸模）](https://media.kaerozhi.com/2027/01/6b87dfd2cb17992cedaaa9878de53252.jpg)

### 第一梯队：PornMaster v1 稳居夯位，绮真 V4 守住底子

- **PornMaster v1（夯）**：我日常最常用、也是本轮最稳的底模。为什么一直用 v1 而不是 v2/v3？很简单，v2/v3 收费太贵买不起（有条件的同学 v2/v3 当然也可以用），而且我更偏爱纯 **SFT** 分支而不是 SFT+Base 的 Mix 版本——因为社区绝大多数角色 LoRA 都是基于 SFT 练的，SFT 底模天然兼容性更好。
- **Moss 绮真 V4（顶级）**：走国人喜欢的真人磨皮美化路线，但难得的是**把角色原来的骨相底子守住了**。
- **Jade Moss 1.2（人上人）**：和绮真类似的美化打光路线，但画质对比绮真偏软。
- **Dirty-Moss V3（人上人）**：非常流行的一款，单论照片写实质感其实能给夯，但五官气质已经微偏，按脸模还原度标尺只能给人上人。

:::gallery
![PornMaster v1（夯）：免费且 SFT 兼容性极强，角色骨相锁死](https://media.kaerozhi.com/2027/01/3b2be7e0ef9689d1b461afced8233556.png)

![Moss 绮真 V4（顶级）：真人美化磨皮，但依然守住了原脸底子](https://media.kaerozhi.com/2027/01/3481cd167ab196a7e854ab16f87f7412.png)
:::

### 偏移改脸与重磅避坑：暗藏内置加速翻车实锤

往下的模型五官气质就开始明显飘了：
- **NPC 组**：`CatPony 东亚 v4` 偏网红脸；`RawLight v2.0` 柔焦过重且很难再叠其他风格 LoRA；`IntoRealism V2` 有点「小镇青春版」刘小姐的味道；`Moss v0 SFW` 基本已经换人。
- **拉完了**：`WinPic 1.2` 与 `Stable Yogi V2.5`（疑似需要特殊参数或内置加速，懒得单独折腾）。

此外本轮还抓出两款**文件名没写 Turbo、却暗藏内置加速**的底模：**`AsianJuggernauts FP8`** 和红潮大佬的 **`RedCraft v6`**（官方特殊配方为 CFG 2 / 5 步 / `er_sde`）。如果按常规流程再叠挂一层 DMD 加速 LoRA，就会触发双重蒸馏直接崩坏；**把 DMD 摘掉立刻恢复正常**：

:::gallery
![RedCraft v6 叠挂 DMD Latest：双重蒸馏直接崩坏](https://media.kaerozhi.com/2027/01/f5bfcb3f7969d70bb3fa4e36c4fda2bf.png)

![RedCraft v6 摘掉 DMD 后：画面立刻恢复正常](https://media.kaerozhi.com/2027/01/8c22ddcc0829f5766532153cbf04fdd1.png)
:::

如果你像我一样有一套固定工作流不想为单个底模反复调参，这两款记得避坑（喜欢它们的风格可以单独建套专用配置）。

### 第二轮「从夯到拉」汇总

| 评级 | 底模名称 | 实测简评 |
| :--- | :--- | :--- |
| **夯** | **PornMaster v1** | 没得说，免费 SFT 兼容性顶级，还原度最稳 |
| **顶级** | **Moss 绮真 V4** | 真人美化打光，但守住了原脸底子 |
| **人上人** | **Jade Moss v1.2** | 美化路线，画质相比绮真偏软 |
| **人上人** | **Dirty-Moss V3** | 照片质感很夯，但五官有偏移 |
| **NPC** | **CatPony 东亚 v4** | 好看但偏网红脸，已不是原模特 |
| **NPC** | **RawLight v2.0** | 柔焦过重，难兼容其他风格 LoRA |
| **NPC** | **IntoRealism V2** | 小镇青春版刘小姐 |
| **NPC** | **Moss v0 SFW** | 基本变脸 |
| **拉完了** | **WinPic 1.2** | 崩坏不可用 |
| **拉完了** | **Stable Yogi V2.5** | 底子偏移，疑似需特调参数 |
| *剔除避坑* | *AsianJuggernauts / RedCraft v6* | 暗藏内置加速，叠挂 DMD 必崩，不参与常规评比 |
| *特别说明* | *Moody Moss Mix（catlover 1937）* | 小圆脸默认权重极强，角色脸模兼容性受限，未纳入评比 |

---

## 四、第三轮：14 款常用写实风格 LoRA 横评

统一条件：官模 SFT + `DMD Latest`，每个写实风格 LoRA 全部拉到 **权重 1.0** 硬碰硬实测改脸程度。

### 唯二守住还原度的狠角色

- **Waxa Cinematic v2（夯）**：我自己训练的电影感 LoRA，虽然有点不要脸（哈哈），但三底实测下来它在权重 `1.0` 下不仅守住了原脸，从纯白到纯黑的明暗光线渲染也最到位。
- **Moss-RAWsome（顶级）**：偏摄影原片质感的写实增强 LoRA，质感扎实且脸模还原非常稳。

:::gallery
![Waxa Cinematic v2（夯）：权重 1.0 守住原脸，明暗光影到位](https://media.kaerozhi.com/2027/01/32fd16c82b748c92f2b69108d62e4bf8.png)

![Moss-RAWsome（顶级）：摄影原片质感扎实，还原稳健](https://media.kaerozhi.com/2027/01/fdcd925fc7f22aa0eccddbd860f8e748.png)
:::

### 强风格降权实战建议

- **人上人三款（极讨喜，但 1.0 会改脸，实战建议降权）**：
  - **`MJCN 中式美学`**：太好看了，但 1.0 直接变成另一种「天仙」，建议降到 **0.5 左右**；
  - **`TJFilm v3`**：非常符合国人审美，同样偏软改脸，建议降权使用；
  - **`Fever Dream`**：明显压曝光、人脸略偏欧美化，想要胶片氛围又不想丢原脸，建议压到 **0.35–0.5**。
- **NPC 组（1.0 下改脸明显）**：
  - `Midjourney Style` 眉眼气势还在，但脸型直接拉成大方脸（有点像巩俐），要用的话必须降到 **0.35–0.5 以下**；
  - `MrPopo Further` 提画质我个人很爱，但脸模还原只能给 NPC；
  - `ViRealism SP` 1.0 写实过头，前面有「小镇青春版」，这个直接成「村里版刘小姐」了；
  - 我自己之前练的 `Waxa 中画幅 v2` 漂亮但也没守住脸，后续会重炼新版；
  - 其余 `Cinematic Photo`、`Afterlight v1`、`35mm Film v2`、`JPFilm` 均在 1.0 下出现明显改脸。
- **拉完了**：最意外的是 **`KOOK 观澜`**，在我这套标准环境里画质明显发虚柔焦，只能给到拉完了。

### 第三轮「从夯到拉」汇总

| 评级 | 风格 LoRA 名称 | 权重 1.0 实测简评 |
| :--- | :--- | :--- |
| **夯** | **Waxa Cinematic v2** | 自研电影感，守住原脸且明暗渲染到位 |
| **顶级** | **Moss-RAWsome** | 摄影原片写实增强，稳健扎实 |
| **人上人** | **MJCN 中式美学** | 太好看，1.0 会改脸，建议降权至 `0.5` |
| **人上人** | **TJFilm v3** | 符合国人审美，略软改脸，建议降权 |
| **人上人** | **Fever Dream** | 压曝光偏欧美化，建议降权至 `0.35–0.5` |
| **NPC** | **Cinematic Photo / Afterlight v1 / 35mm Film v2** | 1.0 权重下五官气质明显偏移 |
| **NPC** | **Midjourney Style** | 眉眼在但变大方脸，需大幅降权至 `0.35–0.5` |
| **NPC** | **MrPopo Further** | 提画质极好，但角色脸模还原偏弱 |
| **NPC** | **ViRealism SP** | 1.0 写实过头成「村里版」，必须降权 |
| **NPC** | **Waxa 中画幅 v2** | 画面漂亮但改脸，待重炼 v3 |
| **NPC** | **JPFilm step2500** | 半写实很多人爱，但还原度排 NPC |
| **拉完了** | **KOOK 观澜** | 明显发虚柔焦，画质表现不佳 |

---

## 五、一图抄作业：三步排查与最稳稳脸配方

以后挂了角色 LoRA 觉得脸不对劲，按这三步排查就够了：

1. **选不改脸的 SFT 底模**：首选 **`PornMaster v1`**（免费稳脸），想要真人美化打光选 **`Moss 绮真 V4`**；
2. **选稳曝光的加速 LoRA，别叠双层加速**：首选 **`DMD Latest`**，省硬盘换 **`Turbo v1 Rank4` (16.9 MB)** 或 **`DMD Rank1` (4.7 MB)**；遇到 `AsianJuggernauts` / `RedCraft v6` 这类内置加速底模记得摘掉 DMD；
3. **强风格 LoRA 适当降权**：主风格用 **`Waxa Cinematic v2`** 或 **`Moss-RAWsome`** 稳底，叠加 `MJCN` / `TJFilm` / `Fever Dream` 时权重压到 **`0.35–0.5`**。

最后，祝所有朋友 **2027 新年快乐，出图不崩脸！**

![Happy new year~](https://media.kaerozhi.com/2027/01/b590ad189a82c16807f403618c5e93b4.png)


---

## 资源速查

- **前作电影感配方详解**：[Minimax H3 电影感基石，Moss Image 电影感 Lora 组合](/blog/moss-image-cinematic-lora-recipes/)
- **Waxa Cinematic Style v2（CivitAI）**：[https://civitai.red/models/3051657/waxa-cinematic-style](https://civitai.red/models/3051657/waxa-cinematic-style)
- **MidJourney Chinese Aesthetics / MJCN（CivitAI）**：[https://civitai.red/models/2948991/midjourney-chinese-aesthetics-lora-or-mj?modelVersionId=3481446](https://civitai.red/models/2948991/midjourney-chinese-aesthetics-lora-or-mj?modelVersionId=3481446)
- **最稳三夯组合速记**：`PornMaster v1` + `DMD Latest`（或 `Turbo v1 Rank4`）+ `Waxa Cinematic v2`（或 `Moss-RAWsome`）

度娘链接:
https://pan.baidu.com/s/1BBrMoNMVo8nm3PL0o93TMg?pwd=bhtd 
提取码: bhtd ，含所有lora及个人比较推荐的底模，还有本人常用的moss工作流。