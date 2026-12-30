//import { RailElementType } from "../../../Railway/enum/RailElementType";

export class RailMapNameUtils {
  // 元素命名系统
  // 元素名称: 元素名称
  // 元素基础名称: 元素类型_元素名称
  // 元素全称: 元素类型_元素名称_元素编号
  // 命名分隔符: _

  // 元素类型在RailwayElementType枚举中定义

  // 命名分隔符
  static nameSplitString = "_";

  // // 获取元素类型
  // static getElementType(elementFullName: string): RailElementType {
  //   for (const key in RailElementType) {
  //     const value = RailElementType[key as keyof typeof RailElementType];
  //     if (
  //       elementFullName.startsWith(value + RailMapNameUtils.nameSplitString)
  //     ) {
  //       return value as RailElementType;
  //     }
  //   }
  //   return RailElementType.None;
  // }

  // 判断元素是否属于某种类型
  static isElementType(elementFullName: string, elementType: string) {
    return elementFullName.startsWith(
      elementType + RailMapNameUtils.nameSplitString
    );
  }

  // 获取元素全名
  static getFullName(
    elementType: string,
    elementName: string,
    elementNumber?: number
  ) {
    if (elementNumber) {
      return `${elementType}${RailMapNameUtils.nameSplitString}${elementName}${RailMapNameUtils.nameSplitString}${elementNumber}`;
    } else {
      return `${elementType}${RailMapNameUtils.nameSplitString}${elementName}`;
    }
  }

  // 获取元素基础名称
  static getBaseName(elementType: string, elementName: string) {
    return `${elementType}${RailMapNameUtils.nameSplitString}${elementName}`;
  }

  // 获取元素名称
  static getName(elementFullName: string) {
    return elementFullName.split("_")[1];
  }

  // 获取元素名称与编号
  static getNameWithNumber(name: string, number: string) {
    return `${name}${RailMapNameUtils.nameSplitString}${number}`;
  }
}
