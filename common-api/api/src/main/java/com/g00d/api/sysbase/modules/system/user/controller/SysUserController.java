package com.g00d.api.sysbase.modules.system.user.controller;

import org.springframework.web.bind.annotation.PostMapping;

import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.common.model.vo.ApiResult;
import com.g00d.api.sysbase.modules.system.user.model.dto.SysUserCreateDTO;
import com.g00d.api.sysbase.modules.system.user.model.dto.SysUserUpdateDTO;
import com.g00d.api.sysbase.modules.system.user.model.vo.SysUserVO;
import com.g00d.api.sysbase.modules.system.user.model.query.SysUserQO;
import com.g00d.api.sysbase.modules.system.user.service.ISysUserService;

/**
 * 控制器类-用户
 */

@ApiController(value = "/system/user")
public class SysUserController
                extends BaseController<SysUserCreateDTO, SysUserUpdateDTO, SysUserVO, SysUserQO, ISysUserService> {

        /**
         * 修改用户密码
         */
        @PostMapping("/update-password")
        public ApiResult<String> updatePassword() {
                return ApiResult.success();
        }

        /**
         * 重置用户密码
         */
        @PostMapping("/reset-password")
        public ApiResult<String> resetPassword() {
                return ApiResult.success();
        }

        /**
         * 绑定邮箱
         */
        @PostMapping("/binding-mail")
        public ApiResult<String> bindingMail() {
                return ApiResult.success();
        }

        /**
         * 绑定手机
         */
        @PostMapping("/binding-mobile")
        public ApiResult<String> bindingMobile() {
                return ApiResult.success();
        }

}