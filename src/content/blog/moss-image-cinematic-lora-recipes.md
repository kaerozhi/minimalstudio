---
title: "Minimax H3 电影感基石，Moss Image 电影感 Lora 组合"
date: 2026-12-25
categories: [AI]
tags: ["Moss Image", "Lora", 电影感]
description: "一张好的参考图，可以决定一条视频的画质上限。"
photos:
  - https://media.kaerozhi.com/2026/12/519f44bccb95d506b623a25fc275ec40.png
---
很多新手同学学习 AI 视频，会下意识地觉得 Minimax H3 的工作流最重要，其次是提示词，所以就经常看到大佬的视频后面一堆互动评论：

- 大佬，工作流能不能分享一下啊？
- 大佬，提示词是什么？
  
工作流和提示词固然重要。但很多人拿到工作流之后——假如大佬很贴心，把工程包（工作流/提示词/参考图）全套分享出来，那还原概率还是很大的。但如果只有工作流，结果就很容易令人沮丧：出来的视频看上去……还是不怎么样，甚至有点垃圾？

所以这里有一个需要强调的因素就是：**参考图的质量**，这甚至是比工作流更靠前的变量，如果你有一张高质量的参考图，即使用 Minimax H3 官方提供的基础工作流，也可能输出不错的视频。

我还记得刚下载 Minimax H3 的时候，正好有一名痴迷周慧敏小姐的群友，每天在群里发周小姐的图，我就随手出了一张，跑出来我的 Minimax H3 初见杀：

<video controls class="video" poster="https://media.kaerozhi.com/2026/12/5cdfe0a2bd57d62565d9f0071ee82420.png">  
    <source src="https://media.kaerozhi.com/2026/12/1c3a6e1a84aa43966510702b8002762c.mp4" type="video/mp4">  
    <img src="https://media.kaerozhi.com/2026/12/5cdfe0a2bd57d62565d9f0071ee82420.png" />
</video>

那个时候的我对参数配置可谓一无所知（虽然现在知道的也不多），但回过头来看这条视频，却依然会被周小姐的笑颜击中。所以一条视频，除非你跑的步数太少，或者加速 lora 带来的损失太大，否则画质基本由参考图决定。

其他方面，底模是基石，提示词和 Lora 决定演出效果，工作流更多是根据个人操作习惯来优化流程，以及挂载各种节点以提升出片效率。

因为我早就从 Krea2 跳船到了 Moss，所以目前只能基于 Moss 来讲。出图有三个阶段：

- **避免瑕疵**。虽然都已经快到2027年了，但 Moss 的肢体错误还不能完全避免，这个模型对提示词的遵循度太高了，所以有时候不能太省略，很多没有描述的东西，它可能就不会给你画出来。跟 Agent 沟通好这一点，四肢应该在什么位置，摆什么动作，提示词里描述清楚，不要互相矛盾，基本上可以避免。
- **稳定品质**。Moss 有一点比较讨厌的是存在 Base 和 SFT 两个分支，两个分支的底模和 Lora 混着用就很容易出现没眼看的结果，需要适应一段时间，摸清底模和 Lora 的脾性，该弃用就弃用，有时候只是相性不合。适配的组合，出图品质还是有保障的。
- **提炼风格**。做视频还是需要一点美学的。虽然我也玩 AI，但 AI 感太强的视频基本上都是直接划走，已经不耐受了。

这也是这篇文章想要分享的主题，如何用 Moss Image 输出有品质、有风格的图，进而给 Minimax H3 图生视频一个良好的基石。

我的 Moss Image 工作流基本上就是标准工作流，没有双采加持，就是简简单单、朴实无华的八步单采。

我用的加速 Lora 是 `lodestones-8-steps-dmd2-lora.safetensors`，另外还有一个快速出图的四步 Lora 备选 `moss_sft_4step_chk60000_rank_64_lora_comfyui.safetensors`。不过四步的品质毕竟有损失，八步慢一些，但对我来说是效率与品质的平衡之选。

如果你对我的 Moss 工作流感兴趣，可以
[点击直接下载](https://media.kaerozhi.com/2026/12/f726e013c7d6e1d0425ef1e3cf370448.json)。

我的电影感 Lora 配方主要是以下三个：

## waxa Cinematic Style v2

![PixPin_2026-12-25_00-13-03.png](https://media.kaerozhi.com/2026/12/572e612139223c6b430ea4537a629455.png)

这是我自己训练的一个电影感 Lora，训练素材大多是光影感特别强烈的电影截图，所以对光线特别敏感，有时候控制不住的话会导致过曝和饱和度溢出，需要注意控光。

在我的组合里，默认权重是 1.0。

样图如下，仅挂载加速与角色 Lora，未加入其他风格 Lora：

:::gallery
![https://media.kaerozhi.com/2026/12/cc6e0b7c4e296f23678646c22772d183.png](https://media.kaerozhi.com/2026/12/cc6e0b7c4e296f23678646c22772d183.png)

![https://media.kaerozhi.com/2026/12/60f61c2f0fa2a5f52a8504b0de96c9cf.png](https://media.kaerozhi.com/2026/12/60f61c2f0fa2a5f52a8504b0de96c9cf.png)

![https://media.kaerozhi.com/2026/12/d4671554edd40566080e7766d862cb53.png](https://media.kaerozhi.com/2026/12/d4671554edd40566080e7766d862cb53.png)

![https://media.kaerozhi.com/2026/12/0c6a0bb04fbecf31e727834dd6527e9d.png](https://media.kaerozhi.com/2026/12/0c6a0bb04fbecf31e727834dd6527e9d.png)
:::

有条件可以直接 CivitAI 下载：

[https://civitai.red/models/3051657/waxa-cinematic-style](https://civitai.red/models/3051657/waxa-cinematic-style)

## MidJourney Chinese Aesthetics | MJCN 中式美学

![PixPin_2026-12-25_00-12-22.png](https://media.kaerozhi.com/2026/12/be4889b3f0a8911bddf1fcb0955055b2.png)

这是一个我非常喜欢的 Lora，但好像 B 站上面推荐的人不多。推荐比较多的还是 TJFilm / Fever Dream / Kook 观澜，Afterlight 最近也有人推了——但我对 Afterlight 的印象不太好，因为对脸的影响比较大。

光感非常好，过度柔和，人物美白美型，简直是完爆我自己的 waxa Cinematic Style，但它在一些暗调或者对比度极强的场景上，还是做不到那么强的电影感，可能是照片素材一般不会出现那么极端的黑场。

不过它有一个比较强的偏向，就是发型，如果不用提示词强调，那就会偏向蓬松的发型，发尾尤其是刘海一定会微卷。如果我们做人物资产需要直发造型，那就有一点讨厌了。这时候我倾向降低权重或者干脆关掉。

MJCN 对发型的影响可参考：

![未挂载 MJCN](https://media.kaerozhi.com/2026/12/d346c0264020a12ec23e241a3c989718.png)

![MJCN@0.5](https://media.kaerozhi.com/2026/12/f48b6b17e2be91c44342dc8748b0ab04.png)

![MJCN@1.0](https://media.kaerozhi.com/2026/12/f191082a7f295a79344a4552fc69c49e.png)

在我的组合里，MJCN 的默认权重是 0.5。

CivitAI 下载地址：

[https://civitai.red/models/2948991/midjourney-chinese-aesthetics-lora-or-mj?modelVersionId=3481446](https://civitai.red/models/2948991/midjourney-chinese-aesthetics-lora-or-mj?modelVersionId=3481446)

## Fever Dream Mood

![PixPin_2026-12-25_00-08-01.png](https://media.kaerozhi.com/2026/12/80e6558c9f77ae061fe52ab993f7338c.png)

Fever Dream 在 B 站上的知名度应该不低了，这里就从简略过。

在这个电影感组合里面，Fever Dream 主要提供胶片颗粒感和复古氛围。默认权重是 0.35，因为提得太高就会过分复古，氛围是到了，但画质会发虚。

## 三个 Lora 的特性对比

以下提供一组样图，除了加速和人物 Lora 之外，其他设置完全一样，三个 Lora 都是 1.0 权重，应该可以直观体现各自风格差异，依次是 waxa Cinematic / MJCN / Fever Dream。

第一组：

![waxa Cinematic Style v2](https://media.kaerozhi.com/2026/12/40c87b56263892dbda362c5aa3455e6c.png)

![MJCN](https://media.kaerozhi.com/2026/12/a0cf1be18a7518b738715d26e5951323.png)

![Fever Dream](https://media.kaerozhi.com/2026/12/84a555bee7a05eb1201d3885b58bf6eb.png)

第二组，这里 Fever Dream 复古画质比较明显：

![waxa Cinematic Style v2](https://media.kaerozhi.com/2026/12/faa1e91782c2a0ca92dea6734a0aa1c5.png)

![MJCN](https://media.kaerozhi.com/2026/12/c7ceab23beddd05fe75177e64a059d08.png)

![Fever Dream](https://media.kaerozhi.com/2026/12/00ecfcf74f07a7085cf23daf88fd50f6.png)

第三组，可以看出 waxa Cinematic 对戏剧性光源的强化：

![waxa Cinematic Style v2](https://media.kaerozhi.com/2026/12/cbf75d68860489d8690d2386a3138cd1.png)

![MJCN](https://media.kaerozhi.com/2026/12/549a1d2346418328e22faeedf2702eb3.png)

![Fever Dream](https://media.kaerozhi.com/2026/12/6eeba324d2f85a3db016e4ed15b670e6.png)

第四组，这里 waxa Cinematic 的饱和度已经溢出到天际：

![waxa Cinematic Style v2](https://media.kaerozhi.com/2026/12/05e3ef830e8da4d9f7808221566d4676.png)

![MJCN](https://media.kaerozhi.com/2026/12/519f44bccb95d506b623a25fc275ec40.png)

![Fever Dream](https://media.kaerozhi.com/2026/12/8478d1366a30fc32b760ac63604cc6c4.png)

可以看出 MJCN 其实是三者之中最均衡的一个，但是对电影感特别重要的戏剧性光影，可能还是需要 waxa Cinematic 来主导。

当然，每个人的偏好不同，灵活搭配三者的权重，调教出自己最理想的风格就好。根据题材，我也会随意加入其他 Lora，比如赛博朋克题材，没有相关 Lora 确实很难完美表现。

## 电影感 Lora 组合的效果对比

下面就开始样图对比，一组是默认仅挂载加速 Lora，另外一组挂载电影感 Lora 组合，看看有没有立竿见影的效果。大部分都锁定了 Seed，其他参数完全一致，不过最早跑的批次没注意锁定，但数量太多也懒得重跑了，随机 Seed 主要是构图会变化比较大，但风格的差异还是很容易看出来的。

第一组：

![默认仅加速](https://media.kaerozhi.com/2026/12/b4e9656032c573ca2feb71d83c942018.png)

![挂载电影感 Lora 组合](https://media.kaerozhi.com/2026/12/09c95caf6d2b28b2d4641ff42a64a67c.png)

第二组：

![默认仅加速](https://media.kaerozhi.com/2026/12/8b1bdfb5fff6706b37706e0309851120.png)

![挂载电影感 Lora 组合](https://media.kaerozhi.com/2026/12/9fe358e684fb8d97851863a88f4427ad.png)

第三组：

![默认仅加速](https://media.kaerozhi.com/2026/12/d04de37c2fcb4c03277d536bd7f1065d.png)

![挂载电影感 Lora 组合](https://media.kaerozhi.com/2026/12/c4a07b8c5e3ff62bc5d6df3a71e26557.png)

第四组：

![默认仅加速](https://media.kaerozhi.com/2026/12/62d52e20bcf7715f493c668be1943b33.png)

![挂载电影感 Lora 组合](https://media.kaerozhi.com/2026/12/e0b7a6c06a9bdd9b9ca7da416fe9a3ac.png)

第五组：

![默认仅加速](https://media.kaerozhi.com/2026/12/c99ec913bf0a4c56ce879012e4cd392e.png)

![挂载电影感 Lora 组合](https://media.kaerozhi.com/2026/12/07f405d020a11ebe74a7c0b191afb027.png)

不能说加入电影感组合的图就一定比原图好，比如芦苇白鹤的那张，原图更有国画那种空旷萧瑟的留白韵味，但挂载电影感 Lora 之后，所有图的配色、光影甚至构图都发生了微妙的变化，电影那种油润的氛围感油然而生。

## 高质量角色 Lora 的必要性

不过有一个问题却不是光靠电影感 Lora 就能解决的，那就是人物 AI 脸的问题。所以我一直很推荐去下一点人物 lora 或者说脸模，可以很好地规避通用 AI 脸的问题——毕竟有些脸真是一眼 AI，毕竟刷到的机率太大了。

我自己就屯了很多脸模，但因为涉及到明星或者网红，所以没办法在这里分享。我的做法一般是用两到三个脸模融合，调配不同的权重以取得和谐的搭配。但融太多可能会崩，所以除了 lora 本身的素质要好意外，lora 之间的相性也有微妙的适配性。

这里同样展示几组样图，以体现角色 lora 带来的改变：

第一组：

![默认仅加速](https://media.kaerozhi.com/2026/12/fe03692a37ef41771d2b94bd8990c68d.png)

![挂载电影感组合](https://media.kaerozhi.com/2026/12/ffd2b8d49c0ca82228860605c754d327.png)

![挂载脸模](https://media.kaerozhi.com/2026/12/b17d04f8a1b9229790a85678e12d8258.png)

第二组：

![默认仅加速，原提示词就是一张二次元插画，所以套用这套 lora 组合可以直接把二次元转换成真人写实风格](https://media.kaerozhi.com/2026/12/1a72adfc4bdbb27689e9aec5d36b24d4.png)

![挂载电影感组合](https://media.kaerozhi.com/2026/12/1347f765e0ca958c0708acc1f3d5f5df.png)

![挂载脸模](https://media.kaerozhi.com/2026/12/3e77b78496eeacb1a535ed2a3e028dc6.png)

第三组：

![默认仅加速](https://media.kaerozhi.com/2026/12/ec887bc9f03a564f703711b9e8b6dbee.png)

![挂载电影感组合](https://media.kaerozhi.com/2026/12/e921450185daea3b99551a70327afdf5.png)

![挂载脸模](https://media.kaerozhi.com/2026/12/a039127b39bb5f87b49c0d04b6cc4f0b.png)

国内的[魔搭网](https://modelscope.cn/aigc/models?modelType=LoRA&tag=character-enhancement)上就有非常多的脸模可以下载，国外的 CivitAI 上也有不少，但政策要严格很多，只能发虚拟角色，不能发真人模型。大家可以上去翻翻看，总能找到自己喜欢的。

Huggingface 上还有一个库，叫 [GirlsLike LoRA 模型库](https://huggingface.co/spaces/ifmylove2011/girlslike_lora_gallery)，可以直接人名索引，可能效率更高一点。

如果你对国际明星更感兴趣，则有另一个定位相同的库，叫 [Mal's Models](https://huggingface.co/spaces/malcolmrey/browser)，这个库的优势是男女都有，也有部分东亚脸。

---

度娘链接：

https://pan.baidu.com/s/1JyvY4QzQEt3HfcBNKfh2gw?pwd=k6xs 

最后我在 Bilibili 发布了这篇文章的视频版，内容大致差不多，但讲解节奏稍有不同，毕竟文字版修改起来更简单，最后的定稿与最初的提纲稍稍有些不一样。

[https://www.bilibili.com/video/BV1i9S8zHEpU/](https://www.bilibili.com/video/BV1i9S8zHEpU/)

希望能对 AI 玩家有所帮助，以后也尽量多分享。