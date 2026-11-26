-- -------------------------------------------------------------
-- Table structure for order (订单表)
-- -------------------------------------------------------------

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS `order`;
CREATE TABLE `order` (
  `id` int NOT NULL AUTO_INCREMENT,
  `orderNo` varchar(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '订单号',
  `createdAt` datetime NOT NULL COMMENT '下单时间',
  `status` enum('pending','shipped','completed','cancelled') CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '订单状态',
  `statusLabel` varchar(32) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '状态文案',
  `total` float(10,2) NOT NULL COMMENT '实付金额',
  `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '商品名称',
  `spec` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '规格',
  `qty` int NOT NULL COMMENT '数量',
  `price` float(10,2) NOT NULL COMMENT '商品单价',
  `recipient` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '收件人',
  `address` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '收货地址',
  `payment` varchar(64) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '支付方式',
  `express` varchar(128) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '物流信息',
  PRIMARY KEY (`id`)
) ENGINE = InnoDB AUTO_INCREMENT = 6 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci COMMENT = '订单表' ROW_FORMAT = Dynamic;

-- -------------------------------------------------------------
-- Records of order (共5条完整记录)
-- -------------------------------------------------------------
INSERT INTO `order` (`id`, `orderNo`, `createdAt`, `status`, `statusLabel`, `total`, `name`, `spec`, `qty`, `price`, `recipient`, `address`, `payment`, `express`) VALUES
(1, 'MS202605090001', '2026-05-09 14:32:00', 'shipped', '运输中', 2999.00, '无线降噪耳机 Pro', '深空灰 · 标准版', 1, 2999.00, '张三', '上海市浦东新区 · 已脱敏展示', '微信支付', '顺丰速运 SF1324567890'),
(2, 'MS202605081126', '2026-05-08 10:05:00', 'completed', '已完成', 918.00, '便携咖啡杯套装', '350ml · 磨砂白', 2, 459.00, '张三', '上海市浦东新区 · 已脱敏展示', '支付宝', '中通 ZTO9988776655'),
(3, 'MS202605071903', '2026-05-07 19:03:00', 'pending', '待发货', 692.00, '键鼠套装', '无线 2.4G', 1, 692.00, '张三', '上海市浦东新区 · 已脱敏展示', '银行卡（尾号 6288）', '申通ST15824125462'),
(4, 'MS202604221045', '2026-04-22 09:18:00', 'cancelled', '已取消', 398.00, '运动水壶', '750ml · 薄荷绿', 2, 199.00, '张三', '上海市浦东新区 · 已脱敏展示', '未支付', '极兔JT85412364422'),
(5, 'MS202604150008', '2026-04-15 16:40:00', 'completed', '已完成', 2499.00, '智能手表 SE', '午夜黑 · 44mm', 1, 2499.00, '张三', '上海市浦东新区 · 已脱敏展示', '微信支付', '京东物流 JDVB000112233');

SET FOREIGN_KEY_CHECKS = 1;
