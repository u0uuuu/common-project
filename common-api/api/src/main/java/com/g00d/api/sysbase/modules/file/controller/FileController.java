package com.g00d.api.sysbase.modules.file.controller;

import java.io.IOException;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.multipart.MultipartFile;
import com.g00d.api.sysbase.common.annotation.ApiController;
import com.g00d.api.sysbase.common.controller.BaseController;
import com.g00d.api.sysbase.common.model.vo.ApiResult;
import com.g00d.api.sysbase.common.model.vo.PageResult;
import com.g00d.api.sysbase.modules.file.model.dto.FileCopyDTO;
import com.g00d.api.sysbase.modules.file.model.dto.FileCreateDTO;
import com.g00d.api.sysbase.modules.file.model.dto.FileMoveDTO;
import com.g00d.api.sysbase.modules.file.model.dto.FileRenameDTO;
import com.g00d.api.sysbase.modules.file.model.dto.FileUpdateDTO;
import com.g00d.api.sysbase.modules.file.enums.FileUploadResult;
import com.g00d.api.sysbase.modules.file.model.vo.FileVO;
import com.g00d.api.sysbase.modules.file.model.query.FileQuery;
import com.g00d.api.sysbase.modules.file.service.IFileService;

/**
 * 控制器类-文件管理
 */

@ApiController(value = "/file", permission = false)
public class FileController
                extends BaseController<FileCreateDTO, FileUpdateDTO, FileVO, FileQuery, IFileService> {

        // ==================================================================================================
        /**
         * 文件列表分页
         */
        @Override
        @PostMapping(value = "/query/page")
        public ApiResult<PageResult<FileVO>> queryPage(@RequestBody FileQuery params) {
                PageResult<FileVO> pageResult = new PageResult<>();
                pageResult.setPageNum(1);
                pageResult.setPageSize(100);
                pageResult.setTotal(1600);
                pageResult.setList(List.of(mockFiles()));
                return ApiResult.success(pageResult);
        }

        public static FileVO[] mockFiles() {
                String[] names = {
                                // 5个文件夹
                                "我的文档",
                                "图片素材",
                                "视频资料",
                                "工程图纸",
                                "软件安装包",

                                // 25种文件格式
                                "项目方案.docx",
                                "销售统计.xlsx",
                                "产品介绍.pptx",
                                "电子合同.pdf",
                                "使用说明.txt",
                                "项目介绍.md",
                                "风景照片.jpg",
                                "透明图片.png",
                                "动态表情.gif",
                                "矢量图标.svg",
                                "海报设计.psd",
                                "背景音乐.mp3",
                                "产品演示.mp4",
                                "项目资料.zip",
                                "历史备份.7z",
                                "建筑平面图.dwg",
                                "机械零件图.dxf",
                                "室内设计模型.max",
                                "打印模型.stl",
                                "产品展示模型.glb",
                                "桌面应用.exe",
                                "安卓应用.apk",
                                "应用配置.json",
                                "文件列表组件.tsx",
                                "界面字体.ttf"
                };

                FileVO[] files = new FileVO[names.length];

                for (int i = 0; i < names.length; i++) {
                        String name = names[i];
                        boolean isFolder = i < 5;

                        String extension = isFolder
                                        ? ""
                                        : name.substring(name.lastIndexOf('.') + 1);

                        files[i] = FileVO.builder()
                                        .id((long) i)
                                        .parentId(0L)
                                        .name(name)
                                        .extension(extension)
                                        .size(isFolder ? 0L : (i - 4L) * 128 * 1024)
                                        .type(isFolder ? "FOLDER" : "FILE")
                                        .storageType("LOCAL")
                                        .objectKey("/mock/" + name)
                                        .hash(null)
                                        .remark("模拟数据-" + (i + 1))
                                        .build();
                }

                return files;
        }

        // ==================================================================================================

        /**
         * 上传文件
         */
        @PostMapping("/upload/{storageKey}")
        public ApiResult<FileUploadResult> upload(
                        @PathVariable("storageKey") String storageKey,
                        @RequestParam("file") MultipartFile file) {
                FileUploadResult fileUploadResult = service.upload(storageKey, file);
                return ApiResult.success(fileUploadResult);
        }

        /**
         * 下载文件
         */
        @GetMapping("/download/{storageKey}/{*objectKey}")
        public ResponseEntity<?> download(@PathVariable("storageKey") String storageKey,
                        @PathVariable("objectKey") String objectKey) throws IOException {
                return service.download(storageKey, objectKey);
        }

        /**
         * 重命名
         */
        @PostMapping(value = "/rename")
        public ApiResult<String> rename(@RequestBody FileRenameDTO fileRenameDTO) {
                service.rename(fileRenameDTO);
                return ApiResult.success();
        }

        /**
         * 复制
         */
        @PostMapping(value = "/copy")
        public ApiResult<String> copy(@RequestBody FileCopyDTO fileCopyDTO) {
                service.copy(fileCopyDTO);
                return ApiResult.success();
        }

        /**
         * 移动
         */
        @PostMapping(value = "/move")
        public ApiResult<String> move(@RequestBody FileMoveDTO fileMoveDTO) {
                service.move(fileMoveDTO);
                return ApiResult.success();
        }
        // ==================================================================================================
}
