package com.g00d.api.sysbase.modules.config.model.bo;

import java.time.LocalDateTime;
import java.util.Map;
import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.Data;

/**
 * 网站设置，按管理页面的七个分组组织字段。
 */
@Data
public class WebsiteSettingsBO {

    // ======================================================
    // 基本信息

    /** 网站对外展示的完整名称。 */
    private String websiteName;

    /** 网站简称，用于侧边栏、移动端等显示空间有限的位置。 */
    private String websiteShortName;

    /** 网站描述，简要介绍网站用途。 */
    private String websiteDescription;

    /** 浅色背景下使用的网站 Logo 地址。 */
    private String lightBackgroundLogoUrl;

    /** 深色背景下使用的网站 Logo 地址。 */
    private String darkBackgroundLogoUrl;

    /** 浏览器标签页图标地址。 */
    private String faviconUrl;

    /** 页面未指定标题时使用的浏览器默认标题。 */
    private String defaultPageTitle;

    /** 追加到页面标题后的统一后缀。 */
    private String pageTitleSuffix;

    /** 网站对外访问的完整地址，包含协议和域名。 */
    private String websiteUrl;

    // ======================================================
    // 主体信息

    /** 主办单位，可以是公司、组织或个人。 */
    private String organizer;

    /** 网站底部展示的版权信息。 */
    private String copyright;

    /** ICP 备案号显示文字。 */
    private String icpRecordNumber;

    /** ICP 备案查询链接。 */
    private String icpRecordUrl;

    /** 公安备案号显示文字。 */
    private String publicSecurityRecordNumber;

    /** 公安备案查询链接。 */
    private String publicSecurityRecordUrl;

    // ======================================================
    // 联系方式

    /** 对外联系人或联系部门。 */
    private String contactPerson;

    /** 客服或业务联系电话，保留区号、分机号等格式。 */
    private String contactPhone;

    /** 对外联系邮箱。 */
    private String contactEmail;

    /** 公司或办公地址。 */
    private String contactAddress;

    /** 客服微信、公众号等二维码图片地址。 */
    private String customerServiceQrCodeUrl;

    // ======================================================
    // 页面展示

    /** 登录页标题，用于展示欢迎语或系统名称。 */
    private String loginPageTitle;

    /** 登录页自定义背景图片地址。 */
    private String loginBackgroundImageUrl;

    /** 登录页预设背景的标识。 */
    private String loginBackgroundPreset;

    /** 是否显示页脚。 */
    private Boolean footerVisible;

    /** 页脚展示的文字内容。 */
    private String footerText;

    /** 页脚链接，键为显示文字，值为跳转地址。 */
    private Map<String, String> footerLinks;

    /** 登录后默认进入的首页路由。 */
    private String defaultHomePath;

    /** 网站初始显示语言，例如 zh-CN。 */
    private String defaultLanguage;

    // ======================================================
    // 搜索优化

    /** 搜索引擎使用的默认标题。 */
    private String seoTitle;

    /** 搜索结果中展示的网站简介。 */
    private String seoDescription;

    /** 分享链接时显示的卡片标题。 */
    private String shareTitle;

    /** 分享卡片的描述文字。 */
    private String shareDescription;

    /** 分享卡片的图片地址。 */
    private String shareImageUrl;

    // ======================================================
    // 协议声明

    /** 用户协议正文。 */
    private String userAgreementContent;

    /** 用户协议页面链接。 */
    private String userAgreementUrl;

    /** 隐私政策正文。 */
    private String privacyPolicyContent;

    /** 隐私政策页面链接。 */
    private String privacyPolicyUrl;

    /** 关于我们，介绍网站、公司或产品。 */
    private String aboutUsContent;

    // ======================================================
    // 运行维护

    /** 网站运行状态，true 表示维护中，false 表示正常运行。 */
    private Boolean maintenanceMode;

    /** 网站维护期间向访客展示的提示文字。 */
    private String maintenanceMessage;

    /** 预计恢复时间，尚未确定时可留空。 */
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime estimatedRecoveryTime;

    /** 全站公告内容。 */
    private String announcementContent;

    /** 全站公告展示方式，banner 表示顶部通知条，popup 表示弹窗。 */
    private String announcementDisplayMode;
}
