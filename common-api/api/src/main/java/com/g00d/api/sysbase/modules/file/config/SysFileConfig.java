package com.g00d.api.sysbase.modules.file.config;

import java.net.URI;
import software.amazon.awssdk.auth.credentials.AwsBasicCredentials;
import software.amazon.awssdk.auth.credentials.StaticCredentialsProvider;
import software.amazon.awssdk.core.checksums.RequestChecksumCalculation;
import software.amazon.awssdk.core.checksums.ResponseChecksumValidation;
import software.amazon.awssdk.regions.Region;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.S3Configuration;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SysFileConfig {

  /** 根据本地配置创建 S3 客户端，缺少凭据时由 Spring 阻止初始化。 */
  @Bean
  public S3Client initS3Client(
      @Value("${storage-s3.access-key}") String accessKey,
      @Value("${storage-s3.secret-key}") String secretKey) {
    // 使用配置中的访问凭据连接兼容 S3 的对象存储。
    S3Client client = S3Client.builder()
        // 杭州地域的 S3 兼容端点，不需要包含 Bucket 名
        .endpointOverride(
            URI.create("https://s3.oss-cn-beijing.aliyuncs.com"))
        .region(Region.AWS_GLOBAL)
        .credentialsProvider(StaticCredentialsProvider.create(
            AwsBasicCredentials.create(accessKey, secretKey)))
        // 使用虚拟主机寻址并关闭分块编码，适配存储服务。
        .serviceConfiguration(S3Configuration.builder()
            .pathStyleAccessEnabled(false)
            .chunkedEncodingEnabled(false)
            .build())
        // 仅在 API 要求时计算或验证校验和
        .requestChecksumCalculation(
            RequestChecksumCalculation.WHEN_REQUIRED)
        .responseChecksumValidation(
            ResponseChecksumValidation.WHEN_REQUIRED)
        .build();
    // 将客户端交给 Spring 统一管理。
    return client;
  }

}
