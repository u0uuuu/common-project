package com.g00d.api.sysextend.fms.attendance.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.g00d.api.sysbase.common.model.vo.ApiResult;

import java.util.List;

/**
 * 考勤管理
 */
@Tag(name = "考勤管理")
@RestController
@RequiredArgsConstructor
@RequestMapping(value = "/attendance")
public class AttendanceController {

    /**
     * 获取考勤列表
     */
    @Operation(summary = "获取考勤列表")
    @PostMapping("/list")
    public ApiResult<String> list() {
        return ApiResult.success();
    }

    /**
     * 添加考勤
     */
    @Operation(summary = "添加考勤")
    @PostMapping("/add")
    public ApiResult<String> add() {
        return ApiResult.success();
    }

    /**
     * 删除考勤
     */
    @Operation(summary = "删除考勤")
    @PostMapping("/delete")
    public ApiResult<String> delete(@RequestBody List<Integer> ids) {
        return ApiResult.success();
    }

}
