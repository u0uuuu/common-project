package com.g00d.api.sysbase.modules.permission.field.config;

import java.io.IOException;
import java.nio.charset.StandardCharsets;

import org.springframework.util.DigestUtils;

import com.fasterxml.jackson.core.JsonGenerator;
import com.fasterxml.jackson.databind.JsonSerializer;
import com.fasterxml.jackson.databind.SerializerProvider;
import com.g00d.api.sysbase.modules.auth.context.SysFieldPermissionContext;
import com.g00d.api.sysbase.modules.permission.field.enums.SysFieldPermissionMaskStrategyType;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
public class SysFieldPermissionSerializer extends JsonSerializer<Object> {

  public static SysFieldPermissionSerializer of(SysFieldPermissionContext fieldContext) {
    return new SysFieldPermissionSerializer(fieldContext);
  }

  private SysFieldPermissionContext fieldContext;

  @Override
  public void serialize(Object value, JsonGenerator gen, SerializerProvider serializers) throws IOException {
    if (value == null) {
      gen.writeNull();
      return;
    }

    if (fieldContext == null) {
      serialize_SHOW(value, gen, serializers);
      return;
    }

    // 脱敏策略
    String maskStrategy = fieldContext.getMaskStrategy();

    // 根据脱敏策略进行相应处理
    if (SysFieldPermissionMaskStrategyType.SHOW.getType().equals(maskStrategy)) {
      serialize_SHOW(value, gen, serializers);
    } else if (SysFieldPermissionMaskStrategyType.HIDDEN.getType().equals(maskStrategy)) {
      serialize_HIDDEN(value, gen, serializers);
    } else if (SysFieldPermissionMaskStrategyType.FULL.getType().equals(maskStrategy)) {
      serialize_FULL(value, gen, serializers);
    } else if (SysFieldPermissionMaskStrategyType.KEEP_PREFIX.getType().equals(maskStrategy)) {
      serialize_KEEP_PREFIX(value, gen, serializers);
    } else if (SysFieldPermissionMaskStrategyType.KEEP_SUFFIX.getType().equals(maskStrategy)) {
      serialize_KEEP_SUFFIX(value, gen, serializers);
    } else if (SysFieldPermissionMaskStrategyType.KEEP_MIDDLE.getType().equals(maskStrategy)) {
      serialize_KEEP_MIDDLE(value, gen, serializers);
    } else if (SysFieldPermissionMaskStrategyType.KEEP_BOTH.getType().equals(maskStrategy)) {
      serialize_KEEP_BOTH(value, gen, serializers);
    } else if (SysFieldPermissionMaskStrategyType.CHINESE_IDCARD.getType().equals(maskStrategy)) {
      serialize_CHINESE_IDCARD(value, gen, serializers);
    } else if (SysFieldPermissionMaskStrategyType.EMAIL.getType().equals(maskStrategy)) {
      serialize_EMAIL(value, gen, serializers);
    } else if (SysFieldPermissionMaskStrategyType.PHONE.getType().equals(maskStrategy)) {
      serialize_PHONE(value, gen, serializers);
    } else if (SysFieldPermissionMaskStrategyType.PASSWORD.getType().equals(maskStrategy)) {
      serialize_PASSWORD(value, gen, serializers);
    } else if (SysFieldPermissionMaskStrategyType.BANK_CARD.getType().equals(maskStrategy)) {
      serialize_BANK_CARD(value, gen, serializers);
    } else if (SysFieldPermissionMaskStrategyType.ADDRESS.getType().equals(maskStrategy)) {
      serialize_ADDRESS(value, gen, serializers);
    } else if (SysFieldPermissionMaskStrategyType.NAME.getType().equals(maskStrategy)) {
      serialize_NAME(value, gen, serializers);
    } else if (SysFieldPermissionMaskStrategyType.MD5.getType().equals(maskStrategy)) {
      serialize_MD5(value, gen, serializers);
    } else {
      serialize_SHOW(value, gen, serializers);
    }
  }

  /**
   * 序列化处理——不脱敏
   */
  private void serialize_SHOW(Object value, JsonGenerator gen, SerializerProvider serializers) throws IOException {
    serializers.defaultSerializeValue(value, gen);
  }

  /**
   * 序列化处理——隐藏字段
   */
  private void serialize_HIDDEN(Object value, JsonGenerator gen, SerializerProvider serializers) throws IOException {
    gen.writeString("");
  }

  /**
   * 序列化处理——全部星号
   */
  private void serialize_FULL(Object value, JsonGenerator gen, SerializerProvider serializers) throws IOException {
    String text = String.valueOf(value);
    gen.writeString("*".repeat(characterCount(text)));
  }

  /**
   * 序列化处理——保留前缀
   * maskPattern 示例：3，默认保留前 3 位
   */
  private void serialize_KEEP_PREFIX(Object value, JsonGenerator gen, SerializerProvider serializers)
      throws IOException {
    int keepLength = readMaskNumbers(3)[0];
    gen.writeString(maskBoth(String.valueOf(value), keepLength, 0));
  }

  /**
   * 序列化处理——保留后缀
   * maskPattern 示例：4，默认保留后 4 位
   */
  private void serialize_KEEP_SUFFIX(Object value, JsonGenerator gen, SerializerProvider serializers)
      throws IOException {
    int keepLength = readMaskNumbers(4)[0];
    gen.writeString(maskBoth(String.valueOf(value), 0, keepLength));
  }

  /**
   * 序列化处理——保留中间部分
   * maskPattern 示例：2，默认保留居中的 2 位
   * 两侧遮盖数量不相同时，右侧多遮盖一位
   */
  private void serialize_KEEP_MIDDLE(Object value, JsonGenerator gen, SerializerProvider serializers)
      throws IOException {
    String text = String.valueOf(value);
    int length = characterCount(text);
    int keepLength = readMaskNumbers(2)[0];
    if (keepLength == 0 || keepLength >= length) {
      gen.writeString("*".repeat(length));
      return;
    }
    int leftLength = (length - keepLength) / 2;
    int rightLength = length - keepLength - leftLength;
    gen.writeString(
        "*".repeat(leftLength)
            + characterSubstring(text, leftLength, leftLength + keepLength)
            + "*".repeat(rightLength));
  }

  /**
   * 序列化处理——保留前缀和后缀
   * maskPattern 示例：3,4，默认保留前 3 位和后 4 位
   */
  private void serialize_KEEP_BOTH(Object value, JsonGenerator gen, SerializerProvider serializers) throws IOException {
    int[] keepLengths = readMaskNumbers(3, 4);
    gen.writeString(maskBoth(String.valueOf(value), keepLengths[0], keepLengths[1]));
  }

  /**
   * 序列化处理——中国身份证号
   * 18 位：保留前 6 位和后 4 位
   * 15 位：保留前 6 位和后 3 位
   * 其他格式：全部遮盖
   */
  private void serialize_CHINESE_IDCARD(Object value, JsonGenerator gen, SerializerProvider serializers)
      throws IOException {
    String text = String.valueOf(value);
    if (text.matches("[0-9]{17}[0-9Xx]")) {
      gen.writeString(maskBoth(text, 6, 4));
    } else if (text.matches("[0-9]{15}")) {
      gen.writeString(maskBoth(text, 6, 3));
    } else {
      gen.writeString("*".repeat(characterCount(text)));
    }
  }

  /**
   * 序列化处理——邮箱
   * 保留用户名首位及域名，其余用户名字符遮盖
   * 单字符用户名全部遮盖
   * 结构不符合要求时全部遮盖
   */
  private void serialize_EMAIL(Object value, JsonGenerator gen, SerializerProvider serializers) throws IOException {
    String text = String.valueOf(value);
    int atIndex = text.indexOf('@');
    if (atIndex <= 0 || atIndex != text.lastIndexOf('@') || atIndex == text.length() - 1) {
      gen.writeString("*".repeat(characterCount(text)));
      return;
    }
    String username = text.substring(0, atIndex);
    String domain = text.substring(atIndex);
    gen.writeString(maskBoth(username, 1, 0) + domain);
  }

  /**
   * 序列化处理——手机号
   * 11 位数字：保留前 3 位和后 4 位
   * 其他格式：全部遮盖
   */
  private void serialize_PHONE(Object value, JsonGenerator gen, SerializerProvider serializers) throws IOException {
    String text = String.valueOf(value);
    if (text.matches("[0-9]{11}")) {
      gen.writeString(maskBoth(text, 3, 4));
    } else {
      gen.writeString("*".repeat(characterCount(text)));
    }
  }

  /**
   * 序列化处理——密码
   * 固定输出 6 个星号，不暴露原密码长度
   */
  private void serialize_PASSWORD(Object value, JsonGenerator gen, SerializerProvider serializers) throws IOException {
    gen.writeString("******");
  }

  /**
   * 序列化处理——银行卡
   * 保留后 4 位，其余遮盖
   * 输入允许空格和短横线，处理前移除
   * 非数字内容全部遮盖
   */
  private void serialize_BANK_CARD(Object value, JsonGenerator gen, SerializerProvider serializers) throws IOException {
    String text = String.valueOf(value);
    String cardNumber = text.replaceAll("[\\s-]", "");
    if (!cardNumber.matches("[0-9]+")) {
      gen.writeString("*".repeat(characterCount(text)));
      return;
    }
    gen.writeString(maskBoth(cardNumber, 0, 4));
  }

  /**
   * 序列化处理——地址
   * maskPattern 示例：6，默认保留前 6 位
   * 按字符截取，不解析省市区
   */
  private void serialize_ADDRESS(Object value, JsonGenerator gen, SerializerProvider serializers) throws IOException {
    int keepLength = readMaskNumbers(6)[0];
    gen.writeString(maskBoth(String.valueOf(value), keepLength, 0));
  }

  /**
   * 序列化处理——姓名
   * maskPattern 指定保留前几位，默认保留 1 位
   * 参数格式错误时使用默认值
   */
  private void serialize_NAME(Object value, JsonGenerator gen, SerializerProvider serializers) throws IOException {
    if (value == null) {
      gen.writeNull();
      return;
    }
    int keepLength = readMaskNumbers(1)[0];
    gen.writeString(maskBoth(String.valueOf(value), keepLength, 0));
  }

  /**
   * 序列化处理——MD5摘要
   */
  @SuppressWarnings("null")
  private void serialize_MD5(Object value, JsonGenerator gen, SerializerProvider serializers) throws IOException {
    if (value == null) {
      gen.writeNull();
      return;
    }
    byte[] bytes = String.valueOf(value).getBytes(StandardCharsets.UTF_8);
    String md5 = DigestUtils.md5DigestAsHex(bytes);
    gen.writeString(md5.toUpperCase());
  }

  /**
   * 解析脱敏参数
   * 一个参数示例：3
   * 两个参数示例：3,4
   * 空值、格式错误、参数数量不符、负数、整数溢出时，使用整组默认值
   * 0 为合法参数，表示该部分不保留
   */
  private int[] readMaskNumbers(int... defaultValues) {
    String pattern = fieldContext == null ? null : fieldContext.getMaskPattern();
    if (pattern == null || pattern.isBlank()) {
      return defaultValues.clone();
    }
    String[] parts = pattern.strip().split(",", -1);
    if (parts.length != defaultValues.length) {
      return defaultValues.clone();
    }
    int[] numbers = new int[defaultValues.length];
    for (int i = 0; i < parts.length; i++) {
      String part = parts[i].strip();
      if (!part.matches("[0-9]+")) {
        return defaultValues.clone();
      }
      try {
        numbers[i] = Integer.parseInt(part);
      } catch (NumberFormatException e) {
        return defaultValues.clone();
      }
    }
    return numbers;
  }

  /**
   * 保留首尾，其余替换为星号
   * 保留总位数大于等于原文长度时全部遮盖，避免完整暴露原值
   */
  private String maskBoth(String text, int prefixLength, int suffixLength) {
    int length = characterCount(text);
    if ((long) prefixLength + suffixLength >= length) {
      return "*".repeat(length);
    }
    return characterSubstring(text, 0, prefixLength)
        + "*".repeat(length - prefixLength - suffixLength)
        + characterSubstring(text, length - suffixLength, length);
  }

  /**
   * 获取 Unicode 码点数量
   */
  private int characterCount(String text) {
    return text.codePointCount(0, text.length());
  }

  /**
   * 按 Unicode 码点位置截取，左闭右开
   */
  private String characterSubstring(String text, int start, int end) {
    int startOffset = text.offsetByCodePoints(0, start);
    int endOffset = text.offsetByCodePoints(startOffset, end - start);
    return text.substring(startOffset, endOffset);
  }
}