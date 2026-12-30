package com.g00d.api.sysbase.common.config.sql.plugin.autofill;

import com.baomidou.mybatisplus.core.handlers.MetaObjectHandler;
import com.g00d.api.sysbase.modules.auth.context.RequestContext;
import org.apache.ibatis.reflection.MetaObject;
import org.springframework.context.annotation.Configuration;
import java.time.LocalDateTime;

/**
 * 自定义MybatisPlus元对象处理类
 */

@Configuration
public class AutoFillPlugin implements MetaObjectHandler {

    @Override
    public void insertFill(MetaObject metaObject) {

        // 插入时填充创建人id
        if (metaObject.hasSetter("createBy")) {
            this.setFieldValByName("createBy", RequestContext.get().getUserId(), metaObject);
        }

        // 插入时填充创建人用户名
        if (metaObject.hasSetter("createUsername")) {
            this.setFieldValByName("createUsername", RequestContext.get().getUsername(), metaObject);
        }

        // 插入时填充创建人昵称
        if (metaObject.hasSetter("createNickname")) {
            this.setFieldValByName("createNickname", RequestContext.get().getNickname(), metaObject);
        }

        // 插入时填充创建时间
        if (metaObject.hasSetter("createTime")) {
            this.setFieldValByName("createTime", LocalDateTime.now(), metaObject);
        }

        // 插入时填充更新人id
        if (metaObject.hasSetter("updateBy")) {
            this.setFieldValByName("updateBy", RequestContext.get().getUserId(), metaObject);
        }

        // 插入时填充更新人用户名
        if (metaObject.hasSetter("updateUsername")) {
            this.setFieldValByName("updateUsername", RequestContext.get().getUsername(), metaObject);
        }

        // 插入时填充更新人昵称
        if (metaObject.hasSetter("updateNickname")) {
            this.setFieldValByName("updateNickname", RequestContext.get().getNickname(), metaObject);
        }

        // 插入时填充更新时间
        if (metaObject.hasSetter("updateTime")) {
            this.setFieldValByName("updateTime", LocalDateTime.now(), metaObject);
        }

        // 插入时填充租户id
        if (metaObject.hasSetter("tenantId")) {
            this.setFieldValByName("tenantId", RequestContext.get().getTenantId(), metaObject);
        }

    }

    @Override
    public void updateFill(MetaObject metaObject) {
        // 更新时填充更新人id
        if (metaObject.hasSetter("updateBy")) {
            this.setFieldValByName("updateBy", RequestContext.get().getUserId(), metaObject);
        }

        // 更新时填充更新人用户名
        if (metaObject.hasSetter("updateUsername")) {
            this.setFieldValByName("updateUsername", RequestContext.get().getUsername(), metaObject);
        }

        // 更新时填充更新人昵称
        if (metaObject.hasSetter("updateNickname")) {
            this.setFieldValByName("updateNickname", RequestContext.get().getNickname(), metaObject);
        }

        // 更新时填充更新时间
        if (metaObject.hasSetter("updateTime")) {
            this.setFieldValByName("updateTime", LocalDateTime.now(), metaObject);
        }
    }
}
