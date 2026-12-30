package com.g00d.api.sysbase.modules.file.service.impl;

import com.g00d.api.sysbase.common.service.impl.BaseService;
import com.g00d.api.sysbase.modules.file.model.dto.FileCopyDTO;
import com.g00d.api.sysbase.modules.file.model.dto.FileCreateDTO;
import com.g00d.api.sysbase.modules.file.model.dto.FileMoveDTO;
import com.g00d.api.sysbase.modules.file.model.dto.FileRenameDTO;
import com.g00d.api.sysbase.modules.file.model.dto.FileUpdateDTO;
import com.g00d.api.sysbase.modules.file.model.entity.FileEntity;
import com.g00d.api.sysbase.modules.file.enums.FileUploadResult;
import com.g00d.api.sysbase.modules.file.model.vo.FileVO;
import com.g00d.api.sysbase.modules.file.model.query.FileQuery;
import com.g00d.api.sysbase.modules.file.mapper.FileMapper;
import com.g00d.api.sysbase.modules.file.service.IFileService;
import java.io.IOException;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

/**
 * 服务实现类-文件管理
 */

@Service
public class FileServiceImpl extends
                BaseService<FileCreateDTO, FileUpdateDTO, FileVO, FileQuery, FileEntity, FileMapper>
                implements IFileService {

        /**
         * 新建文件或文件夹，同时保留物理文件创建逻辑。
         */
        @Override
        public Long create(FileCreateDTO createDTO) {
                return 0L;
                // return manager.create(createDTO).getId();
        }

        /**
         * 复制
         */
        @Override
        public void copy(FileCopyDTO fileCopyDTO) {
                // manager.copy(fileCopyDTO);
        }

        /**
         * 重命名
         */
        @Override
        public void rename(FileRenameDTO fileRenameDTO) {
                // manager.rename(fileRenameDTO);
        }

        /**
         * 移动
         */
        @Override
        public void move(FileMoveDTO fileMoveDTO) {
                // manager.move(fileMoveDTO);
        }

        /**
         * 上传
         */
        @Override
        public FileUploadResult upload(String storageKey, MultipartFile file) {
                return null;
                // return manager.upload(storageKey, file);
        }

        /**
         * 下载
         */
        @Override
        public ResponseEntity<?> download(String storageKey, String objectKey) throws IOException {
                return null;
                // return manager.download(storageKey, objectKey);
        }

}
