package com.g00d.api.sysbase.modules.system.user;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;

import cn.hutool.crypto.digest.BCrypt;
import cn.hutool.crypto.digest.DigestUtil;

/** 用户写入与登录共用的密码处理。 */
public final class UserPassword {

    private static final String PREFIX = "{bcrypt-sha256}";

    /** 工具类无需实例化。 */
    private UserPassword() {
        // 禁止外部构造。
    }

    /** 用固定长度的输入避免 BCrypt 截断长密码。 */
    public static String encode(String password) {
        // 每次生成独立随机盐，摘要包含成本参数和盐。
        return PREFIX + BCrypt.hashpw(DigestUtil.sha256Hex(password), BCrypt.gensalt(12));
    }

    /** 判断数据库中保存的是否为历史明文格式。 */
    private static boolean legacy(String stored) {
        // 保留标准 BCrypt 格式，避免将摘要本身当作密码。
        return !stored.startsWith(PREFIX) && !stored.startsWith("$2");
    }

    /** 验证密码，损坏的摘要一律拒绝。 */
    public static boolean matches(String password, String stored) {
        // 空凭据不得参与历史兼容比较。
        if (stored == null || stored.isBlank() || password == null || password.isBlank()) {
            return false;
        }
        // 兼容旧版用户服务直接写入的密码。
        if (legacy(stored)) {
            return MessageDigest.isEqual(password.getBytes(StandardCharsets.UTF_8),
                    stored.getBytes(StandardCharsets.UTF_8));
        }
        // 根据存储格式选择预处理方式，不在摘要验证失败后回退。
        try {
            if (stored.startsWith(PREFIX)) {
                return BCrypt.checkpw(DigestUtil.sha256Hex(password), stored.substring(PREFIX.length()));
            }
            return BCrypt.checkpw(password, stored);
        } catch (IllegalArgumentException | IndexOutOfBoundsException ex) {
            return false;
        }
    }
}
