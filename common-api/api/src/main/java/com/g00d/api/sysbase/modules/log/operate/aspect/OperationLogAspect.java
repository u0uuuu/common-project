package com.g00d.api.sysbase.modules.log.operate.aspect;

import java.time.LocalDateTime;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.stereotype.Component;
import com.alibaba.fastjson2.JSON;
import com.g00d.api.sysbase.common.utils.RequestUtils;
import com.g00d.api.sysbase.modules.auth.context.RequestContext;
import com.g00d.api.sysbase.modules.log.operate.annotation.OperationLog;
import com.g00d.api.sysbase.modules.log.operate.model.dto.SysOperateLogCreateDTO;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

/**
 * 操作日志切面
 */

@Aspect
@Component
@Slf4j
@RequiredArgsConstructor
public class OperationLogAspect {

  // private final SysOperateLogManager sysOperateLogManager;

  /**
   * 环绕通知
   *
   * 环绕通知方法执行前后记录日志
   */
  @Around("@annotation(operationLog)")
  public Object around(ProceedingJoinPoint point, OperationLog operationLog) throws Throwable {

    // 初始化操作日志
    SysOperateLogCreateDTO sysOperateLogCreateDTO = new SysOperateLogCreateDTO();

    // 操作时间
    sysOperateLogCreateDTO.setTime(LocalDateTime.now());

    // 记录开始时间
    long startTimeMillis = System.currentTimeMillis();

    try {

      // 执行业务方法
      Object result = point.proceed();

      // 返回结果
      sysOperateLogCreateDTO.setRequestResult(JSON.toJSONString(result));

      // 操作成功
      sysOperateLogCreateDTO.setSuccess(1);

      return result;

    } catch (Exception e) {

      // 错误信息
      sysOperateLogCreateDTO.setErrorMsg(JSON.toJSONString(e));

      // 操作失败
      sysOperateLogCreateDTO.setSuccess(0);

      throw e;

    } finally {

      // 计算耗时
      sysOperateLogCreateDTO.setCostTime(System.currentTimeMillis() - startTimeMillis);

      // 请求参数
      sysOperateLogCreateDTO.setRequestParams(JSON.toJSONString(point.getArgs()));

      // 请求路径
      sysOperateLogCreateDTO.setRequestUrl(RequestUtils.getRequestURI());

      // 请求方法
      sysOperateLogCreateDTO.setRequestMethod(RequestUtils.getRequestMethod());

      // 请求UserAgent
      sysOperateLogCreateDTO.setUserAgent(RequestUtils.getUserAgent());

      // 请求操作系统
      sysOperateLogCreateDTO.setOs(RequestUtils.getOs());

      // 请求浏览器
      sysOperateLogCreateDTO.setBrower(RequestUtils.getBrowser());

      // 操作IP
      sysOperateLogCreateDTO.setIp(RequestUtils.getIp());

      // 操作地点
      sysOperateLogCreateDTO.setLocation(RequestUtils.getLocation());

      // 操作模块
      sysOperateLogCreateDTO.setModule(RequestContext.get().getModule());

      // 操作类型
      sysOperateLogCreateDTO.setType(operationLog.value());

      // 操作用户id
      sysOperateLogCreateDTO.setUserId(RequestContext.get().getUserId());

      // 操作用户名
      sysOperateLogCreateDTO.setUsername(RequestContext.get().getUsername());

      // 操作用户昵称
      sysOperateLogCreateDTO.setNickname(RequestContext.get().getNickname());

      // 插入操作日志
      // sysOperateLogManager.create(sysOperateLogCreateDTO);

    }

  }

}
