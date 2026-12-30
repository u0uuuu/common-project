package com.g00d.api;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

import com.g00d.api.sysbase.modules.file.utils.FileUtils;

@SpringBootTest
class ApiApplicationTests {

	@Test
	void contextLoads() {
	}

	@Test
	void testFileCreate() {
		for (int i = 0; i < 10; i++) {
			String filePath = FileUtils.generateHashFilePath("json");
			System.out.println(filePath);
		}
	}

}
