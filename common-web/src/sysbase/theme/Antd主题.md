# Antd 主题变量参考

适用版本：**Ant Design 6.6.6**（本项目实际安装版本）。整理日期：2026-10-28。

本文件依据已安装包的 TypeScript 类型声明及其中文注释整理。覆盖 **495 个全局 token**、**70 个组件配置键**和 **627 个组件专属 token**，包括兼容名称、弃用项和明确标记的内部配置；不是只列配色。组件专属数量按配置键计数，同一变量可能由多个组件复用。

“所有”以本版本的 ThemeConfig、AliasToken 和 ComponentTokenMap 可配置类型为边界，不包含内部 FullToken 临时计算字段、组件业务 props、v4 Less 变量，也不包含其他版本新增变量。专属变量为空的组件也逐一列出。

用途说明优先采用包内中文注释；弃用名称的解释来自替代变量，预设色板名称按映射类型逐项展开。类型可接受不代表每个组件都实际消费该 token；最终效果需以组件样式实现为准。默认值受亮色、暗色、紧凑算法和继承配置影响，因此不把某个默认主题的值当作通用默认值。

## 目录

- [配置方式与作用域](#配置方式与作用域)
- [主题配置开关](#主题配置开关)
- [全局变量](#全局变量)
- [组件索引](#组件索引)
- [各组件专属变量](#各组件专属变量)
- [共享配置的组件与子组件](#共享配置的组件与子组件)
- [仅修改配色的使用说明](#仅修改配色的使用说明)
- [来源与核对范围](#来源与核对范围)

## 配置方式与作用域

全局路径为 `theme.token.变量名`；组件局部路径为 `theme.components.组件名.变量名`。组件配置可以同时覆盖该组件的专属 token 和全局 token，但只有组件实际使用的变量才产生效果。以下组件表只列专属 token，公共的 495 个变量参见全局表，避免在每个组件下重复。

Seed Token 是算法输入；Map Token 是颜色、尺寸等推导结果；Alias Token 在前两者上补充语义别名。`ThemeConfig.token` 使用 `Partial<AliasToken>`，包含这些继承而来的变量。只修改基础主色时，算法会推导其相关色阶；手动覆盖派生变量时，需自行保证不同状态协调。

组件级 `algorithm` 默认不启用独立推导；设置为 `true` 可使用当前主题算法，也可传入自定义算法或算法数组。嵌套 ConfigProvider 默认继承外层主题，局部未设置的值继续继承。静态 `message.xxx`、`Modal.xxx`、`notification.xxx` 不能直接读取当前 Provider 上下文；需要上下文主题时使用对应 hooks 或 App 提供的实例。参见 [Ant Design 官方主题文档](https://ant.design/docs/react/customize-theme/)。

`CSSProperties['…']` 是 React CSS 属性类型；长度是否接受数字或字符串以每行类型为准。数字并不都表示 px，例如字号、间距通常表示像素，行高可能是无单位倍数，透明度为比例。

`components` 内的键区分大小写，例如 `Button`、`InputNumber`。

```tsx
import { ConfigProvider } from 'antd';
import type { ThemeConfig } from 'antd';

const theme: ThemeConfig = {
  token: {
    colorPrimary: '#6d5dfc', // 全局品牌主色
    colorBgLayout: '#f0f0f3', // 页面布局底色
  },
  components: {
    Button: {
      defaultBg: '#f0f0f3', // 按钮专属 token：默认按钮背景
      colorText: '#333333', // 局部全局 token：只在 Button 作用域覆盖
    },
  },
};

// 在组件中使用：
// <ConfigProvider theme={theme}>{children}</ConfigProvider>
```

## 主题配置开关

以下是 theme 根对象的配置项，不能写到 token 内；它们不是设计颜色变量。这些根配置项均为可选项；inherit、hashed 默认 true，zeroRuntime 默认 false，algorithm 默认使用 defaultAlgorithm。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `token` | <code>Partial&lt;AliasToken&gt;</code> | 用于修改 Design Token。 | — |
| `components` | <code>ComponentsConfig</code> | 用于修改各个组件的 Component Token 以及覆盖该组件消费的 Alias Token。 | — |
| `algorithm` | <code>MappingAlgorithm &#124; MappingAlgorithm[]</code> | 用于修改 Seed Token 到 Map Token 的算法。 | — |
| `inherit` | <code>boolean</code> | 是否继承外层 `ConfigProvider` 中配置的主题。 | — |
| `hashed` | <code>boolean</code> | 是否开启 `hashed` 属性。如果你的应用中只存在一个版本的 antd，你可以设置为 `false` 来进一步减小样式体积。 | 起始版本 5.0.0 |
| `cssVar` | <code>{ prefix?: string; key?: string; }</code> | 开启 CSS 变量模式，配置可继承；子项见下表。 | 起始版本 5.12.0 |
| `zeroRuntime` | <code>boolean</code> | 开启零运行时模式，不会在运行时产生样式，需要手动引入 CSS 文件。 | 起始版本 6.0.0 |

### cssVar 子项与组件算法

| 路径 | 类型 | 说明 |
| --- | --- | --- |
| `theme.cssVar.prefix` | `string` | CSS 变量前缀，默认 ant。 |
| `theme.cssVar.key` | `string` | 主题唯一标识；React 18 以下需手动设置。 |
| `theme.components.组件名.algorithm` | `boolean &#124; MappingAlgorithm &#124; MappingAlgorithm[]` | 组件级 token 推导开关或算法；true 使用当前主题算法，false 不独立推导。 |

MappingAlgorithm 是从基础 token 推导映射 token 的函数；可使用 antd.theme.defaultAlgorithm、darkAlgorithm、compactAlgorithm 或算法数组。本版本类型中 cssVar 是可选配置对象，不把其他版本的布尔写法混入本表。

## 全局变量

以下所有行均可写在 `theme.token` 中，也可在消费该变量的组件配置中局部覆盖。分类依据变量声明所属接口；跨接口继承已展开、按名称去重。

### 语义别名 Alias Token（82 项）

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `colorFillContentHover` | <code>string</code> | 控制内容区域背景色在鼠标悬停时的样式。 | — |
| `colorFillAlter` | <code>string</code> | 控制元素替代背景色。 | — |
| `colorFillContent` | <code>string</code> | 控制内容区域的背景色。 | — |
| `colorBgContainerDisabled` | <code>string</code> | 控制容器在禁用状态下的背景色。 | — |
| `colorBgTextHover` | <code>string</code> | 控制文本在悬停状态下的背景色。 | — |
| `colorBgTextActive` | <code>string</code> | 控制文本在激活状态下的背景色。 | — |
| `colorBorderBg` | <code>string</code> | 控制元素背景边框的颜色。 | — |
| `colorSplit` | <code>string</code> | 用于作为分割线的颜色，此颜色和 colorBorderSecondary 的颜色一致，但是用的是透明色。 | — |
| `colorTextPlaceholder` | <code>string</code> | 控制占位文本的颜色。 | — |
| `colorTextDisabled` | <code>string</code> | 控制禁用状态下的字体颜色。 | — |
| `colorTextHeading` | <code>string</code> | 控制标题字体颜色。 | — |
| `colorTextLabel` | <code>string</code> | 控制文本标签字体颜色。 | — |
| `colorTextDescription` | <code>string</code> | 控制文本描述字体颜色。 | — |
| `colorTextLightSolid` | <code>string</code> | 控制带背景色的文本，例如 Primary Button 组件中的文本高亮颜色。 | — |
| `colorIcon` | <code>string</code> | 控制弱操作图标的颜色，例如 allowClear 或 Alert 关闭按钮。 | — |
| `colorIconHover` | <code>string</code> | 控制弱操作图标在悬浮状态下的颜色，例如 allowClear 或 Alert 关闭按钮。 | — |
| `colorHighlight` | <code>string</code> | 控制页面元素高亮时的颜色。 | — |
| `controlOutline` | <code>string</code> | 控制输入组件的外轮廓线颜色。 | — |
| `colorWarningOutline` | <code>string</code> | 控制输入组件警告状态下的外轮廓线颜色。 | — |
| `colorErrorOutline` | <code>string</code> | 控制输入组件错误状态下的外轮廓线颜色。 | — |
| `colorErrorAffix` | <code>string</code> | 控制表单控件前后缀在错误状态下的颜色。 | — |
| `colorWarningAffix` | <code>string</code> | 控制表单控件前后缀在警告状态下的颜色。 | — |
| `fontSizeIcon` | <code>number</code> | 控制选择器、级联选择器等中的操作图标字体大小。正常情况下与 fontSizeSM 相同。 | — |
| `fontWeightStrong` | <code>number</code> | 控制标题类组件（如 h1、h2、h3）或选中项的字体粗细。 | — |
| `controlOutlineWidth` | <code>number</code> | 控制输入组件的外轮廓线宽度。 | — |
| `controlItemBgHover` | <code>string</code> | 控制组件项在鼠标悬浮时的背景颜色。 | — |
| `controlItemBgActive` | <code>string</code> | 控制组件项在激活状态下的背景颜色。 | — |
| `controlItemBgActiveHover` | <code>string</code> | 控制组件项在鼠标悬浮且激活状态下的背景颜色。 | — |
| `controlInteractiveSize` | <code>number</code> | 控制组件的交互大小。 | — |
| `controlItemBgActiveDisabled` | <code>string</code> | 控制组件项在禁用状态下的激活背景颜色。 | — |
| `lineWidthFocus` | <code>number</code> | 控制线条的宽度，当组件处于聚焦态时。 | — |
| `paddingXXS` | <code>number</code> | 控制元素的极小内间距。 | — |
| `paddingXS` | <code>number</code> | 控制元素的特小内间距。 | — |
| `paddingSM` | <code>number</code> | 控制元素的小内间距。 | — |
| `padding` | <code>number</code> | 控制元素的内间距。 | — |
| `paddingMD` | <code>number</code> | 控制元素的中等内间距。 | — |
| `paddingLG` | <code>number</code> | 控制元素的大内间距。 | — |
| `paddingXL` | <code>number</code> | 控制元素的特大内间距。 | — |
| `paddingContentHorizontalLG` | <code>number</code> | 控制内容元素水平内间距，适用于大屏幕设备。 | — |
| `paddingContentHorizontal` | <code>number</code> | 控制内容元素水平内间距。 | — |
| `paddingContentHorizontalSM` | <code>number</code> | 控制内容元素水平内间距，适用于小屏幕设备。 | — |
| `paddingContentVerticalLG` | <code>number</code> | 控制内容元素垂直内间距，适用于大屏幕设备。 | — |
| `paddingContentVertical` | <code>number</code> | 控制内容元素垂直内间距。 | — |
| `paddingContentVerticalSM` | <code>number</code> | 控制内容元素垂直内间距，适用于小屏幕设备。 | — |
| `marginXXS` | <code>number</code> | 控制元素外边距，最小尺寸。 | — |
| `marginXS` | <code>number</code> | 控制元素外边距，小尺寸。 | — |
| `marginSM` | <code>number</code> | 控制元素外边距，中小尺寸。 | — |
| `margin` | <code>number</code> | 控制元素外边距，中等尺寸。 | — |
| `marginMD` | <code>number</code> | 控制元素外边距，中大尺寸。 | — |
| `marginLG` | <code>number</code> | 控制元素外边距，大尺寸。 | — |
| `marginXL` | <code>number</code> | 控制元素外边距，超大尺寸。 | — |
| `marginXXL` | <code>number</code> | 控制元素外边距，最大尺寸。 | — |
| `opacityLoading` | <code>number</code> | 控制加载状态的透明度。 | — |
| `boxShadow` | <code>string</code> | 控制元素阴影样式。 | — |
| `boxShadowSecondary` | <code>string</code> | 控制元素二级阴影样式。 | — |
| `boxShadowTertiary` | <code>string</code> | 控制元素三级盒子阴影样式。 | — |
| `linkDecoration` | <code>React.CSSProperties['textDecoration']</code> | 控制链接文本的装饰样式。 | — |
| `linkHoverDecoration` | <code>React.CSSProperties['textDecoration']</code> | 控制链接鼠标悬浮时文本的装饰样式。 | — |
| `linkFocusDecoration` | <code>React.CSSProperties['textDecoration']</code> | 控制链接聚焦时文本的装饰样式。 | — |
| `controlPaddingHorizontal` | <code>number</code> | 控制元素水平内间距。 | — |
| `controlPaddingHorizontalSM` | <code>number</code> | 控制元素中小尺寸水平内间距。 | — |
| `screenXS` | <code>number</code> | 控制超小屏幕的屏幕宽度。 | — |
| `screenXSMin` | <code>number</code> | 控制超小屏幕的最小宽度。 | — |
| `screenXSMax` | <code>number</code> | 控制超小屏幕的最大宽度。 | — |
| `screenSM` | <code>number</code> | 控制小屏幕的屏幕宽度。 | — |
| `screenSMMin` | <code>number</code> | 控制小屏幕的最小宽度。 | — |
| `screenSMMax` | <code>number</code> | 控制小屏幕的最大宽度。 | — |
| `screenMD` | <code>number</code> | 控制中等屏幕的屏幕宽度。 | — |
| `screenMDMin` | <code>number</code> | 控制中等屏幕的最小宽度。 | — |
| `screenMDMax` | <code>number</code> | 控制中等屏幕的最大宽度。 | — |
| `screenLG` | <code>number</code> | 控制大屏幕的屏幕宽度。 | — |
| `screenLGMin` | <code>number</code> | 控制大屏幕的最小宽度。 | — |
| `screenLGMax` | <code>number</code> | 控制大屏幕的最大宽度。 | — |
| `screenXL` | <code>number</code> | 控制超大屏幕的屏幕宽度。 | — |
| `screenXLMin` | <code>number</code> | 控制超大屏幕的最小宽度。 | — |
| `screenXLMax` | <code>number</code> | 控制超大屏幕的最大宽度。 | — |
| `screenXXL` | <code>number</code> | 控制超超大屏幕的屏幕宽度。 | — |
| `screenXXLMin` | <code>number</code> | 控制超超大屏幕的最小宽度。 | — |
| `screenXXLMax` | <code>number</code> | 控制超超大屏幕的最大宽度。 | — |
| `screenXXXL` | <code>number</code> | 控制超超超大屏幕的屏幕宽度。 | — |
| `screenXXXLMin` | <code>number</code> | 控制超超超大屏幕的最小宽度。 | — |
| `controlTmpOutline` | <code>string</code> | 默认样式的 Outline 颜色 | 已弃用：Used for DefaultButton, Switch which has default outline |

### 基础变量 Seed Token（34 项）

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `colorPrimary` | <code>string</code> | 品牌色是体现产品特性和传播理念最直观的视觉元素之一。在你完成品牌主色的选取之后，我们会自动帮你生成一套完整的色板，并赋予它们有效的设计语义 | — |
| `colorSuccess` | <code>string</code> | 用于表示操作成功的 Token 序列，如 Result、Progress 等组件会使用该组梯度变量。 | — |
| `colorWarning` | <code>string</code> | 用于表示操作警告的 Token 序列，如 Notification、 Alert等警告类组件或 Input 输入类等组件会使用该组梯度变量。 | — |
| `colorError` | <code>string</code> | 用于表示操作失败的 Token 序列，如失败按钮、错误状态提示（Result）组件等。 | — |
| `colorInfo` | <code>string</code> | 用于表示操作信息的 Token 序列，如 Alert 、Tag、 Progress 等组件都有用到该组梯度变量。 | — |
| `colorTextBase` | <code>string</code> | 用于派生文本色梯度的基础变量，v5 中我们添加了一层文本色的派生算法可以产出梯度明确的文本色的梯度变量。但请不要在代码中直接使用该 Seed Token ！ | — |
| `colorBgBase` | <code>string</code> | 用于派生背景色梯度的基础变量，v5 中我们添加了一层背景色的派生算法可以产出梯度明确的背景色的梯度变量。但请不要在代码中直接使用该 Seed Token ！ | — |
| `colorLink` | <code>string</code> | 控制超链接的颜色。 | — |
| `fontFamily` | <code>string</code> | Ant Design 的字体家族中优先使用系统默认的界面字体，同时提供了一套利于屏显的备用字体库，来维护在不同平台以及浏览器的显示下，字体始终保持良好的易读性和可读性，体现了友好、稳定和专业的特性。 | — |
| `fontFamilyCode` | <code>string</code> | 代码字体，用于 Typography 内的 code、pre 和 kbd 类型的元素 | — |
| `fontSize` | <code>number</code> | 设计系统中使用最广泛的字体大小，文本梯度也将基于该字号进行派生。 | — |
| `lineWidth` | <code>number</code> | 用于控制组件边框、分割线等的宽度 | — |
| `lineType` | <code>string</code> | 用于控制组件边框、分割线等的样式，默认是实线 | — |
| `borderRadius` | <code>number</code> | 基础组件的圆角大小，例如按钮、输入框、卡片等 | — |
| `sizeUnit` | <code>number</code> | 用于控制组件尺寸的变化单位，在 Ant Design 中我们的基础单位为 4 ，便于更加细致地控制尺寸梯度 | — |
| `sizeStep` | <code>number</code> | 用于控制组件尺寸的基础步长，尺寸步长结合尺寸变化单位，就可以派生各种尺寸梯度。通过调整步长即可得到不同的布局模式，例如 V5 紧凑模式下的尺寸步长为 2 | — |
| `sizePopupArrow` | <code>number</code> | 组件箭头的尺寸 | — |
| `controlHeight` | <code>number</code> | Ant Design 中按钮和输入框等基础控件的高度 | — |
| `zIndexBase` | <code>number</code> | 所有组件的基础 Z 轴值，用于一些悬浮类的组件的可以基于该值 Z 轴控制层级，例如 BackTop、 Affix 等 | — |
| `zIndexPopupBase` | <code>number</code> | 浮层类组件的基础 Z 轴值，用于一些悬浮类的组件的可以基于该值 Z 轴控制层级，例如 FloatButton、 Affix、Modal 等 | — |
| `opacityImage` | <code>number</code> | 控制图片不透明度 | — |
| `motionUnit` | <code>number</code> | 用于控制动画时长的变化单位 | — |
| `motionBase` | <code>number</code> | 动画基础时长。 | — |
| `motionEaseOutCirc` | <code>string</code> | 预设动效曲率 | — |
| `motionEaseInOutCirc` | <code>string</code> | 预设动效曲率 | — |
| `motionEaseInOut` | <code>string</code> | 预设动效曲率 | — |
| `motionEaseOutBack` | <code>string</code> | 预设动效曲率 | — |
| `motionEaseInBack` | <code>string</code> | 预设动效曲率 | — |
| `motionEaseInQuint` | <code>string</code> | 预设动效曲率 | — |
| `motionEaseOutQuint` | <code>string</code> | 预设动效曲率 | — |
| `motionEaseOut` | <code>string</code> | 预设动效曲率 | — |
| `wireframe` | <code>boolean</code> | 用于将组件的视觉效果变为线框化，如果需要使用 V4 的效果，需要开启配置项 | — |
| `focusOutline` | <code>boolean</code> | 用于配置组件聚焦时是否显示可见描边 | — |
| `motion` | <code>boolean</code> | 用于配置动画效果，为 `false` 时则关闭动画 | — |

### 预设色板（273 项）

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `blue` | <code>string</code> | 蓝色预设基础色，用于生成对应色板。 | — |
| `purple` | <code>string</code> | 紫色预设基础色，用于生成对应色板。 | — |
| `cyan` | <code>string</code> | 青色预设基础色，用于生成对应色板。 | — |
| `green` | <code>string</code> | 绿色预设基础色，用于生成对应色板。 | — |
| `magenta` | <code>string</code> | 洋红预设基础色，用于生成对应色板。 | — |
| `pink` | <code>string</code> | 粉色预设基础色，用于生成对应色板。 | — |
| `red` | <code>string</code> | 红色预设基础色，用于生成对应色板。 | — |
| `orange` | <code>string</code> | 橙色预设基础色，用于生成对应色板。 | — |
| `yellow` | <code>string</code> | 黄色预设基础色，用于生成对应色板。 | — |
| `volcano` | <code>string</code> | 火山红预设基础色，用于生成对应色板。 | — |
| `geekblue` | <code>string</code> | 极客蓝预设基础色，用于生成对应色板。 | — |
| `lime` | <code>string</code> | 青柠预设基础色，用于生成对应色板。 | — |
| `gold` | <code>string</code> | 金色预设基础色，用于生成对应色板。 | — |
| `blue1` | <code>string</code> | 蓝色预设色板第 1 阶颜色。明暗由当前算法推导。 | — |
| `blue2` | <code>string</code> | 蓝色预设色板第 2 阶颜色。明暗由当前算法推导。 | — |
| `blue3` | <code>string</code> | 蓝色预设色板第 3 阶颜色。明暗由当前算法推导。 | — |
| `blue4` | <code>string</code> | 蓝色预设色板第 4 阶颜色。明暗由当前算法推导。 | — |
| `blue5` | <code>string</code> | 蓝色预设色板第 5 阶颜色。明暗由当前算法推导。 | — |
| `blue6` | <code>string</code> | 蓝色预设色板第 6 阶颜色。明暗由当前算法推导。 | — |
| `blue7` | <code>string</code> | 蓝色预设色板第 7 阶颜色。明暗由当前算法推导。 | — |
| `blue8` | <code>string</code> | 蓝色预设色板第 8 阶颜色。明暗由当前算法推导。 | — |
| `blue9` | <code>string</code> | 蓝色预设色板第 9 阶颜色。明暗由当前算法推导。 | — |
| `blue10` | <code>string</code> | 蓝色预设色板第 10 阶颜色。明暗由当前算法推导。 | — |
| `purple1` | <code>string</code> | 紫色预设色板第 1 阶颜色。明暗由当前算法推导。 | — |
| `purple2` | <code>string</code> | 紫色预设色板第 2 阶颜色。明暗由当前算法推导。 | — |
| `purple3` | <code>string</code> | 紫色预设色板第 3 阶颜色。明暗由当前算法推导。 | — |
| `purple4` | <code>string</code> | 紫色预设色板第 4 阶颜色。明暗由当前算法推导。 | — |
| `purple5` | <code>string</code> | 紫色预设色板第 5 阶颜色。明暗由当前算法推导。 | — |
| `purple6` | <code>string</code> | 紫色预设色板第 6 阶颜色。明暗由当前算法推导。 | — |
| `purple7` | <code>string</code> | 紫色预设色板第 7 阶颜色。明暗由当前算法推导。 | — |
| `purple8` | <code>string</code> | 紫色预设色板第 8 阶颜色。明暗由当前算法推导。 | — |
| `purple9` | <code>string</code> | 紫色预设色板第 9 阶颜色。明暗由当前算法推导。 | — |
| `purple10` | <code>string</code> | 紫色预设色板第 10 阶颜色。明暗由当前算法推导。 | — |
| `cyan1` | <code>string</code> | 青色预设色板第 1 阶颜色。明暗由当前算法推导。 | — |
| `cyan2` | <code>string</code> | 青色预设色板第 2 阶颜色。明暗由当前算法推导。 | — |
| `cyan3` | <code>string</code> | 青色预设色板第 3 阶颜色。明暗由当前算法推导。 | — |
| `cyan4` | <code>string</code> | 青色预设色板第 4 阶颜色。明暗由当前算法推导。 | — |
| `cyan5` | <code>string</code> | 青色预设色板第 5 阶颜色。明暗由当前算法推导。 | — |
| `cyan6` | <code>string</code> | 青色预设色板第 6 阶颜色。明暗由当前算法推导。 | — |
| `cyan7` | <code>string</code> | 青色预设色板第 7 阶颜色。明暗由当前算法推导。 | — |
| `cyan8` | <code>string</code> | 青色预设色板第 8 阶颜色。明暗由当前算法推导。 | — |
| `cyan9` | <code>string</code> | 青色预设色板第 9 阶颜色。明暗由当前算法推导。 | — |
| `cyan10` | <code>string</code> | 青色预设色板第 10 阶颜色。明暗由当前算法推导。 | — |
| `green1` | <code>string</code> | 绿色预设色板第 1 阶颜色。明暗由当前算法推导。 | — |
| `green2` | <code>string</code> | 绿色预设色板第 2 阶颜色。明暗由当前算法推导。 | — |
| `green3` | <code>string</code> | 绿色预设色板第 3 阶颜色。明暗由当前算法推导。 | — |
| `green4` | <code>string</code> | 绿色预设色板第 4 阶颜色。明暗由当前算法推导。 | — |
| `green5` | <code>string</code> | 绿色预设色板第 5 阶颜色。明暗由当前算法推导。 | — |
| `green6` | <code>string</code> | 绿色预设色板第 6 阶颜色。明暗由当前算法推导。 | — |
| `green7` | <code>string</code> | 绿色预设色板第 7 阶颜色。明暗由当前算法推导。 | — |
| `green8` | <code>string</code> | 绿色预设色板第 8 阶颜色。明暗由当前算法推导。 | — |
| `green9` | <code>string</code> | 绿色预设色板第 9 阶颜色。明暗由当前算法推导。 | — |
| `green10` | <code>string</code> | 绿色预设色板第 10 阶颜色。明暗由当前算法推导。 | — |
| `magenta1` | <code>string</code> | 洋红预设色板第 1 阶颜色。明暗由当前算法推导。 | — |
| `magenta2` | <code>string</code> | 洋红预设色板第 2 阶颜色。明暗由当前算法推导。 | — |
| `magenta3` | <code>string</code> | 洋红预设色板第 3 阶颜色。明暗由当前算法推导。 | — |
| `magenta4` | <code>string</code> | 洋红预设色板第 4 阶颜色。明暗由当前算法推导。 | — |
| `magenta5` | <code>string</code> | 洋红预设色板第 5 阶颜色。明暗由当前算法推导。 | — |
| `magenta6` | <code>string</code> | 洋红预设色板第 6 阶颜色。明暗由当前算法推导。 | — |
| `magenta7` | <code>string</code> | 洋红预设色板第 7 阶颜色。明暗由当前算法推导。 | — |
| `magenta8` | <code>string</code> | 洋红预设色板第 8 阶颜色。明暗由当前算法推导。 | — |
| `magenta9` | <code>string</code> | 洋红预设色板第 9 阶颜色。明暗由当前算法推导。 | — |
| `magenta10` | <code>string</code> | 洋红预设色板第 10 阶颜色。明暗由当前算法推导。 | — |
| `pink1` | <code>string</code> | 粉色预设色板第 1 阶颜色。明暗由当前算法推导。 | — |
| `pink2` | <code>string</code> | 粉色预设色板第 2 阶颜色。明暗由当前算法推导。 | — |
| `pink3` | <code>string</code> | 粉色预设色板第 3 阶颜色。明暗由当前算法推导。 | — |
| `pink4` | <code>string</code> | 粉色预设色板第 4 阶颜色。明暗由当前算法推导。 | — |
| `pink5` | <code>string</code> | 粉色预设色板第 5 阶颜色。明暗由当前算法推导。 | — |
| `pink6` | <code>string</code> | 粉色预设色板第 6 阶颜色。明暗由当前算法推导。 | — |
| `pink7` | <code>string</code> | 粉色预设色板第 7 阶颜色。明暗由当前算法推导。 | — |
| `pink8` | <code>string</code> | 粉色预设色板第 8 阶颜色。明暗由当前算法推导。 | — |
| `pink9` | <code>string</code> | 粉色预设色板第 9 阶颜色。明暗由当前算法推导。 | — |
| `pink10` | <code>string</code> | 粉色预设色板第 10 阶颜色。明暗由当前算法推导。 | — |
| `red1` | <code>string</code> | 红色预设色板第 1 阶颜色。明暗由当前算法推导。 | — |
| `red2` | <code>string</code> | 红色预设色板第 2 阶颜色。明暗由当前算法推导。 | — |
| `red3` | <code>string</code> | 红色预设色板第 3 阶颜色。明暗由当前算法推导。 | — |
| `red4` | <code>string</code> | 红色预设色板第 4 阶颜色。明暗由当前算法推导。 | — |
| `red5` | <code>string</code> | 红色预设色板第 5 阶颜色。明暗由当前算法推导。 | — |
| `red6` | <code>string</code> | 红色预设色板第 6 阶颜色。明暗由当前算法推导。 | — |
| `red7` | <code>string</code> | 红色预设色板第 7 阶颜色。明暗由当前算法推导。 | — |
| `red8` | <code>string</code> | 红色预设色板第 8 阶颜色。明暗由当前算法推导。 | — |
| `red9` | <code>string</code> | 红色预设色板第 9 阶颜色。明暗由当前算法推导。 | — |
| `red10` | <code>string</code> | 红色预设色板第 10 阶颜色。明暗由当前算法推导。 | — |
| `orange1` | <code>string</code> | 橙色预设色板第 1 阶颜色。明暗由当前算法推导。 | — |
| `orange2` | <code>string</code> | 橙色预设色板第 2 阶颜色。明暗由当前算法推导。 | — |
| `orange3` | <code>string</code> | 橙色预设色板第 3 阶颜色。明暗由当前算法推导。 | — |
| `orange4` | <code>string</code> | 橙色预设色板第 4 阶颜色。明暗由当前算法推导。 | — |
| `orange5` | <code>string</code> | 橙色预设色板第 5 阶颜色。明暗由当前算法推导。 | — |
| `orange6` | <code>string</code> | 橙色预设色板第 6 阶颜色。明暗由当前算法推导。 | — |
| `orange7` | <code>string</code> | 橙色预设色板第 7 阶颜色。明暗由当前算法推导。 | — |
| `orange8` | <code>string</code> | 橙色预设色板第 8 阶颜色。明暗由当前算法推导。 | — |
| `orange9` | <code>string</code> | 橙色预设色板第 9 阶颜色。明暗由当前算法推导。 | — |
| `orange10` | <code>string</code> | 橙色预设色板第 10 阶颜色。明暗由当前算法推导。 | — |
| `yellow1` | <code>string</code> | 黄色预设色板第 1 阶颜色。明暗由当前算法推导。 | — |
| `yellow2` | <code>string</code> | 黄色预设色板第 2 阶颜色。明暗由当前算法推导。 | — |
| `yellow3` | <code>string</code> | 黄色预设色板第 3 阶颜色。明暗由当前算法推导。 | — |
| `yellow4` | <code>string</code> | 黄色预设色板第 4 阶颜色。明暗由当前算法推导。 | — |
| `yellow5` | <code>string</code> | 黄色预设色板第 5 阶颜色。明暗由当前算法推导。 | — |
| `yellow6` | <code>string</code> | 黄色预设色板第 6 阶颜色。明暗由当前算法推导。 | — |
| `yellow7` | <code>string</code> | 黄色预设色板第 7 阶颜色。明暗由当前算法推导。 | — |
| `yellow8` | <code>string</code> | 黄色预设色板第 8 阶颜色。明暗由当前算法推导。 | — |
| `yellow9` | <code>string</code> | 黄色预设色板第 9 阶颜色。明暗由当前算法推导。 | — |
| `yellow10` | <code>string</code> | 黄色预设色板第 10 阶颜色。明暗由当前算法推导。 | — |
| `volcano1` | <code>string</code> | 火山红预设色板第 1 阶颜色。明暗由当前算法推导。 | — |
| `volcano2` | <code>string</code> | 火山红预设色板第 2 阶颜色。明暗由当前算法推导。 | — |
| `volcano3` | <code>string</code> | 火山红预设色板第 3 阶颜色。明暗由当前算法推导。 | — |
| `volcano4` | <code>string</code> | 火山红预设色板第 4 阶颜色。明暗由当前算法推导。 | — |
| `volcano5` | <code>string</code> | 火山红预设色板第 5 阶颜色。明暗由当前算法推导。 | — |
| `volcano6` | <code>string</code> | 火山红预设色板第 6 阶颜色。明暗由当前算法推导。 | — |
| `volcano7` | <code>string</code> | 火山红预设色板第 7 阶颜色。明暗由当前算法推导。 | — |
| `volcano8` | <code>string</code> | 火山红预设色板第 8 阶颜色。明暗由当前算法推导。 | — |
| `volcano9` | <code>string</code> | 火山红预设色板第 9 阶颜色。明暗由当前算法推导。 | — |
| `volcano10` | <code>string</code> | 火山红预设色板第 10 阶颜色。明暗由当前算法推导。 | — |
| `geekblue1` | <code>string</code> | 极客蓝预设色板第 1 阶颜色。明暗由当前算法推导。 | — |
| `geekblue2` | <code>string</code> | 极客蓝预设色板第 2 阶颜色。明暗由当前算法推导。 | — |
| `geekblue3` | <code>string</code> | 极客蓝预设色板第 3 阶颜色。明暗由当前算法推导。 | — |
| `geekblue4` | <code>string</code> | 极客蓝预设色板第 4 阶颜色。明暗由当前算法推导。 | — |
| `geekblue5` | <code>string</code> | 极客蓝预设色板第 5 阶颜色。明暗由当前算法推导。 | — |
| `geekblue6` | <code>string</code> | 极客蓝预设色板第 6 阶颜色。明暗由当前算法推导。 | — |
| `geekblue7` | <code>string</code> | 极客蓝预设色板第 7 阶颜色。明暗由当前算法推导。 | — |
| `geekblue8` | <code>string</code> | 极客蓝预设色板第 8 阶颜色。明暗由当前算法推导。 | — |
| `geekblue9` | <code>string</code> | 极客蓝预设色板第 9 阶颜色。明暗由当前算法推导。 | — |
| `geekblue10` | <code>string</code> | 极客蓝预设色板第 10 阶颜色。明暗由当前算法推导。 | — |
| `lime1` | <code>string</code> | 青柠预设色板第 1 阶颜色。明暗由当前算法推导。 | — |
| `lime2` | <code>string</code> | 青柠预设色板第 2 阶颜色。明暗由当前算法推导。 | — |
| `lime3` | <code>string</code> | 青柠预设色板第 3 阶颜色。明暗由当前算法推导。 | — |
| `lime4` | <code>string</code> | 青柠预设色板第 4 阶颜色。明暗由当前算法推导。 | — |
| `lime5` | <code>string</code> | 青柠预设色板第 5 阶颜色。明暗由当前算法推导。 | — |
| `lime6` | <code>string</code> | 青柠预设色板第 6 阶颜色。明暗由当前算法推导。 | — |
| `lime7` | <code>string</code> | 青柠预设色板第 7 阶颜色。明暗由当前算法推导。 | — |
| `lime8` | <code>string</code> | 青柠预设色板第 8 阶颜色。明暗由当前算法推导。 | — |
| `lime9` | <code>string</code> | 青柠预设色板第 9 阶颜色。明暗由当前算法推导。 | — |
| `lime10` | <code>string</code> | 青柠预设色板第 10 阶颜色。明暗由当前算法推导。 | — |
| `gold1` | <code>string</code> | 金色预设色板第 1 阶颜色。明暗由当前算法推导。 | — |
| `gold2` | <code>string</code> | 金色预设色板第 2 阶颜色。明暗由当前算法推导。 | — |
| `gold3` | <code>string</code> | 金色预设色板第 3 阶颜色。明暗由当前算法推导。 | — |
| `gold4` | <code>string</code> | 金色预设色板第 4 阶颜色。明暗由当前算法推导。 | — |
| `gold5` | <code>string</code> | 金色预设色板第 5 阶颜色。明暗由当前算法推导。 | — |
| `gold6` | <code>string</code> | 金色预设色板第 6 阶颜色。明暗由当前算法推导。 | — |
| `gold7` | <code>string</code> | 金色预设色板第 7 阶颜色。明暗由当前算法推导。 | — |
| `gold8` | <code>string</code> | 金色预设色板第 8 阶颜色。明暗由当前算法推导。 | — |
| `gold9` | <code>string</code> | 金色预设色板第 9 阶颜色。明暗由当前算法推导。 | — |
| `gold10` | <code>string</code> | 金色预设色板第 10 阶颜色。明暗由当前算法推导。 | — |
| `blue-1` | <code>string</code> | 蓝色预设色板第 1 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `blue-2` | <code>string</code> | 蓝色预设色板第 2 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `blue-3` | <code>string</code> | 蓝色预设色板第 3 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `blue-4` | <code>string</code> | 蓝色预设色板第 4 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `blue-5` | <code>string</code> | 蓝色预设色板第 5 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `blue-6` | <code>string</code> | 蓝色预设色板第 6 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `blue-7` | <code>string</code> | 蓝色预设色板第 7 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `blue-8` | <code>string</code> | 蓝色预设色板第 8 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `blue-9` | <code>string</code> | 蓝色预设色板第 9 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `blue-10` | <code>string</code> | 蓝色预设色板第 10 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `purple-1` | <code>string</code> | 紫色预设色板第 1 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `purple-2` | <code>string</code> | 紫色预设色板第 2 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `purple-3` | <code>string</code> | 紫色预设色板第 3 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `purple-4` | <code>string</code> | 紫色预设色板第 4 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `purple-5` | <code>string</code> | 紫色预设色板第 5 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `purple-6` | <code>string</code> | 紫色预设色板第 6 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `purple-7` | <code>string</code> | 紫色预设色板第 7 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `purple-8` | <code>string</code> | 紫色预设色板第 8 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `purple-9` | <code>string</code> | 紫色预设色板第 9 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `purple-10` | <code>string</code> | 紫色预设色板第 10 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `cyan-1` | <code>string</code> | 青色预设色板第 1 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `cyan-2` | <code>string</code> | 青色预设色板第 2 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `cyan-3` | <code>string</code> | 青色预设色板第 3 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `cyan-4` | <code>string</code> | 青色预设色板第 4 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `cyan-5` | <code>string</code> | 青色预设色板第 5 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `cyan-6` | <code>string</code> | 青色预设色板第 6 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `cyan-7` | <code>string</code> | 青色预设色板第 7 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `cyan-8` | <code>string</code> | 青色预设色板第 8 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `cyan-9` | <code>string</code> | 青色预设色板第 9 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `cyan-10` | <code>string</code> | 青色预设色板第 10 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `green-1` | <code>string</code> | 绿色预设色板第 1 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `green-2` | <code>string</code> | 绿色预设色板第 2 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `green-3` | <code>string</code> | 绿色预设色板第 3 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `green-4` | <code>string</code> | 绿色预设色板第 4 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `green-5` | <code>string</code> | 绿色预设色板第 5 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `green-6` | <code>string</code> | 绿色预设色板第 6 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `green-7` | <code>string</code> | 绿色预设色板第 7 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `green-8` | <code>string</code> | 绿色预设色板第 8 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `green-9` | <code>string</code> | 绿色预设色板第 9 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `green-10` | <code>string</code> | 绿色预设色板第 10 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `magenta-1` | <code>string</code> | 洋红预设色板第 1 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `magenta-2` | <code>string</code> | 洋红预设色板第 2 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `magenta-3` | <code>string</code> | 洋红预设色板第 3 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `magenta-4` | <code>string</code> | 洋红预设色板第 4 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `magenta-5` | <code>string</code> | 洋红预设色板第 5 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `magenta-6` | <code>string</code> | 洋红预设色板第 6 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `magenta-7` | <code>string</code> | 洋红预设色板第 7 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `magenta-8` | <code>string</code> | 洋红预设色板第 8 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `magenta-9` | <code>string</code> | 洋红预设色板第 9 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `magenta-10` | <code>string</code> | 洋红预设色板第 10 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `pink-1` | <code>string</code> | 粉色预设色板第 1 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `pink-2` | <code>string</code> | 粉色预设色板第 2 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `pink-3` | <code>string</code> | 粉色预设色板第 3 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `pink-4` | <code>string</code> | 粉色预设色板第 4 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `pink-5` | <code>string</code> | 粉色预设色板第 5 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `pink-6` | <code>string</code> | 粉色预设色板第 6 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `pink-7` | <code>string</code> | 粉色预设色板第 7 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `pink-8` | <code>string</code> | 粉色预设色板第 8 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `pink-9` | <code>string</code> | 粉色预设色板第 9 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `pink-10` | <code>string</code> | 粉色预设色板第 10 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `red-1` | <code>string</code> | 红色预设色板第 1 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `red-2` | <code>string</code> | 红色预设色板第 2 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `red-3` | <code>string</code> | 红色预设色板第 3 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `red-4` | <code>string</code> | 红色预设色板第 4 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `red-5` | <code>string</code> | 红色预设色板第 5 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `red-6` | <code>string</code> | 红色预设色板第 6 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `red-7` | <code>string</code> | 红色预设色板第 7 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `red-8` | <code>string</code> | 红色预设色板第 8 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `red-9` | <code>string</code> | 红色预设色板第 9 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `red-10` | <code>string</code> | 红色预设色板第 10 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `orange-1` | <code>string</code> | 橙色预设色板第 1 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `orange-2` | <code>string</code> | 橙色预设色板第 2 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `orange-3` | <code>string</code> | 橙色预设色板第 3 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `orange-4` | <code>string</code> | 橙色预设色板第 4 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `orange-5` | <code>string</code> | 橙色预设色板第 5 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `orange-6` | <code>string</code> | 橙色预设色板第 6 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `orange-7` | <code>string</code> | 橙色预设色板第 7 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `orange-8` | <code>string</code> | 橙色预设色板第 8 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `orange-9` | <code>string</code> | 橙色预设色板第 9 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `orange-10` | <code>string</code> | 橙色预设色板第 10 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `yellow-1` | <code>string</code> | 黄色预设色板第 1 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `yellow-2` | <code>string</code> | 黄色预设色板第 2 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `yellow-3` | <code>string</code> | 黄色预设色板第 3 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `yellow-4` | <code>string</code> | 黄色预设色板第 4 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `yellow-5` | <code>string</code> | 黄色预设色板第 5 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `yellow-6` | <code>string</code> | 黄色预设色板第 6 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `yellow-7` | <code>string</code> | 黄色预设色板第 7 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `yellow-8` | <code>string</code> | 黄色预设色板第 8 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `yellow-9` | <code>string</code> | 黄色预设色板第 9 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `yellow-10` | <code>string</code> | 黄色预设色板第 10 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `volcano-1` | <code>string</code> | 火山红预设色板第 1 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `volcano-2` | <code>string</code> | 火山红预设色板第 2 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `volcano-3` | <code>string</code> | 火山红预设色板第 3 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `volcano-4` | <code>string</code> | 火山红预设色板第 4 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `volcano-5` | <code>string</code> | 火山红预设色板第 5 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `volcano-6` | <code>string</code> | 火山红预设色板第 6 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `volcano-7` | <code>string</code> | 火山红预设色板第 7 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `volcano-8` | <code>string</code> | 火山红预设色板第 8 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `volcano-9` | <code>string</code> | 火山红预设色板第 9 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `volcano-10` | <code>string</code> | 火山红预设色板第 10 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `geekblue-1` | <code>string</code> | 极客蓝预设色板第 1 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `geekblue-2` | <code>string</code> | 极客蓝预设色板第 2 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `geekblue-3` | <code>string</code> | 极客蓝预设色板第 3 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `geekblue-4` | <code>string</code> | 极客蓝预设色板第 4 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `geekblue-5` | <code>string</code> | 极客蓝预设色板第 5 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `geekblue-6` | <code>string</code> | 极客蓝预设色板第 6 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `geekblue-7` | <code>string</code> | 极客蓝预设色板第 7 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `geekblue-8` | <code>string</code> | 极客蓝预设色板第 8 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `geekblue-9` | <code>string</code> | 极客蓝预设色板第 9 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `geekblue-10` | <code>string</code> | 极客蓝预设色板第 10 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `lime-1` | <code>string</code> | 青柠预设色板第 1 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `lime-2` | <code>string</code> | 青柠预设色板第 2 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `lime-3` | <code>string</code> | 青柠预设色板第 3 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `lime-4` | <code>string</code> | 青柠预设色板第 4 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `lime-5` | <code>string</code> | 青柠预设色板第 5 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `lime-6` | <code>string</code> | 青柠预设色板第 6 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `lime-7` | <code>string</code> | 青柠预设色板第 7 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `lime-8` | <code>string</code> | 青柠预设色板第 8 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `lime-9` | <code>string</code> | 青柠预设色板第 9 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `lime-10` | <code>string</code> | 青柠预设色板第 10 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `gold-1` | <code>string</code> | 金色预设色板第 1 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `gold-2` | <code>string</code> | 金色预设色板第 2 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `gold-3` | <code>string</code> | 金色预设色板第 3 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `gold-4` | <code>string</code> | 金色预设色板第 4 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `gold-5` | <code>string</code> | 金色预设色板第 5 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `gold-6` | <code>string</code> | 金色预设色板第 6 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `gold-7` | <code>string</code> | 金色预设色板第 7 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `gold-8` | <code>string</code> | 金色预设色板第 8 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `gold-9` | <code>string</code> | 金色预设色板第 9 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |
| `gold-10` | <code>string</code> | 金色预设色板第 10 阶颜色（带连字符的兼容名称）。明暗由当前算法推导。 | — |

### 语义颜色映射（2 项）

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `colorWhite` | <code>string</code> | 不随主题变化的纯白色 | — |
| `colorBgMask` | <code>string</code> | 浮层的背景蒙层颜色，用于遮罩浮层下面的内容，Modal、Drawer、Image 等组件的蒙层使用的是该 token | — |

### 中性色映射（19 项）

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `colorText` | <code>string</code> | 最深的文本色。为了符合W3C标准，默认的文本颜色使用了该色，同时这个颜色也是最深的中性色。 | — |
| `colorTextSecondary` | <code>string</code> | 作为第二梯度的文本色，一般用在不那么需要强化文本颜色的场景，例如 Label 文本、Menu 的文本选中态等场景。 | — |
| `colorTextTertiary` | <code>string</code> | 第三级文本色一般用于描述性文本，例如表单的中的补充说明文本、列表的描述性文本等场景。 | — |
| `colorTextQuaternary` | <code>string</code> | 第四级文本色是最浅的文本色，例如表单的输入提示文本、禁用色文本等。 | — |
| `colorBorder` | <code>string</code> | 默认使用的边框颜色, 用于分割不同的元素，例如：表单的分割线、卡片的分割线等。 | — |
| `colorBorderSecondary` | <code>string</code> | 比默认使用的边框色要浅一级，此颜色和 colorSplit 的颜色一致。使用的是实色。 | — |
| `colorBorderDisabled` | <code>string</code> | 控制元素在禁用状态下的边框颜色。 | — |
| `colorFill` | <code>string</code> | 最深的填充色，用于拉开与二、三级填充色的区分度，目前只用在 Slider 的 hover 效果。 | — |
| `colorFillSecondary` | <code>string</code> | 二级填充色可以较为明显地勾勒出元素形体，如 Rate、Skeleton 等。也可以作为三级填充色的 Hover 状态，如 Table 等。 | — |
| `colorFillTertiary` | <code>string</code> | 三级填充色用于勾勒出元素形体的场景，如 Slider、Segmented 等。如无强调需求的情况下，建议使用三级填色作为默认填色。 | — |
| `colorFillQuaternary` | <code>string</code> | 最弱一级的填充色，适用于不易引起注意的色块，例如斑马纹、区分边界的色块等。 | — |
| `colorBgLayout` | <code>string</code> | 该色用于页面整体布局的背景色，只有需要在页面中处于 B1 的视觉层级时才会使用该 token，其他用法都是错误的 | — |
| `colorBgContainer` | <code>string</code> | 组件的容器背景色，例如：默认按钮、输入框等。务必不要将其与 `colorBgElevated` 混淆。 | — |
| `colorBgElevated` | <code>string</code> | 浮层容器背景色，在暗色模式下该 token 的色值会比 `colorBgContainer` 要亮一些。例如：模态框、弹出框、菜单等。 | — |
| `colorBgSpotlight` | <code>string</code> | 该色用于引起用户强烈关注注意的背景色，目前只用在 Tooltip 的背景色上。 | — |
| `colorBgBlur` | <code>string</code> | 控制毛玻璃容器的背景色，通常为透明色。 | — |
| `colorBgSolid` | <code>string</code> | 实心的背景颜色，目前只用在默认实心按钮背景色上。 | — |
| `colorBgSolidActive` | <code>string</code> | 实心的背景颜色激活态，目前只用在默认实心按钮的 active 效果。 | — |
| `colorBgSolidHover` | <code>string</code> | 实心的背景颜色悬浮态，目前只用在默认实心按钮的 hover 效果。 | — |

### 品牌颜色映射 ColorPrimaryMapToken（9 项）

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `colorPrimaryBg` | <code>string</code> | 主色浅色背景颜色，一般用于视觉层级较弱的选中状态。 | — |
| `colorPrimaryBgHover` | <code>string</code> | 与主色浅色背景颜色相对应的悬浮态颜色。 | — |
| `colorPrimaryBorder` | <code>string</code> | 主色梯度下的描边用色，用在 Slider 等组件的描边上。 | — |
| `colorPrimaryBorderHover` | <code>string</code> | 主色梯度下的描边用色的悬浮态，Slider 、Button 等组件的描边 Hover 时会使用。 | — |
| `colorPrimaryHover` | <code>string</code> | 主色梯度下的悬浮态。 | — |
| `colorPrimaryActive` | <code>string</code> | 主色梯度下的深色激活态。 | — |
| `colorPrimaryTextHover` | <code>string</code> | 主色梯度下的文本悬浮态。 | — |
| `colorPrimaryText` | <code>string</code> | 主色梯度下的文本颜色。 | — |
| `colorPrimaryTextActive` | <code>string</code> | 主色梯度下的文本激活态。 | — |

### 成功颜色映射 ColorSuccessMapToken（9 项）

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `colorSuccessBg` | <code>string</code> | 成功色的浅色背景颜色，用于 Tag 和 Alert 的成功态背景色 | — |
| `colorSuccessBgHover` | <code>string</code> | 成功色浅色背景颜色，一般用于视觉层级较弱的选中状态，不过 antd 目前没有使用到该 token | — |
| `colorSuccessBorder` | <code>string</code> | 成功色的描边色，用于 Tag 和 Alert 的成功态描边色 | — |
| `colorSuccessBorderHover` | <code>string</code> | 成功色的描边色悬浮态 | — |
| `colorSuccessHover` | <code>string</code> | 成功色的深色悬浮态 | — |
| `colorSuccessActive` | <code>string</code> | 成功色的深色激活态 | — |
| `colorSuccessTextHover` | <code>string</code> | 成功色的文本悬浮态 | — |
| `colorSuccessText` | <code>string</code> | 成功色的文本默认态 | — |
| `colorSuccessTextActive` | <code>string</code> | 成功色的文本激活态 | — |

### 警告颜色映射 ColorWarningMapToken（9 项）

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `colorWarningBg` | <code>string</code> | 警戒色的浅色背景颜色 | — |
| `colorWarningBgHover` | <code>string</code> | 警戒色的浅色背景色悬浮态 | — |
| `colorWarningBorder` | <code>string</code> | 警戒色的描边色 | — |
| `colorWarningBorderHover` | <code>string</code> | 警戒色的描边色悬浮态 | — |
| `colorWarningHover` | <code>string</code> | 警戒色的深色悬浮态 | — |
| `colorWarningActive` | <code>string</code> | 警戒色的深色激活态 | — |
| `colorWarningTextHover` | <code>string</code> | 警戒色的文本悬浮态 | — |
| `colorWarningText` | <code>string</code> | 警戒色的文本默认态 | — |
| `colorWarningTextActive` | <code>string</code> | 警戒色的文本激活态 | — |

### 错误颜色映射 ColorErrorMapToken（11 项）

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `colorErrorBg` | <code>string</code> | 错误色的浅色背景颜色 | — |
| `colorErrorBgHover` | <code>string</code> | 错误色的浅色背景色悬浮态 | — |
| `colorErrorBgFilledHover` | <code>string</code> | 错误色的浅色填充背景色悬浮态，目前只用在危险填充按钮的 hover 效果。 | — |
| `colorErrorBgActive` | <code>string</code> | 错误色的浅色背景色激活态 | — |
| `colorErrorBorder` | <code>string</code> | 错误色的描边色 | — |
| `colorErrorBorderHover` | <code>string</code> | 错误色的描边色悬浮态 | — |
| `colorErrorHover` | <code>string</code> | 错误色的深色悬浮态 | — |
| `colorErrorActive` | <code>string</code> | 错误色的深色激活态 | — |
| `colorErrorTextHover` | <code>string</code> | 错误色的文本悬浮态 | — |
| `colorErrorText` | <code>string</code> | 错误色的文本默认态 | — |
| `colorErrorTextActive` | <code>string</code> | 错误色的文本激活态 | — |

### 信息颜色映射 ColorInfoMapToken（9 项）

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `colorInfoBg` | <code>string</code> | 信息色的浅色背景颜色。 | — |
| `colorInfoBgHover` | <code>string</code> | 信息色的浅色背景色悬浮态。 | — |
| `colorInfoBorder` | <code>string</code> | 信息色的描边色。 | — |
| `colorInfoBorderHover` | <code>string</code> | 信息色的描边色悬浮态。 | — |
| `colorInfoHover` | <code>string</code> | 信息色的深色悬浮态。 | — |
| `colorInfoActive` | <code>string</code> | 信息色的深色激活态。 | — |
| `colorInfoTextHover` | <code>string</code> | 信息色的文本悬浮态。 | — |
| `colorInfoText` | <code>string</code> | 信息色的文本默认态。 | — |
| `colorInfoTextActive` | <code>string</code> | 信息色的文本激活态。 | — |

### 链接颜色映射 ColorLinkMapToken（2 项）

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `colorLinkHover` | <code>string</code> | 控制超链接悬浮时的颜色。 | — |
| `colorLinkActive` | <code>string</code> | 控制超链接被点击时的颜色。 | — |

### 间距与尺寸映射（9 项）

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `sizeXXL` | <code>number</code> | 最大尺寸 | — |
| `sizeXL` | <code>number</code> | 超大尺寸 | — |
| `sizeLG` | <code>number</code> | 大尺寸 | — |
| `sizeMD` | <code>number</code> | 中大尺寸 | — |
| `sizeMS` | <code>number</code> | 与size大小相同，但在紧凑模式下可能更大 | — |
| `size` | <code>number</code> | 中等尺寸 | — |
| `sizeSM` | <code>number</code> | 中小尺寸 | — |
| `sizeXS` | <code>number</code> | 小尺寸 | — |
| `sizeXXS` | <code>number</code> | 最小尺寸 | — |

### 控件高度映射（3 项）

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `controlHeightXS` | <code>number</code> | 更小的组件高度 | — |
| `controlHeightSM` | <code>number</code> | 较小的组件高度 | — |
| `controlHeightLG` | <code>number</code> | 较高的组件高度 | — |

### 圆角与线条映射（5 项）

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `lineWidthBold` | <code>number</code> | 描边类组件的默认线宽，如 Button、Input、Select 等输入类控件。 | — |
| `borderRadiusXS` | <code>number</code> | XS号圆角，用于组件中的一些小圆角，如 Segmented 、Arrow 等一些内部圆角的组件样式中。 | — |
| `borderRadiusSM` | <code>number</code> | SM号圆角，用于组件小尺寸下的圆角，如 Button、Input、Select 等输入类控件在 small size 下的圆角 | — |
| `borderRadiusLG` | <code>number</code> | LG号圆角，用于组件中的一些大圆角，如 Card、Modal 等一些组件样式。 | — |
| `borderRadiusOuter` | <code>number</code> | 外部圆角 | — |

### 字体排印映射（16 项）

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `fontSizeSM` | <code>number</code> | 小号字体大小 | — |
| `fontSizeLG` | <code>number</code> | 大号字体大小 | — |
| `fontSizeXL` | <code>number</code> | 超大号字体大小 | — |
| `fontSizeHeading1` | <code>number &#124; string</code> | H1 标签所使用的字号 | — |
| `fontSizeHeading2` | <code>number &#124; string</code> | h2 标签所使用的字号 | — |
| `fontSizeHeading3` | <code>number &#124; string</code> | h3 标签使用的字号 | — |
| `fontSizeHeading4` | <code>number &#124; string</code> | h4 标签使用的字号 | — |
| `fontSizeHeading5` | <code>number &#124; string</code> | h5 标签使用的字号 | — |
| `lineHeight` | <code>number</code> | 文本行高 | — |
| `lineHeightLG` | <code>number</code> | 大型文本行高 | — |
| `lineHeightSM` | <code>number</code> | 小型文本行高 | — |
| `lineHeightHeading1` | <code>number</code> | H1 标签所使用的行高 | — |
| `lineHeightHeading2` | <code>number</code> | h2 标签所使用的行高 | — |
| `lineHeightHeading3` | <code>number</code> | h3 标签所使用的行高 | — |
| `lineHeightHeading4` | <code>number</code> | h4 标签所使用的行高 | — |
| `lineHeightHeading5` | <code>number</code> | h5 标签所使用的行高 | — |

### 公共映射（3 项）

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `motionDurationFast` | <code>string</code> | 动效播放速度，快速。用于小型元素动画交互 | — |
| `motionDurationMid` | <code>string</code> | 动效播放速度，中速。用于中型元素动画交互 | — |
| `motionDurationSlow` | <code>string</code> | 动效播放速度，慢速。用于大型元素如面板动画交互 | — |

## 组件索引

下表覆盖 ComponentTokenMap 的全部 70 个键。Wave 是类型中明确标记的内部项，列出供完整核对，不建议业务使用。没有专属变量不等于没有样式，也不等于可随意新增 token。

| 组件配置键 | 专属变量数 | 跳转 |
| --- | --- | --- |
| `Addon` | 0 | [查看](#component-addon) |
| `Affix` | 1 | [查看](#component-affix) |
| `Alert` | 4 | [查看](#component-alert) |
| `Anchor` | 2 | [查看](#component-anchor) |
| `App` | 0 | [查看](#component-app) |
| `Avatar` | 12 | [查看](#component-avatar) |
| `BackTop` | 1 | [查看](#component-backtop) |
| `Badge` | 9 | [查看](#component-badge) |
| `BorderBeam` | 0 | [查看](#component-borderbeam) |
| `Breadcrumb` | 7 | [查看](#component-breadcrumb) |
| `Button` | 43 | [查看](#component-button) |
| `Calendar` | 6 | [查看](#component-calendar) |
| `Card` | 13 | [查看](#component-card) |
| `Carousel` | 8 | [查看](#component-carousel) |
| `Cascader` | 8 | [查看](#component-cascader) |
| `Checkbox` | 0 | [查看](#component-checkbox) |
| `Collapse` | 10 | [查看](#component-collapse) |
| `ColorPicker` | 0 | [查看](#component-colorpicker) |
| `DatePicker` | 40 | [查看](#component-datepicker) |
| `Descriptions` | 10 | [查看](#component-descriptions) |
| `Divider` | 3 | [查看](#component-divider) |
| `Drawer` | 4 | [查看](#component-drawer) |
| `Dropdown` | 2 | [查看](#component-dropdown) |
| `Empty` | 0 | [查看](#component-empty) |
| `Flex` | 0 | [查看](#component-flex) |
| `FloatButton` | 0 | [查看](#component-floatbutton) |
| `Form` | 10 | [查看](#component-form) |
| `Grid` | 0 | [查看](#component-grid) |
| `Image` | 6 | [查看](#component-image) |
| `Input` | 17 | [查看](#component-input) |
| `InputNumber` | 26 | [查看](#component-inputnumber) |
| `Layout` | 19 | [查看](#component-layout) |
| `List` | 11 | [查看](#component-list) |
| `Listy` | 2 | [查看](#component-listy) |
| `Masonry` | 0 | [查看](#component-masonry) |
| `Mentions` | 20 | [查看](#component-mentions) |
| `Menu` | 78 | [查看](#component-menu) |
| `Message` | 3 | [查看](#component-message) |
| `Modal` | 6 | [查看](#component-modal) |
| `Notification` | 7 | [查看](#component-notification) |
| `Pagination` | 12 | [查看](#component-pagination) |
| `Popconfirm` | 1 | [查看](#component-popconfirm) |
| `Popover` | 4 | [查看](#component-popover) |
| `Progress` | 6 | [查看](#component-progress) |
| `QRCode` | 0 | [查看](#component-qrcode) |
| `Radio` | 14 | [查看](#component-radio) |
| `Rate` | 6 | [查看](#component-rate) |
| `Result` | 4 | [查看](#component-result) |
| `Segmented` | 8 | [查看](#component-segmented) |
| `Select` | 24 | [查看](#component-select) |
| `Skeleton` | 8 | [查看](#component-skeleton) |
| `Slider` | 18 | [查看](#component-slider) |
| `Space` | 0 | [查看](#component-space) |
| `Spin` | 4 | [查看](#component-spin) |
| `Splitter` | 4 | [查看](#component-splitter) |
| `Statistic` | 2 | [查看](#component-statistic) |
| `Steps` | 13 | [查看](#component-steps) |
| `Switch` | 13 | [查看](#component-switch) |
| `Table` | 31 | [查看](#component-table) |
| `Tabs` | 26 | [查看](#component-tabs) |
| `Tag` | 3 | [查看](#component-tag) |
| `Timeline` | 6 | [查看](#component-timeline) |
| `Tooltip` | 2 | [查看](#component-tooltip) |
| `Tour` | 4 | [查看](#component-tour) |
| `Transfer` | 6 | [查看](#component-transfer) |
| `Tree` | 9 | [查看](#component-tree) |
| `TreeSelect` | 7 | [查看](#component-treeselect) |
| `Typography` | 2 | [查看](#component-typography) |
| `Upload` | 2 | [查看](#component-upload) |
| `Wave` | 0 | [查看](#component-wave) |

## 各组件专属变量

<a id="component-addon"></a>

### Addon

配置路径：`theme.components.Addon`。

本版本没有组件专属 token。可覆盖它实际消费的全局 token；不要将内部样式计算字段当作公开配置项。

<a id="component-affix"></a>

### Affix

配置路径：`theme.components.Affix`。

声明来源：`es/affix/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `zIndexPopup` | <code>number</code> | 弹出层的 z-index | — |

<a id="component-alert"></a>

### Alert

配置路径：`theme.components.Alert`。

声明来源：`es/alert/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `borderRadius` | <code>CSSProperties['borderRadius']</code> | 组件圆角 | 起始版本 6.6.0 |
| `defaultPadding` | <code>CSSProperties['padding']</code> | 默认内间距 | — |
| `withDescriptionPadding` | <code>CSSProperties['padding']</code> | 带有描述的内间距 | — |
| `withDescriptionIconSize` | <code>number &#124; string</code> | 带有描述时的图标尺寸 | — |

<a id="component-anchor"></a>

### Anchor

配置路径：`theme.components.Anchor`。

声明来源：`es/anchor/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `linkPaddingBlock` | <code>number</code> | 链接纵向内间距 | — |
| `linkPaddingInlineStart` | <code>number</code> | 链接横向内间距 | — |

<a id="component-app"></a>

### App

配置路径：`theme.components.App`。

本版本没有组件专属 token。可覆盖它实际消费的全局 token；不要将内部样式计算字段当作公开配置项。

<a id="component-avatar"></a>

### Avatar

配置路径：`theme.components.Avatar`。

声明来源：`es/avatar/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `containerSize` | <code>number</code> | 头像尺寸 | — |
| `containerSizeLG` | <code>number</code> | 大号头像尺寸 | — |
| `containerSizeSM` | <code>number</code> | 小号头像尺寸 | — |
| `textFontSize` | <code>number</code> | 头像文字大小 | — |
| `textFontSizeLG` | <code>number</code> | 大号头像文字大小 | — |
| `textFontSizeSM` | <code>number</code> | 小号头像文字大小 | — |
| `iconFontSize` | <code>number</code> | 头像图标大小 | — |
| `iconFontSizeLG` | <code>number &#124; string</code> | 大号头像图标大小 | — |
| `iconFontSizeSM` | <code>number</code> | 小号头像图标大小 | — |
| `groupSpace` | <code>number</code> | 头像组间距 | — |
| `groupOverlapping` | <code>number</code> | 头像组重叠宽度 | — |
| `groupBorderColor` | <code>string</code> | 头像组边框颜色 | — |

<a id="component-backtop"></a>

### BackTop

配置路径：`theme.components.BackTop`。

声明来源：`es/back-top/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `zIndexPopup` | <code>number</code> | 弹出层的 z-index | — |

<a id="component-badge"></a>

### Badge

配置路径：`theme.components.Badge`。

声明来源：`es/badge/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `indicatorZIndex` | <code>number &#124; string</code> | 徽标 z-index | — |
| `indicatorHeight` | <code>number &#124; string</code> | 徽标高度 | — |
| `indicatorHeightSM` | <code>number &#124; string</code> | 小号徽标高度 | — |
| `dotSize` | <code>number</code> | 点状徽标尺寸 | — |
| `textFontSize` | <code>number</code> | 徽标文本尺寸 | — |
| `textFontSizeSM` | <code>number</code> | 小号徽标文本尺寸 | — |
| `textFontWeight` | <code>number &#124; string</code> | 徽标文本粗细 | — |
| `statusSize` | <code>number</code> | 状态徽标尺寸 | — |
| `paddingInline` | <code>number &#124; string</code> | 多字符徽标水平内边距 | — |

<a id="component-borderbeam"></a>

### BorderBeam

配置路径：`theme.components.BorderBeam`。

本版本没有组件专属 token。可覆盖它实际消费的全局 token；不要将内部样式计算字段当作公开配置项。

<a id="component-breadcrumb"></a>

### Breadcrumb

配置路径：`theme.components.Breadcrumb`。

声明来源：`es/breadcrumb/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `itemColor` | <code>string</code> | 面包屑项文字颜色 | — |
| `iconFontSize` | <code>number</code> | 图标大小 | — |
| `linkColor` | <code>string</code> | 链接文字颜色 | — |
| `linkHoverColor` | <code>string</code> | 链接文字悬浮颜色 | — |
| `lastItemColor` | <code>string</code> | 最后一项文字颜色 | — |
| `separatorMargin` | <code>number</code> | 分隔符外间距 | — |
| `separatorColor` | <code>string</code> | 分隔符颜色 | — |

<a id="component-button"></a>

### Button

配置路径：`theme.components.Button`。

声明来源：`es/button/style/token.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `fontWeight` | <code>CSSProperties['fontWeight']</code> | 文字字重 | — |
| `iconGap` | <code>CSSProperties['gap']</code> | 图标文字间距 | — |
| `defaultShadow` | <code>string</code> | 默认按钮阴影 | — |
| `primaryShadow` | <code>string</code> | 主要按钮阴影 | — |
| `dangerShadow` | <code>string</code> | 危险按钮阴影 | — |
| `primaryColor` | <code>string</code> | 主要按钮文本颜色 | — |
| `defaultColor` | <code>string</code> | 默认按钮文本颜色 | — |
| `defaultBg` | <code>string</code> | 默认按钮背景色 | — |
| `defaultBorderColor` | <code>string</code> | 默认按钮边框颜色 | — |
| `dangerColor` | <code>string</code> | 危险按钮文本颜色 | — |
| `defaultHoverBg` | <code>string</code> | 默认按钮悬浮态背景色 | — |
| `defaultHoverColor` | <code>string</code> | 默认按钮悬浮态文本颜色 | — |
| `defaultHoverBorderColor` | <code>string</code> | 默认按钮悬浮态边框颜色 | — |
| `defaultActiveBg` | <code>string</code> | 默认按钮激活态背景色 | — |
| `defaultActiveColor` | <code>string</code> | 默认按钮激活态文字颜色 | — |
| `defaultActiveBorderColor` | <code>string</code> | 默认按钮激活态边框颜色 | — |
| `borderColorDisabled` | <code>string</code> | 禁用状态边框颜色 | 已弃用：use `colorBorderDisabled` instead |
| `defaultGhostColor` | <code>string</code> | 默认幽灵按钮文本颜色 | — |
| `ghostBg` | <code>string</code> | 幽灵按钮背景色 | — |
| `defaultGhostBorderColor` | <code>string</code> | 默认幽灵按钮边框颜色 | — |
| `solidTextColor` | <code>string</code> | 默认实心按钮的文本色 | — |
| `textTextColor` | <code>string</code> | 默认文本按钮的文本色 | — |
| `textTextHoverColor` | <code>string</code> | 默认文本按钮悬浮态文本颜色 | — |
| `textTextActiveColor` | <code>string</code> | 默认文本按钮激活态文字颜色 | — |
| `paddingInline` | <code>CSSProperties['paddingInline']</code> | 按钮横向内间距 | — |
| `paddingInlineLG` | <code>CSSProperties['paddingInline']</code> | 大号按钮横向内间距 | — |
| `paddingInlineSM` | <code>CSSProperties['paddingInline']</code> | 小号按钮横向内间距 | — |
| `paddingBlock` | <code>CSSProperties['paddingBlock']</code> | 按钮纵向内间距 | 已弃用：not used |
| `paddingBlockLG` | <code>CSSProperties['paddingBlock']</code> | 大号按钮纵向内间距 | 已弃用：not used |
| `paddingBlockSM` | <code>CSSProperties['paddingBlock']</code> | 小号按钮纵向内间距 | 已弃用：not used |
| `onlyIconSize` | <code>number &#124; string</code> | 只有图标的按钮图标尺寸 | — |
| `onlyIconSizeLG` | <code>number &#124; string</code> | 大号只有图标的按钮图标尺寸 | — |
| `onlyIconSizeSM` | <code>number &#124; string</code> | 小号只有图标的按钮图标尺寸 | — |
| `linkHoverBg` | <code>string</code> | 链接按钮悬浮态背景色 | — |
| `textHoverBg` | <code>string</code> | 文本按钮悬浮态背景色 | — |
| `contentFontSize` | <code>number</code> | 按钮内容字体大小 | — |
| `contentFontSizeLG` | <code>number</code> | 大号按钮内容字体大小 | — |
| `contentFontSizeSM` | <code>number</code> | 小号按钮内容字体大小 | — |
| `contentLineHeight` | <code>number</code> | 按钮内容字体行高 | 已弃用：not used |
| `contentLineHeightLG` | <code>number</code> | 大号按钮内容字体行高 | 已弃用：not used |
| `contentLineHeightSM` | <code>number</code> | 小号按钮内容字体行高 | 已弃用：not used |
| `defaultBgDisabled` | <code>string</code> | type='default' 禁用状态下的背景颜色 | — |
| `dashedBgDisabled` | <code>string</code> | type='dashed' 禁用状态下的背景颜色 | — |

<a id="component-calendar"></a>

### Calendar

配置路径：`theme.components.Calendar`。

声明来源：`es/calendar/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `yearControlWidth` | <code>number &#124; string</code> | 年选择器宽度 | — |
| `monthControlWidth` | <code>number &#124; string</code> | 月选择器宽度 | — |
| `miniContentHeight` | <code>number &#124; string</code> | 迷你日历内容高度 | — |
| `fullBg` | <code>string</code> | 完整日历背景色 | — |
| `fullPanelBg` | <code>string</code> | 完整日历面板背景色 | — |
| `itemActiveBg` | <code>string</code> | 日期项选中背景色 | — |

<a id="component-card"></a>

### Card

配置路径：`theme.components.Card`。

声明来源：`es/card/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `headerBg` | <code>string</code> | 卡片头部背景色 | — |
| `headerFontSize` | <code>number &#124; string</code> | 卡片头部文字大小 | — |
| `headerFontSizeSM` | <code>number &#124; string</code> | 小号卡片头部文字大小 | — |
| `headerHeight` | <code>number &#124; string</code> | 卡片头部高度 | — |
| `headerHeightSM` | <code>number &#124; string</code> | 小号卡片头部高度 | — |
| `bodyPaddingSM` | <code>number</code> | 小号卡片内边距 | — |
| `headerPaddingSM` | <code>number</code> | 小号卡片头部内边距 | — |
| `bodyPadding` | <code>number</code> | 卡片内边距 | — |
| `headerPadding` | <code>number</code> | 卡片头部内边距 | — |
| `actionsBg` | <code>string</code> | 操作区背景色 | — |
| `actionsLiMargin` | <code>string</code> | 操作区每一项的外间距 | — |
| `tabsMarginBottom` | <code>number</code> | 内置标签页组件下间距 | — |
| `extraColor` | <code>string</code> | 额外区文字颜色 | — |

<a id="component-carousel"></a>

### Carousel

配置路径：`theme.components.Carousel`。

声明来源：`es/carousel/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `dotWidth` | <code>number &#124; string</code> | 指示点宽度 | — |
| `dotHeight` | <code>number &#124; string</code> | 指示点高度 | — |
| `dotGap` | <code>number</code> | 指示点之间的间距 | — |
| `dotOffset` | <code>number</code> | 指示点距离边缘的距离 | — |
| `dotWidthActive` | <code>number</code> | 旧名称；激活态指示点宽度。请改用 dotActiveWidth。 | 已弃用：Use `dotActiveWidth` instead. |
| `dotActiveWidth` | <code>number &#124; string</code> | 激活态指示点宽度 | — |
| `arrowSize` | <code>number</code> | 切换箭头大小 | — |
| `arrowOffset` | <code>number</code> | 切换箭头边距 | — |

<a id="component-cascader"></a>

### Cascader

配置路径：`theme.components.Cascader`。

声明来源：`es/cascader/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `controlWidth` | <code>number &#124; string</code> | 选择器宽度 | — |
| `controlItemWidth` | <code>number &#124; string</code> | 选项宽度 | — |
| `dropdownHeight` | <code>number &#124; string</code> | 下拉菜单高度 | — |
| `optionSelectedBg` | <code>string</code> | 选项选中时背景色 | — |
| `optionSelectedColor` | <code>string</code> | 选项选中时文本颜色 | — |
| `optionSelectedFontWeight` | <code>CSSProperties['fontWeight']</code> | 选项选中时字重 | — |
| `optionPadding` | <code>CSSProperties['padding']</code> | 选项内间距 | — |
| `menuPadding` | <code>CSSProperties['padding']</code> | 选项菜单（单列）内间距 | — |

<a id="component-checkbox"></a>

### Checkbox

配置路径：`theme.components.Checkbox`。

本版本没有组件专属 token。可覆盖它实际消费的全局 token；不要将内部样式计算字段当作公开配置项。

<a id="component-collapse"></a>

### Collapse

配置路径：`theme.components.Collapse`。

声明来源：`es/collapse/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `headerPadding` | <code>CSSProperties['padding']</code> | 折叠面板头部内边距 | — |
| `headerPaddingSM` | <code>CSSProperties['padding']</code> | 小号折叠面板头部内边距 | — |
| `headerPaddingLG` | <code>CSSProperties['padding']</code> | 大号折叠面板头部内边距 | — |
| `headerBg` | <code>string</code> | 折叠面板头部背景 | — |
| `contentPadding` | <code>CSSProperties['padding']</code> | 折叠面板内容内边距 | — |
| `contentPaddingSM` | <code>CSSProperties['padding']</code> | 小号折叠面板内容内边距 | — |
| `contentPaddingLG` | <code>CSSProperties['padding']</code> | 大号折叠面板内容内边距 | — |
| `contentBg` | <code>string</code> | 折叠面板内容背景 | — |
| `borderlessContentPadding` | <code>CSSProperties['padding']</code> | 简约风格折叠面板的内容内边距 | — |
| `borderlessContentBg` | <code>string</code> | 简约风格折叠面板的内容背景 | — |

<a id="component-colorpicker"></a>

### ColorPicker

配置路径：`theme.components.ColorPicker`。

本版本没有组件专属 token。可覆盖它实际消费的全局 token；不要将内部样式计算字段当作公开配置项。

<a id="component-datepicker"></a>

### DatePicker

配置路径：`theme.components.DatePicker`。

声明来源：`es/date-picker/style/token.d.ts`、`es/input/style/token.d.ts`、`es/select/style/token.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `presetsWidth` | <code>number</code> | 预设区域宽度 | — |
| `presetsMaxWidth` | <code>number</code> | 预设区域最大宽度 | — |
| `zIndexPopup` | <code>number</code> | 弹窗 z-index | — |
| `paddingInline` | <code>number</code> | 输入框横向内边距 | — |
| `paddingInlineSM` | <code>number</code> | 小号输入框横向内边距 | — |
| `paddingInlineLG` | <code>number</code> | 大号输入框横向内边距 | — |
| `paddingBlock` | <code>number</code> | 输入框纵向内边距 | — |
| `paddingBlockSM` | <code>number</code> | 小号输入框纵向内边距 | — |
| `paddingBlockLG` | <code>number</code> | 大号输入框纵向内边距 | — |
| `addonBg` | <code>string</code> | 前/后置标签背景色 | — |
| `hoverBorderColor` | <code>string</code> | 悬浮态边框色 | — |
| `activeBorderColor` | <code>string</code> | 激活态边框色 | — |
| `activeShadow` | <code>string</code> | 激活态阴影 | — |
| `errorActiveShadow` | <code>string</code> | 错误状态时激活态阴影 | — |
| `warningActiveShadow` | <code>string</code> | 警告状态时激活态阴影 | — |
| `hoverBg` | <code>string</code> | 输入框hover状态时背景颜色 | — |
| `activeBg` | <code>string</code> | 输入框激活状态时背景颜色 | — |
| `inputFontSize` | <code>number</code> | 字体大小 | — |
| `inputFontSizeLG` | <code>number</code> | 大号字体大小 | — |
| `inputFontSizeSM` | <code>number</code> | 小号字体大小 | — |
| `cellHoverBg` | <code>string</code> | 单元格悬浮态背景色 | — |
| `cellActiveWithRangeBg` | <code>string</code> | 选取范围内的单元格背景色 | — |
| `cellHoverWithRangeBg` | <code>string</code> | 选取范围内的单元格悬浮态背景色 | — |
| `cellBgDisabled` | <code>string</code> | 单元格禁用态背景色 | — |
| `cellRangeBorderColor` | <code>string</code> | 选取范围时单元格边框色 | — |
| `timeColumnWidth` | <code>number</code> | 时间列宽度 | — |
| `timeColumnHeight` | <code>number</code> | 时间列高度 | — |
| `timeCellHeight` | <code>number</code> | 时间单元格高度 | — |
| `cellHeight` | <code>number</code> | 单元格高度 | — |
| `cellWidth` | <code>number</code> | 单元格宽度 | — |
| `textHeight` | <code>number</code> | 单元格文本高度 | — |
| `withoutTimeCellHeight` | <code>number</code> | 十年/年/季/月/周单元格高度 | — |
| `multipleItemBg` | <code>string</code> | 多选标签背景色 | — |
| `multipleItemBorderColor` | <code>string</code> | 多选标签边框色 | — |
| `multipleItemHeight` | <code>number</code> | 多选标签高度 | — |
| `multipleItemHeightSM` | <code>number</code> | 小号多选标签高度 | — |
| `multipleItemHeightLG` | <code>number</code> | 大号多选标签高度 | — |
| `multipleSelectorBgDisabled` | <code>string</code> | 多选框禁用背景 | — |
| `multipleItemColorDisabled` | <code>string</code> | 多选标签禁用文本颜色 | — |
| `multipleItemBorderColorDisabled` | <code>string</code> | 多选标签禁用边框色 | — |

<a id="component-descriptions"></a>

### Descriptions

配置路径：`theme.components.Descriptions`。

声明来源：`es/descriptions/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `labelBg` | <code>string</code> | 标签背景色 | — |
| `labelColor` | <code>string</code> | 标签文字颜色 | — |
| `titleColor` | <code>string</code> | 标题文字颜色 | — |
| `titleMarginBottom` | <code>number</code> | 标题下间距 | — |
| `itemPaddingBottom` | <code>number</code> | 子项下间距 | — |
| `itemPaddingEnd` | <code>number</code> | 子项结束间距 | — |
| `colonMarginRight` | <code>number</code> | 冒号右间距 | — |
| `colonMarginLeft` | <code>number</code> | 冒号左间距 | — |
| `contentColor` | <code>string</code> | 内容区域文字颜色 | — |
| `extraColor` | <code>string</code> | 额外区域文字颜色 | — |

<a id="component-divider"></a>

### Divider

配置路径：`theme.components.Divider`。

声明来源：`es/divider/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `textPaddingInline` | <code>CSSProperties['paddingInline']</code> | 文本横向内间距 | — |
| `orientationMargin` | <code>number</code> | 文本与边缘距离，取值 0 ～ 1 | — |
| `verticalMarginInline` | <code>CSSProperties['marginInline']</code> | 纵向分割线的横向外间距 | — |

<a id="component-drawer"></a>

### Drawer

配置路径：`theme.components.Drawer`。

声明来源：`es/drawer/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `zIndexPopup` | <code>number</code> | 弹窗 z-index | — |
| `footerPaddingBlock` | <code>number</code> | 底部区域纵向内间距 | — |
| `footerPaddingInline` | <code>number</code> | 底部区域横向内间距 | — |
| `draggerSize` | <code>number</code> | 拖拽手柄大小 | — |

<a id="component-dropdown"></a>

### Dropdown

配置路径：`theme.components.Dropdown`。

声明来源：`es/dropdown/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `zIndexPopup` | <code>number</code> | 下拉菜单 z-index | — |
| `paddingBlock` | <code>CSSProperties['paddingBlock']</code> | 下拉菜单纵向内边距 | — |

<a id="component-empty"></a>

### Empty

配置路径：`theme.components.Empty`。

本版本没有组件专属 token。可覆盖它实际消费的全局 token；不要将内部样式计算字段当作公开配置项。

<a id="component-flex"></a>

### Flex

配置路径：`theme.components.Flex`。

本版本没有组件专属 token。可覆盖它实际消费的全局 token；不要将内部样式计算字段当作公开配置项。

<a id="component-floatbutton"></a>

### FloatButton

配置路径：`theme.components.FloatButton`。

本版本没有组件专属 token。可覆盖它实际消费的全局 token；不要将内部样式计算字段当作公开配置项。

<a id="component-form"></a>

### Form

配置路径：`theme.components.Form`。

声明来源：`es/form/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `labelRequiredMarkColor` | <code>string</code> | 必填项标记颜色 | — |
| `labelColor` | <code>string</code> | 标签颜色 | — |
| `labelFontSize` | <code>number</code> | 标签字体大小 | — |
| `labelHeight` | <code>number &#124; string</code> | 标签高度 | — |
| `labelColonMarginInlineStart` | <code>number</code> | 标签冒号前间距 | — |
| `labelColonMarginInlineEnd` | <code>number</code> | 标签冒号后间距 | — |
| `itemMarginBottom` | <code>number</code> | 表单项间距 | — |
| `inlineItemMarginBottom` | <code>number</code> | 行内布局表单项间距 | — |
| `verticalLabelPadding` | <code>CSSProperties['padding']</code> | 垂直布局标签内边距 | — |
| `verticalLabelMargin` | <code>CSSProperties['margin']</code> | 垂直布局标签外边距 | — |

<a id="component-grid"></a>

### Grid

配置路径：`theme.components.Grid`。

本版本没有组件专属 token。可覆盖它实际消费的全局 token；不要将内部样式计算字段当作公开配置项。

<a id="component-image"></a>

### Image

配置路径：`theme.components.Image`。

声明来源：`es/image/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `zIndexPopup` | <code>number</code> | 预览浮层 z-index | — |
| `previewOperationSize` | <code>number</code> | 预览操作图标大小 | — |
| `previewOperationColor` | <code>string</code> | 预览操作图标颜色 | — |
| `previewOperationHoverColor` | <code>string</code> | 预览操作图标悬浮颜色 | — |
| `previewOperationColorDisabled` | <code>string</code> | 预览操作图标禁用颜色 | — |
| `progressAnimationDuration` | <code>string</code> | 加载动画基础时长 | — |

<a id="component-input"></a>

### Input

配置路径：`theme.components.Input`。

声明来源：`es/input/style/token.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `paddingInline` | <code>number</code> | 输入框横向内边距 | — |
| `paddingInlineSM` | <code>number</code> | 小号输入框横向内边距 | — |
| `paddingInlineLG` | <code>number</code> | 大号输入框横向内边距 | — |
| `paddingBlock` | <code>number</code> | 输入框纵向内边距 | — |
| `paddingBlockSM` | <code>number</code> | 小号输入框纵向内边距 | — |
| `paddingBlockLG` | <code>number</code> | 大号输入框纵向内边距 | — |
| `addonBg` | <code>string</code> | 前/后置标签背景色 | — |
| `hoverBorderColor` | <code>string</code> | 悬浮态边框色 | — |
| `activeBorderColor` | <code>string</code> | 激活态边框色 | — |
| `activeShadow` | <code>string</code> | 激活态阴影 | — |
| `errorActiveShadow` | <code>string</code> | 错误状态时激活态阴影 | — |
| `warningActiveShadow` | <code>string</code> | 警告状态时激活态阴影 | — |
| `hoverBg` | <code>string</code> | 输入框hover状态时背景颜色 | — |
| `activeBg` | <code>string</code> | 输入框激活状态时背景颜色 | — |
| `inputFontSize` | <code>number</code> | 字体大小 | — |
| `inputFontSizeLG` | <code>number</code> | 大号字体大小 | — |
| `inputFontSizeSM` | <code>number</code> | 小号字体大小 | — |

<a id="component-inputnumber"></a>

### InputNumber

配置路径：`theme.components.InputNumber`。

声明来源：`es/input-number/style/token.d.ts`、`es/input/style/token.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `controlWidth` | <code>number</code> | 输入框宽度 | — |
| `handleWidth` | <code>number</code> | 操作按钮宽度 | — |
| `handleFontSize` | <code>number</code> | 操作按钮图标大小 | — |
| `handleVisible` | <code>'auto' &#124; true</code> | 操作按钮可见性 | — |
| `handleBg` | <code>string</code> | 操作按钮背景色 | — |
| `handleActiveBg` | <code>string</code> | 操作按钮激活背景色 | — |
| `handleHoverColor` | <code>string</code> | 操作按钮悬浮颜色 | — |
| `handleBorderColor` | <code>string</code> | 操作按钮边框颜色 | — |
| `filledHandleBg` | <code>string</code> | 面性变体操作按钮背景色 | — |
| `paddingInline` | <code>number</code> | 输入框横向内边距 | — |
| `paddingInlineSM` | <code>number</code> | 小号输入框横向内边距 | — |
| `paddingInlineLG` | <code>number</code> | 大号输入框横向内边距 | — |
| `paddingBlock` | <code>number</code> | 输入框纵向内边距 | — |
| `paddingBlockSM` | <code>number</code> | 小号输入框纵向内边距 | — |
| `paddingBlockLG` | <code>number</code> | 大号输入框纵向内边距 | — |
| `addonBg` | <code>string</code> | 前/后置标签背景色 | — |
| `hoverBorderColor` | <code>string</code> | 悬浮态边框色 | — |
| `activeBorderColor` | <code>string</code> | 激活态边框色 | — |
| `activeShadow` | <code>string</code> | 激活态阴影 | — |
| `errorActiveShadow` | <code>string</code> | 错误状态时激活态阴影 | — |
| `warningActiveShadow` | <code>string</code> | 警告状态时激活态阴影 | — |
| `hoverBg` | <code>string</code> | 输入框hover状态时背景颜色 | — |
| `activeBg` | <code>string</code> | 输入框激活状态时背景颜色 | — |
| `inputFontSize` | <code>number</code> | 字体大小 | — |
| `inputFontSizeLG` | <code>number</code> | 大号字体大小 | — |
| `inputFontSizeSM` | <code>number</code> | 小号字体大小 | — |

<a id="component-layout"></a>

### Layout

配置路径：`theme.components.Layout`。

声明来源：`es/layout/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `colorBgHeader` | <code>string</code> | 旧名称；顶部背景色。请改用 headerBg。 | 已弃用：Use headerBg instead |
| `colorBgBody` | <code>string</code> | 旧名称；主体部分背景色。请改用 bodyBg。 | 已弃用：Use bodyBg instead |
| `colorBgTrigger` | <code>string</code> | 旧名称；侧边栏开关背景色。请改用 triggerBg。 | 已弃用：Use triggerBg instead |
| `bodyBg` | <code>string</code> | 主体部分背景色 | — |
| `headerBg` | <code>string</code> | 顶部背景色 | — |
| `headerHeight` | <code>number &#124; string</code> | 顶部高度 | — |
| `headerPadding` | <code>CSSProperties['padding']</code> | 顶部内边距 | — |
| `headerColor` | <code>string</code> | 顶部文字颜色 | — |
| `footerPadding` | <code>CSSProperties['padding']</code> | 页脚内边距 | — |
| `footerBg` | <code>string</code> | 页脚背景色 | — |
| `siderBg` | <code>string</code> | 侧边栏背景色 | — |
| `triggerHeight` | <code>number &#124; string</code> | 侧边栏开关高度 | — |
| `triggerBg` | <code>string</code> | 侧边栏开关背景色 | — |
| `triggerColor` | <code>string</code> | 侧边栏开关颜色 | — |
| `zeroTriggerWidth` | <code>number</code> | collapse 为 0 时侧边栏开关宽度 | — |
| `zeroTriggerHeight` | <code>number</code> | collapse 为 0 时侧边栏开关高度 | — |
| `lightSiderBg` | <code>string</code> | 亮色主题侧边栏背景色 | — |
| `lightTriggerBg` | <code>string</code> | 亮色主题侧边栏开关背景色 | — |
| `lightTriggerColor` | <code>string</code> | 亮色主题侧边栏开关颜色 | — |

<a id="component-list"></a>

### List

配置路径：`theme.components.List`。

声明来源：`es/list/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `contentWidth` | <code>number &#124; string</code> | 内容宽度 | — |
| `itemPaddingLG` | <code>string</code> | 大号列表项内间距 | — |
| `itemPaddingSM` | <code>string</code> | 小号列表项内间距 | — |
| `itemPadding` | <code>string</code> | 列表项内间距 | — |
| `headerBg` | <code>string</code> | 头部区域背景色 | — |
| `footerBg` | <code>string</code> | 底部区域背景色 | — |
| `emptyTextPadding` | <code>CSSProperties['padding']</code> | 空文本内边距 | — |
| `metaMarginBottom` | <code>CSSProperties['marginBottom']</code> | Meta 下间距 | — |
| `avatarMarginRight` | <code>CSSProperties['marginRight']</code> | 头像右间距 | — |
| `titleMarginBottom` | <code>CSSProperties['marginBottom']</code> | 标题下间距 | — |
| `descriptionFontSize` | <code>number</code> | 描述文字大小 | — |

<a id="component-listy"></a>

### Listy

配置路径：`theme.components.Listy`。

声明来源：`es/listy/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `itemPaddingBlock` | <code>number</code> | 列表项的纵向内间距。 | — |
| `itemPaddingInline` | <code>number</code> | 列表项的横向内间距。 | — |

<a id="component-masonry"></a>

### Masonry

配置路径：`theme.components.Masonry`。

本版本没有组件专属 token。可覆盖它实际消费的全局 token；不要将内部样式计算字段当作公开配置项。

<a id="component-mentions"></a>

### Mentions

配置路径：`theme.components.Mentions`。

声明来源：`es/mentions/style/index.d.ts`、`es/input/style/token.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `zIndexPopup` | <code>number</code> | 弹层 z-index | — |
| `dropdownHeight` | <code>number &#124; string</code> | 弹层高度 | — |
| `controlItemWidth` | <code>number &#124; string</code> | 菜单项高度 | — |
| `paddingInline` | <code>number</code> | 输入框横向内边距 | — |
| `paddingInlineSM` | <code>number</code> | 小号输入框横向内边距 | — |
| `paddingInlineLG` | <code>number</code> | 大号输入框横向内边距 | — |
| `paddingBlock` | <code>number</code> | 输入框纵向内边距 | — |
| `paddingBlockSM` | <code>number</code> | 小号输入框纵向内边距 | — |
| `paddingBlockLG` | <code>number</code> | 大号输入框纵向内边距 | — |
| `addonBg` | <code>string</code> | 前/后置标签背景色 | — |
| `hoverBorderColor` | <code>string</code> | 悬浮态边框色 | — |
| `activeBorderColor` | <code>string</code> | 激活态边框色 | — |
| `activeShadow` | <code>string</code> | 激活态阴影 | — |
| `errorActiveShadow` | <code>string</code> | 错误状态时激活态阴影 | — |
| `warningActiveShadow` | <code>string</code> | 警告状态时激活态阴影 | — |
| `hoverBg` | <code>string</code> | 输入框hover状态时背景颜色 | — |
| `activeBg` | <code>string</code> | 输入框激活状态时背景颜色 | — |
| `inputFontSize` | <code>number</code> | 字体大小 | — |
| `inputFontSizeLG` | <code>number</code> | 大号字体大小 | — |
| `inputFontSizeSM` | <code>number</code> | 小号字体大小 | — |

<a id="component-menu"></a>

### Menu

配置路径：`theme.components.Menu`。

声明来源：`es/menu/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `dropdownWidth` | <code>number &#124; string</code> | 弹出菜单的宽度 | — |
| `zIndexPopup` | <code>number</code> | 弹出菜单的 z-index | — |
| `colorGroupTitle` | <code>string</code> | 旧名称；分组标题文字颜色。请改用 groupTitleColor。 | 已弃用：Use `groupTitleColor` instead |
| `groupTitleColor` | <code>string</code> | 分组标题文字颜色 | — |
| `groupTitleLineHeight` | <code>string &#124; number</code> | 分组标题文字高度 | — |
| `groupTitleFontSize` | <code>number</code> | 分组标题文字大小 | — |
| `radiusItem` | <code>number</code> | 旧名称；菜单项的圆角。请改用 itemBorderRadius。 | 已弃用：Use `itemBorderRadius` instead |
| `itemBorderRadius` | <code>number</code> | 菜单项的圆角 | — |
| `radiusSubMenuItem` | <code>number</code> | 旧名称；子菜单项的圆角。请改用 subMenuItemBorderRadius。 | 已弃用：Use `subMenuItemBorderRadius` instead |
| `subMenuItemBorderRadius` | <code>number</code> | 子菜单项的圆角 | — |
| `colorItemText` | <code>string</code> | 旧名称；菜单项文字颜色。请改用 itemColor。 | 已弃用：Use `itemColor` instead |
| `itemColor` | <code>string</code> | 菜单项文字颜色 | — |
| `colorItemTextHover` | <code>string</code> | 旧名称；菜单项文字悬浮颜色。请改用 itemHoverColor。 | 已弃用：Use `itemHoverColor` instead |
| `itemHoverColor` | <code>string</code> | 菜单项文字悬浮颜色 | — |
| `colorItemTextHoverHorizontal` | <code>string</code> | 旧名称；水平菜单项文字悬浮颜色。请改用 horizontalItemHoverColor。 | 已弃用：Use `horizontalItemHoverColor` instead |
| `horizontalItemHoverColor` | <code>string</code> | 水平菜单项文字悬浮颜色 | — |
| `colorItemTextSelected` | <code>string</code> | 旧名称；菜单项文字选中颜色。请改用 itemSelectedColor。 | 已弃用：Use `itemSelectedColor` instead |
| `itemSelectedColor` | <code>string</code> | 菜单项文字选中颜色 | — |
| `subMenuItemSelectedColor` | <code>string</code> | 子菜单内有选中项时，子菜单标题色 | — |
| `colorItemTextSelectedHorizontal` | <code>string</code> | 旧名称；水平菜单项文字选中颜色。请改用 horizontalItemSelectedColor。 | 已弃用：Use `horizontalItemSelectedColor` instead |
| `horizontalItemSelectedColor` | <code>string</code> | 水平菜单项文字选中颜色 | — |
| `colorItemTextDisabled` | <code>string</code> | 旧名称；菜单项文字禁用颜色。请改用 itemDisabledColor。 | 已弃用：Use `itemDisabledColor` instead |
| `itemDisabledColor` | <code>string</code> | 菜单项文字禁用颜色 | — |
| `colorDangerItemText` | <code>string</code> | 旧名称；危险菜单项文字颜色。请改用 dangerItemColor。 | 已弃用：Use `dangerItemColor` instead |
| `dangerItemColor` | <code>string</code> | 危险菜单项文字颜色 | — |
| `colorDangerItemTextHover` | <code>string</code> | 旧名称；危险菜单项文字悬浮颜色。请改用 dangerItemHoverColor。 | 已弃用：Use `dangerItemHoverColor` instead |
| `dangerItemHoverColor` | <code>string</code> | 危险菜单项文字悬浮颜色 | — |
| `colorDangerItemTextSelected` | <code>string</code> | 旧名称；危险菜单项文字选中颜色。请改用 dangerItemSelectedColor。 | 已弃用：Use `dangerItemSelectedColor` instead |
| `dangerItemSelectedColor` | <code>string</code> | 危险菜单项文字选中颜色 | — |
| `colorDangerItemBgActive` | <code>string</code> | 旧名称；危险菜单项激活态背景色。请改用 dangerItemActiveBg。 | 已弃用：Use `dangerItemActiveBg` instead |
| `dangerItemActiveBg` | <code>string</code> | 危险菜单项激活态背景色 | — |
| `colorDangerItemBgSelected` | <code>string</code> | 旧名称；危险菜单项选中背景色。请改用 dangerItemSelectedBg。 | 已弃用：Use `dangerItemSelectedBg` instead |
| `dangerItemSelectedBg` | <code>string</code> | 危险菜单项选中背景色 | — |
| `colorItemBg` | <code>string</code> | 旧名称；菜单项背景色。请改用 itemBg。 | 已弃用：Use `itemBg` instead |
| `itemBg` | <code>string</code> | 菜单项背景色 | — |
| `colorItemBgHover` | <code>string</code> | 旧名称；菜单项悬浮态背景色。请改用 itemHoverBg。 | 已弃用：Use `itemHoverBg` instead |
| `itemHoverBg` | <code>string</code> | 菜单项悬浮态背景色 | — |
| `colorSubItemBg` | <code>string</code> | 旧名称；子菜单项背景色。请改用 subMenuItemBg。 | 已弃用：Use `subMenuItemBg` instead |
| `subMenuItemBg` | <code>string</code> | 子菜单项背景色 | — |
| `colorItemBgActive` | <code>string</code> | 旧名称；菜单项激活态背景色。请改用 itemActiveBg。 | 已弃用：Use `itemActiveBg` instead |
| `itemActiveBg` | <code>string</code> | 菜单项激活态背景色 | — |
| `colorItemBgSelected` | <code>string</code> | 旧名称；菜单项选中态背景色。请改用 itemSelectedBg。 | 已弃用：Use `itemSelectedBg` instead |
| `itemSelectedBg` | <code>string</code> | 菜单项选中态背景色 | — |
| `colorItemBgSelectedHorizontal` | <code>string</code> | 旧名称；水平菜单项选中态背景色。请改用 horizontalItemSelectedBg。 | 已弃用：Use `horizontalItemSelectedBg` instead |
| `horizontalItemSelectedBg` | <code>string</code> | 水平菜单项选中态背景色 | — |
| `colorActiveBarWidth` | <code>number &#124; string</code> | 旧名称；菜单项指示条宽度。请改用 activeBarWidth。 | 已弃用：Use `activeBarWidth` instead |
| `activeBarWidth` | <code>number &#124; string</code> | 菜单项指示条宽度 | — |
| `colorActiveBarHeight` | <code>number</code> | 旧名称；菜单项指示条高度。请改用 activeBarHeight。 | 已弃用：Use `activeBarHeight` instead |
| `activeBarHeight` | <code>number</code> | 菜单项指示条高度 | — |
| `colorActiveBarBorderSize` | <code>number</code> | 旧名称；菜单项指示条边框宽度。请改用 activeBarBorderWidth。 | 已弃用：Use `activeBarBorderWidth` instead |
| `activeBarBorderWidth` | <code>number &#124; string</code> | 菜单项指示条边框宽度 | — |
| `itemMarginInline` | <code>number</code> | 菜单项横向外间距 | — |
| `horizontalItemHoverBg` | <code>string</code> | 横向菜单项横悬浮态背景色 | — |
| `horizontalItemBorderRadius` | <code>number</code> | 横向菜单项圆角 | — |
| `itemHeight` | <code>number &#124; string</code> | 菜单项高度 | — |
| `collapsedWidth` | <code>number &#124; string</code> | 收起后的宽度 | — |
| `popupBg` | <code>string</code> | 弹出框背景色 | — |
| `itemMarginBlock` | <code>CSSProperties['marginBlock']</code> | 菜单项纵向外间距 | — |
| `itemPaddingInline` | <code>CSSProperties['paddingInline']</code> | 菜单项横向内间距 | — |
| `horizontalLineHeight` | <code>CSSProperties['lineHeight']</code> | 横向菜单行高 | — |
| `iconMarginInlineEnd` | <code>CSSProperties['marginInlineEnd']</code> | 图标与文字间距 | — |
| `iconSize` | <code>number</code> | 图标尺寸 | — |
| `collapsedIconSize` | <code>number</code> | 收起时图标尺寸 | — |
| `darkPopupBg` | <code>string</code> | 暗色模式下的浮层菜单的背景颜色 | — |
| `darkItemColor` | <code>string</code> | 暗色模式下的菜单项文字颜色 | — |
| `darkDangerItemColor` | <code>string</code> | 暗色模式下的危险菜单项文字颜色 | — |
| `darkItemBg` | <code>string</code> | 暗色模式下的菜单项背景 | — |
| `darkSubMenuItemBg` | <code>string</code> | 暗色模式下的子菜单项背景 | — |
| `darkItemSelectedColor` | <code>string</code> | 暗色模式下的菜单项选中颜色 | — |
| `darkItemSelectedBg` | <code>string</code> | 暗色模式下的菜单项选中背景 | — |
| `darkItemHoverBg` | <code>string</code> | 暗色模式下的菜单项悬浮背景 | — |
| `darkGroupTitleColor` | <code>string</code> | 暗色模式下的分组标题文字颜色 | — |
| `darkItemHoverColor` | <code>string</code> | 暗色模式下的菜单项悬浮颜色 | — |
| `darkItemDisabledColor` | <code>string</code> | 暗色模式下的菜单项禁用颜色 | — |
| `darkDangerItemSelectedBg` | <code>string</code> | 暗色模式下的危险菜单项选中背景 | — |
| `darkDangerItemHoverColor` | <code>string</code> | 暗色模式下的危险菜单项悬浮文字背景 | — |
| `darkDangerItemSelectedColor` | <code>string</code> | 暗色模式下的危险菜单项选中文字颜色 | — |
| `darkDangerItemActiveBg` | <code>string</code> | 暗色模式下的危险菜单项激活态背景 | — |

<a id="component-message"></a>

### Message

配置路径：`theme.components.Message`。

声明来源：`es/message/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `zIndexPopup` | <code>number</code> | 提示框 z-index | — |
| `contentBg` | <code>string</code> | 提示框背景色 | — |
| `contentPadding` | <code>CSSProperties['padding']</code> | 提示框内边距 | — |

<a id="component-modal"></a>

### Modal

配置路径：`theme.components.Modal`。

声明来源：`es/modal/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `headerBg` | <code>string</code> | 顶部背景色 | — |
| `titleLineHeight` | <code>number &#124; string</code> | 标题行高 | — |
| `titleFontSize` | <code>number &#124; string</code> | 标题字体大小 | — |
| `titleColor` | <code>string</code> | 标题字体颜色 | — |
| `contentBg` | <code>string</code> | 内容区域背景色 | — |
| `footerBg` | <code>string</code> | 底部区域背景色 | — |

<a id="component-notification"></a>

### Notification

配置路径：`theme.components.Notification`。

声明来源：`es/notification/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `zIndexPopup` | <code>number</code> | 提醒框 z-index | — |
| `width` | <code>number &#124; string</code> | 提醒框宽度 | — |
| `progressBg` | <code>string</code> | 提醒框进度条背景色 | — |
| `colorSuccessBg` | <code>string</code> | 成功提醒框容器背景色 | — |
| `colorErrorBg` | <code>string</code> | 错误提醒框容器背景色 | — |
| `colorInfoBg` | <code>string</code> | 信息提醒框容器背景色 | — |
| `colorWarningBg` | <code>string</code> | 警告提醒框容器背景色 | — |

<a id="component-pagination"></a>

### Pagination

配置路径：`theme.components.Pagination`。

声明来源：`es/pagination/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `itemBg` | <code>string</code> | 页码选项背景色 | — |
| `itemSize` | <code>number</code> | 页码尺寸 | — |
| `itemSizeSM` | <code>number</code> | 小号页码尺寸 | — |
| `itemSizeLG` | <code>number</code> | 大号页码尺寸 | — |
| `itemActiveBg` | <code>string</code> | 页码激活态背景色 | — |
| `itemActiveColor` | <code>string</code> | 页码激活态文字颜色 | — |
| `itemActiveColorHover` | <code>string</code> | 页码激活态文字颜色悬停态 | — |
| `itemLinkBg` | <code>string</code> | 页码链接背景色 | — |
| `itemActiveBgDisabled` | <code>string</code> | 页码激活态禁用状态背景色 | — |
| `itemActiveColorDisabled` | <code>string</code> | 页码激活态禁用状态文字颜色 | — |
| `itemInputBg` | <code>string</code> | 输入框背景色 | — |
| `miniOptionsSizeChangerTop` | <code>number</code> | 每页展示数量选择器 top | — |

<a id="component-popconfirm"></a>

### Popconfirm

配置路径：`theme.components.Popconfirm`。

声明来源：`es/popconfirm/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `zIndexPopup` | <code>number</code> | 确认框 z-index | — |

<a id="component-popover"></a>

### Popover

配置路径：`theme.components.Popover`。

声明来源：`es/popover/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `width` | <code>number &#124; string</code> | 气泡卡片宽度 | 已弃用：Please use `titleMinWidth` instead |
| `minWidth` | <code>number &#124; string</code> | 气泡卡片最小宽度 | 已弃用：Please use `titleMinWidth` instead |
| `titleMinWidth` | <code>number &#124; string</code> | 气泡卡片标题最小宽度 | — |
| `zIndexPopup` | <code>number</code> | 气泡卡片 z-index | — |

<a id="component-progress"></a>

### Progress

配置路径：`theme.components.Progress`。

声明来源：`es/progress/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `defaultColor` | <code>string</code> | 进度条默认颜色 | — |
| `remainingColor` | <code>string</code> | 进度条剩余部分颜色 | — |
| `circleTextColor` | <code>string</code> | 圆形进度条文字颜色 | — |
| `lineBorderRadius` | <code>number</code> | 条状进度条圆角 | — |
| `circleTextFontSize` | <code>string</code> | 圆形进度条文本大小 | — |
| `circleIconFontSize` | <code>string</code> | 圆形进度条图标大小 | — |

<a id="component-qrcode"></a>

### QRCode

配置路径：`theme.components.QRCode`。

本版本没有组件专属 token。可覆盖它实际消费的全局 token；不要将内部样式计算字段当作公开配置项。

<a id="component-radio"></a>

### Radio

配置路径：`theme.components.Radio`。

声明来源：`es/radio/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `radioSize` | <code>number</code> | 单选框大小 | — |
| `dotSize` | <code>number</code> | 单选框圆点大小 | — |
| `dotColorDisabled` | <code>string</code> | 单选框圆点禁用颜色 | — |
| `buttonBg` | <code>string</code> | 单选框按钮背景色 | — |
| `buttonCheckedBg` | <code>string</code> | 单选框按钮选中背景色 | — |
| `buttonColor` | <code>string</code> | 单选框按钮文本颜色 | — |
| `buttonPaddingInline` | <code>number</code> | 单选框按钮横向内间距 | — |
| `buttonCheckedBgDisabled` | <code>string</code> | 单选框按钮选中并禁用时的背景色 | — |
| `buttonCheckedColorDisabled` | <code>string</code> | 单选框按钮选中并禁用时的文本颜色 | — |
| `buttonSolidCheckedColor` | <code>string</code> | 单选框实色按钮选中时的文本颜色 | — |
| `buttonSolidCheckedBg` | <code>string</code> | 单选框实色按钮选中时的背景色 | — |
| `buttonSolidCheckedHoverBg` | <code>string</code> | 单选框实色按钮选中时的悬浮态背景色 | — |
| `buttonSolidCheckedActiveBg` | <code>string</code> | 单选框实色按钮选中时的激活态背景色 | — |
| `wrapperMarginInlineEnd` | <code>number</code> | 单选框右间距 | — |

<a id="component-rate"></a>

### Rate

配置路径：`theme.components.Rate`。

声明来源：`es/rate/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `starColor` | <code>string</code> | 星星颜色 | — |
| `starSize` | <code>number</code> | 星星尺寸 | — |
| `starSizeSM` | <code>number</code> | 小星星尺寸 | — |
| `starSizeLG` | <code>number</code> | 大星星尺寸 | — |
| `starHoverScale` | <code>CSSObject['transform']</code> | 星星悬浮时的缩放 | — |
| `starBg` | <code>string</code> | 星星背景色 | — |

<a id="component-result"></a>

### Result

配置路径：`theme.components.Result`。

声明来源：`es/result/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `titleFontSize` | <code>number &#124; string</code> | 标题字体大小 | — |
| `subtitleFontSize` | <code>number</code> | 副标题字体大小 | — |
| `iconFontSize` | <code>number &#124; string</code> | 图标大小 | — |
| `extraMargin` | <code>CSSProperties['margin']</code> | 额外区域外间距 | — |

<a id="component-segmented"></a>

### Segmented

配置路径：`theme.components.Segmented`。

声明来源：`es/segmented/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `itemColor` | <code>string</code> | 选项文本颜色 | — |
| `itemHoverColor` | <code>string</code> | 选项悬浮态文本颜色 | — |
| `itemHoverBg` | <code>string</code> | 选项悬浮态背景颜色 | — |
| `itemActiveBg` | <code>string</code> | 选项激活态背景颜色 | — |
| `itemSelectedBg` | <code>string</code> | 选项选中时背景颜色 | — |
| `itemSelectedColor` | <code>string</code> | 选项选中时文字颜色 | — |
| `trackPadding` | <code>string &#124; number</code> | Segmented 控件容器的 padding | — |
| `trackBg` | <code>string</code> | Segmented 控件容器背景色 | — |

<a id="component-select"></a>

### Select

配置路径：`theme.components.Select`。

声明来源：`es/select/style/token.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `zIndexPopup` | <code>number</code> | 下拉菜单 z-index | — |
| `optionSelectedColor` | <code>string</code> | 选项选中时文本颜色 | — |
| `optionSelectedFontWeight` | <code>CSSProperties['fontWeight']</code> | 选项选中时文本字重 | — |
| `optionSelectedBg` | <code>string</code> | 选项选中时背景色 | — |
| `optionActiveBg` | <code>string</code> | 选项激活态时背景色 | — |
| `optionPadding` | <code>CSSProperties['padding']</code> | 选项内间距 | — |
| `optionFontSize` | <code>number</code> | 选项字体大小 | — |
| `optionLineHeight` | <code>CSSProperties['lineHeight']</code> | 选项行高 | — |
| `optionHeight` | <code>number</code> | 选项高度 | — |
| `selectorBg` | <code>string</code> | 选框背景色 | — |
| `clearBg` | <code>string</code> | 清空按钮背景色 | — |
| `singleItemHeightLG` | <code>number</code> | 单选大号回填项高度 | — |
| `showArrowPaddingInlineEnd` | <code>number</code> | 箭头的行末内边距 | — |
| `hoverBorderColor` | <code>string</code> | 悬浮态边框色 | — |
| `activeBorderColor` | <code>string</code> | 激活态边框色 | — |
| `activeOutlineColor` | <code>string</code> | 激活态 outline 颜色 | — |
| `multipleItemBg` | <code>string</code> | 多选标签背景色 | — |
| `multipleItemBorderColor` | <code>string</code> | 多选标签边框色 | — |
| `multipleItemHeight` | <code>number</code> | 多选标签高度 | — |
| `multipleItemHeightSM` | <code>number</code> | 小号多选标签高度 | — |
| `multipleItemHeightLG` | <code>number</code> | 大号多选标签高度 | — |
| `multipleSelectorBgDisabled` | <code>string</code> | 多选框禁用背景 | — |
| `multipleItemColorDisabled` | <code>string</code> | 多选标签禁用文本颜色 | — |
| `multipleItemBorderColorDisabled` | <code>string</code> | 多选标签禁用边框色 | — |

<a id="component-skeleton"></a>

### Skeleton

配置路径：`theme.components.Skeleton`。

声明来源：`es/skeleton/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `color` | <code>string</code> | 旧名称；渐变色起点颜色。请改用 gradientFromColor。 | 已弃用：use gradientFromColor instead. |
| `colorGradientEnd` | <code>string</code> | 旧名称；渐变色终点颜色。请改用 gradientToColor。 | 已弃用：use gradientToColor instead. |
| `gradientFromColor` | <code>string</code> | 渐变色起点颜色 | — |
| `gradientToColor` | <code>string</code> | 渐变色终点颜色 | — |
| `titleHeight` | <code>number &#124; string</code> | 标题骨架屏高度 | — |
| `blockRadius` | <code>number</code> | 骨架屏圆角 | — |
| `paragraphMarginTop` | <code>number</code> | 段落骨架屏上间距 | — |
| `paragraphLiHeight` | <code>number</code> | 段落骨架屏单行高度 | — |

<a id="component-slider"></a>

### Slider

配置路径：`theme.components.Slider`。

声明来源：`es/slider/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `controlSize` | <code>number</code> | 滑动输入高度 | — |
| `railSize` | <code>number</code> | 轨道高度 | — |
| `handleSize` | <code>number</code> | 滑块尺寸 | — |
| `handleSizeHover` | <code>number</code> | 滑块尺寸（悬浮态） | — |
| `handleLineWidth` | <code>number &#124; string</code> | 滑块边框宽度 | — |
| `handleLineWidthHover` | <code>number &#124; string</code> | 滑块边框宽度（悬浮态） | — |
| `dotSize` | <code>number</code> | 滑块圆点尺寸 | — |
| `railBg` | <code>string</code> | 轨道背景色 | — |
| `railHoverBg` | <code>string</code> | 轨道背景色（悬浮态） | — |
| `trackBg` | <code>string</code> | 轨道已覆盖部分背景色 | — |
| `trackHoverBg` | <code>string</code> | 轨道已覆盖部分背景色（悬浮态） | — |
| `handleColor` | <code>string</code> | 滑块颜色 | — |
| `handleActiveColor` | <code>string</code> | 滑块激活态边框色 | — |
| `handleActiveOutlineColor` | <code>string</code> | 滑块激活态外框色 | — |
| `handleColorDisabled` | <code>string</code> | 滑块禁用颜色 | — |
| `dotBorderColor` | <code>string</code> | 圆点边框颜色 | — |
| `dotActiveBorderColor` | <code>string</code> | 圆点激活态边框颜色 | — |
| `trackBgDisabled` | <code>string</code> | 轨道禁用态背景色 | — |

<a id="component-space"></a>

### Space

配置路径：`theme.components.Space`。

本版本没有组件专属 token。可覆盖它实际消费的全局 token；不要将内部样式计算字段当作公开配置项。

<a id="component-spin"></a>

### Spin

配置路径：`theme.components.Spin`。

声明来源：`es/spin/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `contentHeight` | <code>number &#124; string</code> | 内容区域高度 | — |
| `dotSize` | <code>number</code> | 加载图标尺寸 | — |
| `dotSizeSM` | <code>number</code> | 小号加载图标尺寸 | — |
| `dotSizeLG` | <code>number</code> | 大号加载图标尺寸 | — |

<a id="component-splitter"></a>

### Splitter

配置路径：`theme.components.Splitter`。

声明来源：`es/splitter/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `resizeSpinnerSize` | <code>number</code> | 拖拽标识元素大小 | 已弃用：Please use `splitBarDraggableSize` instead. |
| `splitBarDraggableSize` | <code>number</code> | 拖拽标识元素大小 | — |
| `splitBarSize` | <code>number</code> | 拖拽元素显示大小 | — |
| `splitTriggerSize` | <code>number</code> | 拖拽触发区域大小 | — |

<a id="component-statistic"></a>

### Statistic

配置路径：`theme.components.Statistic`。

声明来源：`es/statistic/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `titleFontSize` | <code>number</code> | 标题字体大小 | — |
| `contentFontSize` | <code>number &#124; string</code> | 内容字体大小 | — |

<a id="component-steps"></a>

### Steps

配置路径：`theme.components.Steps`。

声明来源：`es/steps/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `descriptionMaxWidth` | <code>number</code> | 描述区域最大宽度 | 已弃用：This value has been removed by default since v6 |
| `customIconSize` | <code>number</code> | 自定义图标容器尺寸 | — |
| `customIconTop` | <code>number</code> | 自定义图标 top | — |
| `customIconFontSize` | <code>number</code> | 自定义图标大小 | — |
| `iconSize` | <code>number</code> | 图标容器尺寸 | — |
| `iconTop` | <code>number</code> | 图标 top | — |
| `iconFontSize` | <code>number</code> | 图标大小 | — |
| `dotSize` | <code>number</code> | 点状步骤点大小 | — |
| `dotCurrentSize` | <code>number</code> | 点状步骤点当前大小 | — |
| `navArrowColor` | <code>string</code> | 可跳转步骤条箭头颜色 | — |
| `navContentMaxWidth` | <code>CSSProperties['maxWidth']</code> | 可跳转步骤条内容最大宽度 | — |
| `iconSizeSM` | <code>number &#124; string</code> | 小号步骤条图标大小 | — |
| `titleLineHeight` | <code>number &#124; string</code> | 标题行高 | 已弃用：Not used anymore |

<a id="component-switch"></a>

### Switch

配置路径：`theme.components.Switch`。

声明来源：`es/switch/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `trackHeight` | <code>number &#124; string</code> | 开关高度 | — |
| `trackHeightSM` | <code>number &#124; string</code> | 小号开关高度 | — |
| `trackMinWidth` | <code>number &#124; string</code> | 开关最小宽度 | — |
| `trackMinWidthSM` | <code>number &#124; string</code> | 小号开关最小宽度 | — |
| `trackPadding` | <code>number</code> | 开关内边距 | — |
| `handleBg` | <code>string</code> | 开关把手背景色 | — |
| `handleShadow` | <code>string</code> | 开关把手阴影 | — |
| `handleSize` | <code>number</code> | 开关把手大小 | — |
| `handleSizeSM` | <code>number</code> | 小号开关把手大小 | — |
| `innerMinMargin` | <code>number</code> | 内容区域最小边距 | — |
| `innerMaxMargin` | <code>number</code> | 内容区域最大边距 | — |
| `innerMinMarginSM` | <code>number</code> | 小号开关内容区域最小边距 | — |
| `innerMaxMarginSM` | <code>number</code> | 小号开关内容区域最大边距 | — |

<a id="component-table"></a>

### Table

配置路径：`theme.components.Table`。

声明来源：`es/table/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `headerBg` | <code>string</code> | 表头背景 | — |
| `headerColor` | <code>string</code> | 表头文字颜色 | — |
| `headerSortActiveBg` | <code>string</code> | 表头排序激活态背景色 | — |
| `headerSortHoverBg` | <code>string</code> | 表头排序激活态悬浮背景色 | — |
| `bodySortBg` | <code>string</code> | 表格排序列背景色 | — |
| `rowHoverBg` | <code>string</code> | 表格行悬浮背景色 | — |
| `rowSelectedBg` | <code>string</code> | 表格行选中背景色 | — |
| `rowSelectedHoverBg` | <code>string</code> | 表格行选中悬浮背景色 | — |
| `rowExpandedBg` | <code>string</code> | 表格行展开背景色 | — |
| `cellPaddingBlock` | <code>number</code> | 单元格纵向内间距 | — |
| `cellPaddingInline` | <code>number</code> | 单元格横向内间距（默认大尺寸） | — |
| `cellPaddingBlockMD` | <code>number</code> | 单元格纵向内间距（中等尺寸） | — |
| `cellPaddingInlineMD` | <code>number</code> | 单元格横向内间距（中等尺寸） | — |
| `cellPaddingBlockSM` | <code>number</code> | 单元格纵向内间距（小尺寸） | — |
| `cellPaddingInlineSM` | <code>number</code> | 单元格横向内间距（小尺寸） | — |
| `borderColor` | <code>string</code> | 表格边框/分割线颜色 | — |
| `headerBorderRadius` | <code>number</code> | 表头圆角 | — |
| `footerBg` | <code>string</code> | 表格底部背景色 | — |
| `footerColor` | <code>string</code> | 表格底部文字颜色 | — |
| `cellFontSize` | <code>number</code> | 单元格文字大小（默认大尺寸） | — |
| `cellFontSizeMD` | <code>number</code> | 单元格文字大小（中等尺寸） | — |
| `cellFontSizeSM` | <code>number</code> | 单元格文字大小（小尺寸） | — |
| `headerSplitColor` | <code>string</code> | 表头分割线颜色 | — |
| `fixedHeaderSortActiveBg` | <code>string</code> | 固定表头排序激活态背景色 | — |
| `headerFilterHoverBg` | <code>string</code> | 表头过滤按钮悬浮背景色 | — |
| `filterDropdownMenuBg` | <code>string</code> | 过滤下拉菜单选项背景 | — |
| `filterDropdownBg` | <code>string</code> | 过滤下拉菜单颜色 | — |
| `expandIconBg` | <code>string</code> | 展开按钮背景色 | — |
| `selectionColumnWidth` | <code>number &#124; string</code> | 选择列宽度 | — |
| `stickyScrollBarBg` | <code>string</code> | Sticky 模式下滚动条背景色 | — |
| `stickyScrollBarBorderRadius` | <code>number</code> | Sticky 模式下滚动条圆角 | — |

<a id="component-tabs"></a>

### Tabs

配置路径：`theme.components.Tabs`。

声明来源：`es/tabs/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `zIndexPopup` | <code>number</code> | 下拉菜单 z-index | — |
| `cardBg` | <code>string</code> | 卡片标签页背景色 | — |
| `cardHeight` | <code>number</code> | 卡片标签页高度 | — |
| `cardHeightSM` | <code>number</code> | 小尺寸卡片标签页高度 | — |
| `cardHeightLG` | <code>number</code> | 大尺寸卡片标签页高度 | — |
| `cardPadding` | <code>string</code> | 卡片标签页内间距 | — |
| `cardPaddingSM` | <code>string</code> | 小号卡片标签页内间距 | — |
| `cardPaddingLG` | <code>string</code> | 大号卡片标签页内间距 | — |
| `titleFontSize` | <code>number</code> | 标签页标题文本大小 | — |
| `titleFontSizeLG` | <code>number</code> | 大号标签页标题文本大小 | — |
| `titleFontSizeSM` | <code>number</code> | 小号标签页标题文本大小 | — |
| `inkBarColor` | <code>string</code> | 指示条颜色 | — |
| `horizontalMargin` | <code>string</code> | 横向标签页外间距 | — |
| `horizontalItemGutter` | <code>number</code> | 横向标签页标签间距 | — |
| `horizontalItemMargin` | <code>string</code> | 横向标签页标签外间距 | — |
| `horizontalItemMarginRTL` | <code>string</code> | 横向标签页标签外间距（RTL） | — |
| `horizontalItemPadding` | <code>string</code> | 横向标签页标签内间距 | — |
| `horizontalItemPaddingLG` | <code>string</code> | 大号横向标签页标签内间距 | — |
| `horizontalItemPaddingSM` | <code>string</code> | 小号横向标签页标签内间距 | — |
| `verticalItemPadding` | <code>string</code> | 纵向标签页标签内间距 | — |
| `verticalItemMargin` | <code>string</code> | 纵向标签页标签外间距 | — |
| `itemColor` | <code>string</code> | 标签文本颜色 | — |
| `itemActiveColor` | <code>string</code> | 标签激活态文本颜色 | — |
| `itemHoverColor` | <code>string</code> | 标签悬浮态文本颜色 | — |
| `itemSelectedColor` | <code>string</code> | 标签选中态文本颜色 | — |
| `cardGutter` | <code>number</code> | 卡片标签间距 | — |

<a id="component-tag"></a>

### Tag

配置路径：`theme.components.Tag`。

声明来源：`es/tag/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `defaultBg` | <code>string</code> | 默认背景色 | — |
| `defaultColor` | <code>string</code> | 默认文字颜色 | — |
| `solidTextColor` | <code>string</code> | 默认实心标签的文本色 | — |

<a id="component-timeline"></a>

### Timeline

配置路径：`theme.components.Timeline`。

声明来源：`es/timeline/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `tailColor` | <code>string</code> | 轨迹颜色 | — |
| `tailWidth` | <code>number &#124; string</code> | 轨迹宽度 | — |
| `dotBorderWidth` | <code>number &#124; string</code> | 节点边框宽度 | — |
| `dotSize` | <code>number &#124; string</code> | 节点大小 | — |
| `dotBg` | <code>string</code> | 节点背景色 | — |
| `itemPaddingBottom` | <code>number</code> | 时间项下间距 | — |

<a id="component-tooltip"></a>

### Tooltip

配置路径：`theme.components.Tooltip`。

声明来源：`es/tooltip/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `maxWidth` | <code>number</code> | 文字提示最大宽度 | 起始版本 6.2.0 |
| `zIndexPopup` | <code>number</code> | 文字提示 z-index | — |

<a id="component-tour"></a>

### Tour

配置路径：`theme.components.Tour`。

声明来源：`es/tour/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `zIndexPopup` | <code>number</code> | 弹层 z-index | — |
| `closeBtnSize` | <code>number</code> | 关闭按钮尺寸 | — |
| `primaryPrevBtnBg` | <code>string</code> | Primary 模式上一步按钮背景色 | — |
| `primaryNextBtnHoverBg` | <code>string</code> | Primary 模式下一步按钮悬浮背景色 | — |

<a id="component-transfer"></a>

### Transfer

配置路径：`theme.components.Transfer`。

声明来源：`es/transfer/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `listWidth` | <code>number &#124; string</code> | 列表宽度 | — |
| `listWidthLG` | <code>number &#124; string</code> | 大号列表宽度 | — |
| `listHeight` | <code>number &#124; string</code> | 列表高度 | — |
| `itemHeight` | <code>number &#124; string</code> | 列表项高度 | — |
| `itemPaddingBlock` | <code>number &#124; string</code> | 列表项纵向内边距 | — |
| `headerHeight` | <code>number &#124; string</code> | 顶部高度 | — |

<a id="component-tree"></a>

### Tree

配置路径：`theme.components.Tree`。

声明来源：`es/tree/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `directoryNodeSelectedColor` | <code>string</code> | 目录树节点选中文字颜色 | — |
| `directoryNodeSelectedBg` | <code>string</code> | 目录树节点选中背景色 | — |
| `titleHeight` | <code>number</code> | 节点标题高度 | — |
| `switcherSize` | <code>number</code> | 展开按钮宽度 | — |
| `indentSize` | <code>number</code> | 缩进宽度 | — |
| `nodeHoverBg` | <code>string</code> | 节点悬浮态背景色 | — |
| `nodeHoverColor` | <code>string</code> | 节点悬浮态态文字颜色 | — |
| `nodeSelectedBg` | <code>string</code> | 节点选中态背景色 | — |
| `nodeSelectedColor` | <code>string</code> | 节点选中态文字颜色 | — |

<a id="component-treeselect"></a>

### TreeSelect

配置路径：`theme.components.TreeSelect`。

声明来源：`es/tree/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `titleHeight` | <code>number</code> | 节点标题高度 | — |
| `switcherSize` | <code>number</code> | 展开按钮宽度 | — |
| `indentSize` | <code>number</code> | 缩进宽度 | — |
| `nodeHoverBg` | <code>string</code> | 节点悬浮态背景色 | — |
| `nodeHoverColor` | <code>string</code> | 节点悬浮态态文字颜色 | — |
| `nodeSelectedBg` | <code>string</code> | 节点选中态背景色 | — |
| `nodeSelectedColor` | <code>string</code> | 节点选中态文字颜色 | — |

<a id="component-typography"></a>

### Typography

配置路径：`theme.components.Typography`。

声明来源：`es/typography/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `titleMarginTop` | <code>number &#124; string</code> | 标题上间距 | — |
| `titleMarginBottom` | <code>number &#124; string</code> | 标题下间距 | — |

<a id="component-upload"></a>

### Upload

配置路径：`theme.components.Upload`。

声明来源：`es/upload/style/index.d.ts`。

| 变量 | 类型 | 中文说明 / 用途 | 状态 / 备注 |
| --- | --- | --- | --- |
| `actionsColor` | <code>string</code> | 操作按扭颜色 | — |
| `pictureCardSize` | <code>number</code> | 卡片类型文件列表项的尺寸（对 picture-card 和 picture-circle 生效） | — |

<a id="component-wave"></a>

### Wave

配置路径：`theme.components.Wave`。 **内部定义，类型注释明确要求不要使用。**

本版本没有组件专属 token。可覆盖它实际消费的全局 token；不要将内部样式计算字段当作公开配置项。

## 共享配置的组件与子组件

以下名称没有独立的 ComponentTokenMap 配置键。不要写成 theme.components.TimePicker 或 theme.components.AutoComplete。它们通常通过底层组件或对应父组件配置主题；业务子组件 props 与 token 是两种配置入口。

| 界面组件 / 子组件 | 主题配置入口 | 说明 |
| --- | --- | --- |
| AutoComplete | `components.Select` | 基于 Select 实现，定制输入节点时还需考虑输入节点自身的样式。 |
| TimePicker / TimePicker.RangePicker | `components.DatePicker` | 由 DatePicker 的时间选择能力实现，时间面板变量见 DatePicker。 |
| DatePicker.RangePicker | `components.DatePicker` | 与日期选择器共用配置，包含范围高亮变量。 |
| Input.TextArea / Input.Password / Input.Search / Input.OTP | `components.Input` | 使用 Input 相关样式体系；不同子组件只消费其中部分变量。 |
| FloatButton.Group / FloatButton.BackTop | `components.FloatButton` | 浮动按钮体系；历史 BackTop 的配置键另见组件表。 |
| Row / Col | `components.Grid` 与全局断点 | 栅格体系；组件 props 中的 gutter、span 等不是 token。 |
| Form.Item / Form.List | `components.Form` | 表单配置；字段控件本身仍由 Input、Select 等各自主题控制。 |
| Typography.Title / Paragraph / Text / Link | `components.Typography` | 共用排印主题；没有独立的 Title token 配置键。 |
| Badge.Ribbon | `components.Badge` | 使用徽标体系，具体属性仍以组件实现为准。 |
| Avatar.Group | `components.Avatar` | 分组相关专属变量见 Avatar。 |
| Card.Meta / Card.Grid | `components.Card` | 卡片内部结构，非独立主题键。 |
| ConfigProvider | `theme` 根对象 | 提供主题上下文，没有 components.ConfigProvider 配置键。 |

## 仅修改配色的使用说明

本项目的 theme1.tsx、theme2.tsx、theme3.tsx 采用仅覆盖配色的方式。本参考文件列出其他变量只是用于查阅，不会更改这三个主题。

- 配色：以 color 开头的颜色 token，以及组件的 defaultBg、headerBg、itemColor、activeBorderColor 等颜色字段。
- `controlOutline` 是颜色；`controlOutlineWidth` 是宽度，后者不属于只改配色。
- 阴影字符串可能包含颜色，但 boxShadow、defaultShadow、handleShadow、activeShadow 同时控制阴影形态，不属于仅配色覆盖。
- font、lineHeight、padding、margin、borderRadius、lineWidth、controlHeight、motion 等涉及排印、布局或交互，保留原值即可。
- `inherit`、`algorithm` 等改变继承或推导行为，也不是颜色变量。省略它们即可沿用上下文默认行为。
- colorBgBase、colorTextBase 等基础色会参与算法推导；如需精确限定控件颜色，可使用对应的语义色或组件颜色 token。

## 来源与核对范围

1. 版本：本项目 node_modules/antd/package.json，6.6.6。
2. 全局类型：node_modules/antd/es/theme/interface/seeds.d.ts、maps/*.d.ts、alias.d.ts 和 presetColors.d.ts。
3. 组件全集：node_modules/antd/es/theme/interface/components.d.ts 的 ComponentTokenMap；专属 token 从该映射引用的 ComponentToken 类型解析，包含继承来的专属字段。
4. 根配置：node_modules/antd/es/config-provider/context.d.ts 的 ThemeConfig、ComponentsConfig。
5. 机制说明：[Ant Design 官方自定义主题文档](https://ant.design/docs/react/customize-theme/)。官网可能已更新到其他版本，具体变量以本项目已安装类型为准。

完整性核对：全局表 495 行，组件章节 70 个，组件专属变量表合计 627 行；映射色阶已逐项展开。组件表不包含内部 FullToken / 临时计算字段，也不把相同全局变量在每个组件中重复列出。
