export class debug {
  static isDebugMode: boolean = true;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  public static log(...data: any[]) {
    if (debug.isDebugMode == true) {
      console.log(...data);
    }
  }
}
