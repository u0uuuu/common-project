package com.g00d.api.sysbase.common.utils;

public class Tools {

  public static void Delay(int ms) {
    try {
      Thread.sleep(ms);
    } catch (InterruptedException e) {
      e.printStackTrace();
    }
  }

}
