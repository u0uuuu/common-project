package com.g00d.api.sysbase.modules.log.operate.model.entity;

import java.time.LocalDateTime;
import com.baomidou.mybatisplus.annotation.TableName;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.fasterxml.jackson.databind.ser.std.ToStringSerializer;
import com.g00d.api.sysbase.common.model.entity.BaseTenantEntity;
import com.g00d.api.sysbase.modules.log.operate.model.vo.SysOperateLogVO;
import io.github.linpeilie.annotations.AutoMapper;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

/**
 * 实体类-操作日志
 */

@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
@AutoMapper(target = SysOperateLogVO.class)
@TableName("sysbase_log_operate")
public class SysOperateLogEntity extends BaseTenantEntity {

    // ======================================================
    // 业务字段

    /**
     * 操作人id
     */
    @JsonSerialize(using = ToStringSerializer.class)
    private Long userId;

    /**
     * 操作人用户名
     */
    private String username;

    /**
     * 操作人昵称或姓名
     */
    private String nickname;

    /**
     * 模块
     */
    private String module;

    /**
     * 操作类型
     */
    private String type;

    /**
     * 操作名称
     */
    private String name;

    /**
     * 请求方法
     */
    private String requestMethod;

    /**
     * 请求地址
     */
    private String requestUrl;

    /**
     * 请求参数
     */
    private String requestParams;

    /**
     * 请求结果
     */
    private String requestResult;

    /**
     * 是否成功
     */
    private Integer success;

    /**
     * 错误信息
     */
    private String errorMsg;

    /**
     * 请求UserAgent
     */
    private String userAgent;

    /**
     * 浏览器
     */
    private String brower;

    /**
     * 操作系统
     */
    private String os;

    /**
     * 操作IP
     */
    private String ip;

    /**
     * 操作地点
     */
    private String location;

    /**
     * 消耗时间
     */
    private Long costTime;

    /**
     * 操作时间
     */
    private LocalDateTime time;
    // ======================================================
    // 关联字段

    // ======================================================
    // 附加字段

    // ======================================================

}
