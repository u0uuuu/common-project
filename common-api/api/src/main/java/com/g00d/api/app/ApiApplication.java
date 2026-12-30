package com.g00d.api.app;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.ComponentScan;
import com.alicp.jetcache.anno.config.EnableMethodCache;

@ComponentScan({ "com.g00d" })
@MapperScan("com.g00d.**.mapper")
@EnableMethodCache(basePackages = "com.g00d")
@SpringBootApplication(scanBasePackages = "com.g00d")
public class ApiApplication {

	public static void main(String[] args) {
		SpringApplication.run(ApiApplication.class, args);
	}

}
