package com.g00d.api.sysbase.modules.config.enums;

/**
 * 系统内置配置类别。每个类别对应一个配置键，类别内的字段由对应的业务对象定义。
 * 自定义配置键无需在此登记。
 */
public enum ConfigEnum {

    WEBSITE("website", "网站设置"),
    SECURITY("security", "安全设置"),
    LOGIN("login", "登录设置"),
    ACCOUNT("account", "账号设置"),
    APPEARANCE("appearance", "界面设置"),
    FILE("file", "文件设置"),
    EMAIL("email", "邮件设置"),
    SMS("sms", "短信设置"),
    NOTIFICATION("notification", "消息通知设置"),
    LOG("log", "日志设置"),
    TENANT("tenant", "租户设置"),
    SYSTEM("system", "系统运行设置"),
    THIRD_PARTY("thirdParty", "第三方服务设置"),
    BACKUP("backup", "备份与恢复设置");

    /** 对应 sysbase_config.config_key，修改展示名称时保持此键不变。 */
    private final String key;

    /** 配置类别的中文展示名称。 */
    private final String name;

    /** 初始化内置配置类别。 */
    ConfigEnum(String key, String name) {
        // 分别保存持久化使用的配置键和界面展示的中文名称。
        this.key = key;
        this.name = name;
    }

    /** 获取读写配置时使用的固定键。 */
    public String getKey() {
        // 返回配置键，避免枚举常量重命名影响已有数据。
        return key;
    }

    /** 获取配置类别的中文名称。 */
    public String getName() {
        // 返回当前类别的展示文字。
        return name;
    }
}
