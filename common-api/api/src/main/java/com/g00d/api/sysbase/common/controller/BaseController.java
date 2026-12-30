package com.g00d.api.sysbase.common.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.model.dto.UpdateStatusDTO;
import com.g00d.api.sysbase.common.model.vo.ApiResult;
import com.g00d.api.sysbase.common.model.vo.PageResult;
import com.g00d.api.sysbase.common.service.IBaseService;
import com.g00d.api.sysbase.common.utils.StringUtils;
import com.g00d.api.sysbase.modules.log.operate.annotation.OperationLog;
import com.g00d.api.sysbase.modules.permission.function.utils.PermissionUtils;

import lombok.Data;

/**
 * 基础Controller类,封装了基础的增删改查操作
 */

@Data
public class BaseController<C, U, V, Q, S extends IBaseService<C, U, V, Q>> {

  // ====================================================================================
  // 依赖注入
  protected S service;

  @Autowired
  public void setService(S service) {
    this.service = service;
  }
  // ====================================================================================

  // 模块名称
  protected String module = StringUtils.removeSuffix(this.getClass().getSimpleName(), "Controller");

  // 是否需要检查权限
  protected boolean needCheckPermission = this.getClass().getAnnotation(ApiController.class).permission();

  // ====================================================================================

  /**
   * 分页查询
   */
  @PostMapping("/query/page")
  public ApiResult<PageResult<V>> queryPage(@RequestBody(required = false) Q query) {
    // Tools.Delay(1000);
    PermissionUtils.checkPermission(needCheckPermission, module, "query");
    return ApiResult.success(service.queryPage(query));
  }

  /**
   * 查询列表
   */
  @PostMapping("/query/list")
  public ApiResult<List<V>> queryList(@RequestBody(required = false) Q query) {
    // Tools.Delay(1000);
    PermissionUtils.checkPermission(needCheckPermission, module, "query");
    return ApiResult.success(service.queryList(query));
  }

  /**
   * 查询树
   */
  @PostMapping("/query/tree")
  public ApiResult<List<V>> queryTree(@RequestBody(required = false) Q query) {
    // Tools.Delay(1000);
    PermissionUtils.checkPermission(needCheckPermission, module, "query");
    return ApiResult.success(service.queryTree(query));
  }

  /**
   * 获取指定id的VO对象
   */
  @PostMapping("/get")
  public ApiResult<V> get(Long id) {
    PermissionUtils.checkPermission(needCheckPermission, module, "query");
    return ApiResult.success(service.get(id));
  }

  /**
   * 新增
   */
  @OperationLog("新增")
  @PostMapping("/create")
  public ApiResult<Void> create(@RequestBody C createBO) {
    // Tools.Delay(1000);
    PermissionUtils.checkPermission(needCheckPermission, module, "create");
    service.create(createBO);
    return ApiResult.success();
  }

  /**
   * 删除
   */
  @OperationLog("删除")
  @PostMapping("/delete")
  public ApiResult<Void> delete(@RequestBody Long id) {
    PermissionUtils.checkPermission(needCheckPermission, module, "delete");
    service.delete(id);
    return ApiResult.success();
  }

  /**
   * 批量删除
   */
  @OperationLog("批量删除")
  @PostMapping("/delete/batch")
  public ApiResult<Void> deleteByIds(@RequestBody List<Long> ids) {
    // Tools.Delay(1000);
    PermissionUtils.checkPermission(needCheckPermission, module, "delete");
    service.deleteBatch(ids);
    return ApiResult.success();
  }

  /**
   * 更新
   */
  @OperationLog("更新")
  @PostMapping("/update")
  public ApiResult<Void> update(@RequestBody U updateBO) {
    // Tools.Delay(1000);
    PermissionUtils.checkPermission(needCheckPermission, module, "update");
    service.update(updateBO);
    return ApiResult.success();
  }

  /**
   * 更新状态
   */
  @OperationLog("更新状态")
  @PostMapping("/update/status")
  public ApiResult<Void> updateStatus(@RequestBody UpdateStatusDTO updateStatusBO) {
    // Tools.Delay(3000);
    PermissionUtils.checkPermission(needCheckPermission, module, "updateStatus");
    service.updateStatus(updateStatusBO);
    return ApiResult.success();
  }

}
