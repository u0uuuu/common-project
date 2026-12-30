package com.g00d.api.sysbase.modules.permission.module.enums;

public enum SysPermissionTypeEnum {
    Dir("Dir"),
    Page("Page"),
    View("View"),
    Api("Api"),
    ViewAndApi("ViewAndApi"),
    InnerLink("InnerLink"),
    OuterLink("OuterLink"),
    ;

    private final String type;

    SysPermissionTypeEnum(String type) {
        this.type = type;
    }

    public String getType() {
        return type;
    }
}
