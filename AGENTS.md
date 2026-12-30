# 项目协作指南





## 后端



### 项目位置

当前目录下common-api文件夹



### 技术栈

请查看`api/pom.xml` 



### 运行配置

请查看`api/src/main/resources/application.yml`



### 模块命名规则

以岗位模块为例，模板中的占位符按下表替换，区分大小写。

| 占位符 | 含义与规则 | 岗位模块示例 |
| --- | --- | --- |
| `{ModuleName}` | 模块名，使用大驼峰命名 | `SysPost` |
| `{moduleName}` | 变量名，使用小驼峰命名 | `sysPost` |
| `{中文名}` | 模块的中文业务名称，用于注释和提示信息 | 岗位 |

以下为固定命名方式

```text
{ModuleName}Controller
I{ModuleName}Service
{ModuleName}ServiceImpl
{ModuleName}Manager
{ModuleName}Mapper
{ModuleName}CreateDTO
{ModuleName}UpdateDTO
{ModuleName}Query
{ModuleName}Entity
{ModuleName}VO
{ModuleName}ApiResultCode
```

注入变量使用小驼峰命名，例如 `{ModuleName}Manager` 对应 `sysPostManager`。



### 模块目录结构

以岗位模块`SysPost`为例，扩展类按需创建。

```text
模块根目录
├── controller/                     # 
│   └── SysPostController.java      # Controller层
├── model/                          # 各种数据对象类型
│   ├── dto/                        # 数据传输对象
│   │   ├── SysPostCreateDTO.java   # 新增DTO，由前端提交至后端
│   │   └── SysPostUpdateDTO.java   # 更新DTO，由前端提交至后端
│   ├── query/                      # 
│   │   └── SysPostQuery.java       # 查询对象类，表示筛选条件、分页和排序参数
│   ├── entity/                     # 定义数据库表与Java对象的映射，主表实体、关联实体
│   │   ├── SysPostEntity.java      # 主表实体
│   │   └── ……                      # 关联表实体
│   ├── vo/                         # 返回至前端的各种VO类
│   │   └── SysPostVO.java          # 
│   └── bo/                         # 其他对象类
│       └── ……                      # 
├── service/                        # 
│   ├── ISysPostService.java        # Service层接口
│   └── impl/                       # 
│       └── SysPostServiceImpl.java # Service层实现类
├── mapper/                         # Mapper层
│   ├── SysPostMapper.java          # 主表Mapper
│   └── ……                          # 关联表Mapper
├── manager/                        # 
│   └── SysPostManager.java         # Manager层
├── enums/                          # 模块相关枚举类型
│   ├── SysPostApiResultCode.java   # 业务结果码
│   └── ……                          # 其他枚举类型
├── config/                         # 配置模块组件和 Spring Bean
├── context/                        # 上下文信息
├── annotation/                     # 定义模块注解
├── aspect/                         # 通过切面处理操作日志等公共逻辑
├── exception/                      # 定义模块异常
│   └── handler/                    # 捕获模块异常并转换为接口响应
└── utils/                          # 提供模块内通用工具方法
```



### 分层与职责说明

#### Controller 层

负责接口处理，包括路由、权限检查、参数校验和响应封装。调用 Service 完成业务操作，不直接操作数据库。

#### Service 层

负责完整业务流程和事务边界。可以同时依赖 Manager 和 Mapper，禁止依赖其他 Service。涉及缓存失效时，在事务提交成功后调用 Manager 清除相关缓存，事务回滚时不执行清理。

#### Manager 层

负责可复用的业务能力和缓存数据操作，包括读取、写入、刷新和清除缓存。可以依赖 Mapper，Manager 之间可以单向依赖，禁止循环依赖，禁止反向依赖 Service。

#### Mapper 层

负责数据库操作，包括单表增删改查、批量操作和自定义 SQL 查询。业务流程和事务边界由 Service 管理。

#### Model 层

##### DTO

负责接收新增、修改及其他业务操作的请求参数。按操作限定可提交字段，声明参数校验规则。

##### Query

负责接收筛选条件、分页参数和排序参数，供 Service 构造查询条件。已有模块沿用原有查询类名。

##### Entity

负责映射数据库表、主键和字段。关联表单独定义实体，持久化对象不直接作为接口响应。

##### VO

负责定义接口返回的数据结构，包括业务字段、关联信息和展示字段。按字段权限控制返回内容。

##### BO

其他对象类存放

#### Enums 层

负责定义模块业务结果码、类型和状态等固定取值。业务结果码与中文提示信息一一对应。

#### Config 层

负责模块配置、组件初始化和 Spring Bean 注册。

#### Context 层

负责保存和传递当前请求或业务操作所需的用户、租户、角色等信息。使用线程本地变量时，在请求结束后清理。

#### Annotation 层

负责定义具有明确业务含义的注解，如 `OperationLog`。通过注解属性声明需要传递给切面或处理器的参数。

#### Aspect 层

负责在指定切入点执行操作日志等公共逻辑，如 `OperationLogAspect`。



### 异常处理

模块内的业务异常，统一抛出`BusinessException`异常，并携带模块对应的`{ModuleName}ApiResultCode`

全局异常处理类是`GlobalExceptionHandler`



### 统一返回包装

统一返回包装使用`ApiResult<T>`



### 缓存

缓存key使用CacheUtils.buildKey生成，内部自动合成了`租户id`字段



### 接口权限

在Controller中，使用PermissionUtils.checkPermission验证权限



### 数据权限

项目中使用Mybatis-Plus的数据权限插件完成数据权限处理



### 租户

涉及租户的数据操作统一交由 MyBatis-Plus 租户插件处理。生成或修改业务代码时，无需单独处理租户逻辑。新增、查询、更新、删除、唯一性校验及关联关系维护等操作中，不手动获取、设置或比较租户 ID，不额外添加租户过滤条件或租户隔离逻辑。



### 事务

事务提交、回滚后，使用TransactionUtils来操作缓存相应操作



### MyBatis-Plus 方法引用

- 使用 LambdaQueryWrapper、LambdaUpdateWrapper 等时，优先使用 `Entity::getXxx` 方法引用。
- 注意 `SFunction<T,R>` 与 `Function<T,R>` 的泛型空值约束。
- 主动检查方法引用是否产生以下静态分析警告：
  - Null type safety
  - Null pointer access
  - Potential null pointer access
  - Null type mismatch
  - Unchecked conversion to conform to @NonNull
  - Java(67109822)
- 不得为了消除空值警告，将 MyBatis-Plus 的字段方法引用替换为普通 Lambda 表达式。
- 确认属于框架空值注解缺失导致的静态分析误报时，允许在最小有效作用域使用 @SuppressWarnings("null")，并注明原因。



### 编码要求

`{ModuleName}Controller`继承`BaseController`

`I{ModuleName}Service`继承`IBaseService`

`{ModuleName}ServiceImpl`继承`BaseService`类，实现`I{ModuleName}Service`接口，数据校验在`before`钩子函数内完成

`{ModuleName}Manager`继承`BaseManager`

`{ModuleName}Mapper`继承`BaseMapper`

`{ModuleName}UpdateDTO`继承`{ModuleName}CreateDTO`，且只添加id字段

`{ModuleName}Query`继承`BaseQuery`

`{ModuleName}Entity`继承`BaseTenantEntity`，如果不需要租户字段也可以继承`BaseEntity`

`{ModuleName}ApiResultCode`实现`IApiResultCode`



**每个新增或修改的 Java 方法都写中文方法注释，包括私有辅助方法。方法内按处理步骤写中文注释。** 说明业务目的、关键条件、边界值和副作用，保持注释与实现一致。



关联表更新时，采用如下规则

| 参数        | 处理方式           |
| ----------- | ------------------ |
| `null`      | 不修改关联关系     |
| `[]`        | 清空关联关系       |
| `[1, 2, 3]` | 更新为指定关联关系 |



## 前端

### 项目位置

当前目录下common-web文件夹



### 技术栈

请查看`package.json` 



### 模块命名规则

以岗位模块为例，模板中的占位符按下表替换，区分大小写。

| 占位符         | 含义与规则                             | 岗位模块示例 |
| -------------- | -------------------------------------- | ------------ |
| `{ModuleName}` | 模块名，使用大驼峰命名                 | `SysPost`    |
| `{moduleName}` | 变量名，使用小驼峰命名                 | `sysPost`    |
| `{中文名}`     | 模块的中文业务名称，用于注释和提示信息 | 岗位         |

以下为固定命名方式

```text
{ModuleName}Api
{ModuleName}Card
{ModuleName}Form
{ModuleName}Option
{ModuleName}Page
{ModuleName}VO
{ModuleName}Store
{ModuleName}Select
{ModuleName}TreeSelect
{ModuleName}Tree
```



### 模块目录结构

以岗位模块`SysPost`为例，其他文件按需创建。

```text
模块根目录
├── api/                       # 
│   └── SysPostApi.tsx         # 必须生成
├── components/                # 模块组件
│   ├── SysPostCard.tsx        # 
│   ├── SysPostForm.tsx        # 必须生成
│   └── SysPostSelect.tsx      # 
├── options/                   # 模块配置
│   └── SysPostOption.tsx      # 必须生成
├── pages/                     # 
│   └── SysPostPage.tsx        # 必须生成
├── stores/                    # 
│   └── SysPostStore.tsx       # 
└── types/                     # 模块数据类型
    └── SysPostVO.tsx          # 
```

### 

### 职责功能

#### {ModuleName}Api

模块接口，与后端Controller对应，主要封装 CommonApi 未覆盖的接口

#### {ModuleName}Form

新增和编辑共用的表单，定义字段、校验规则及字段权限，表单项目与后端的`{ModuleName}CreateDTO`对应

#### {ModuleName}Page

模块管理页，组件中`filterFormItems`是筛选表单配置项，它与后端的`{ModuleName}Query`字段对应。`tableColumns`为表格列配置，表格列内容与`{ModuleName}VO`对应

#### {ModuleName}Option

模块配置

#### {ModuleName}VO

视图类，继承`BaseVO`，与后端的`{ModuleName}VO`对应



### 编码要求

必须生成的文件中，注释风格参考`SysPost`模块。其他按需生成的文件，写出详细注释，每一个处理步骤要有注释，说明业务目的、关键条件、边界值和副作用，保持注释与实现一致。
