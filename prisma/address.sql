-- -------------------------------------------------------------
-- Table structure for address (收货地址表)
-- -------------------------------------------------------------

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS `address`;
CREATE TABLE `address` (
  `id` int NOT NULL AUTO_INCREMENT COMMENT '地址ID',
  `tag` varchar(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '地址标签',
  `isDefault` tinyint(1) NOT NULL DEFAULT 0 COMMENT '是否默认地址（0否 1是）',
  `name` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '收件人姓名',
  `tel` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '联系电话',
  `address` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '详细地址',
  `userId` int NOT NULL COMMENT '所属用户ID',
  PRIMARY KEY (`id`),
  INDEX `idx_userId` (`userId`)
) ENGINE = InnoDB AUTO_INCREMENT = 4 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci COMMENT = '收货地址表' ROW_FORMAT = Dynamic;

-- -------------------------------------------------------------
-- Records of address
-- -------------------------------------------------------------
INSERT INTO `address` (`id`, `tag`, `isDefault`, `name`, `tel`, `address`, `userId`) VALUES
(1, '家', 0, '徐老师', '13854686280', '上海市浦东新区 · 世纪大道', 4),
(2, '公司', 0, '张小川', '13854686280', '上海市徐汇区 · 漕河泾开发区', 4),
(3, '单位', 1, '徐超', '13333333333', '山东省青岛市崂山区', 4);

SET FOREIGN_KEY_CHECKS = 1;
