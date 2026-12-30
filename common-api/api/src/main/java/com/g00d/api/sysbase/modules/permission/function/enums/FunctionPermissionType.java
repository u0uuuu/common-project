package com.g00d.api.sysbase.modules.permission.function.enums;

/**
 * 功能权限类型
 */

public enum FunctionPermissionType {
    Dir("DIR"),
    Page("PAGE"),
    View("VIEW"),
    Api("API"),
    ViewAndApi("VIEW_AND_API"),
    InnerLink("INNER_LINK"),
    OuterLink("OUTER_LINK"),
    ;

    private final String type;

    FunctionPermissionType(String type) {
        this.type = type;
    }

    public String getType() {
        return type;
    }
}
