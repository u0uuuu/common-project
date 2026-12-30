package com.g00d.api.sysbase.modules.file.enums;

public enum SysFileType {

  /*
   * 文件
   */
  FILE("FILE"),

  /**
   * 文件夹
   */
  FOLDER("FOLDER"),

  ;

  SysFileType(String type) {
    this.type = type;
  }

  private String type;

  public String getType() {
    return this.type;
  }

  public void setType(String type) {
    this.type = type;
  }

}
