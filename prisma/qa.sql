-- -------------------------------------------------------------
-- 商品问答模块：问题表 (question) 与 回答表 (answer)
-- -------------------------------------------------------------

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ----------------------------
-- 表结构: question
-- ----------------------------
DROP TABLE IF EXISTS `question`;
CREATE TABLE `question` (
  `q_id` int NOT NULL AUTO_INCREMENT COMMENT '问题ID',
  `productId` int NOT NULL COMMENT '商品ID',
  `question` varchar(255) NOT NULL COMMENT '问题内容',
  PRIMARY KEY (`q_id`),
  INDEX `idx_productId` (`productId`)
) ENGINE = InnoDB AUTO_INCREMENT = 17 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci COMMENT = '商品问答-问题表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- 数据记录: question
-- ----------------------------
INSERT INTO `question` (`q_id`, `productId`, `question`) VALUES
(1, 1, '包装里附赠充电器吗？支持多少瓦快充？'),
(2, 1, '是否是国行正品？能否开具发票？'),
(3, 1, '下单后多久发货？发什么快递？'),
(4, 1, '支持 7 天无理由退换吗？'),
(5, 2, '16 寸日常背着通勤会不会太重？续航实际能撑多久？'),
(6, 2, '外接两台 4K 显示器 + 本机屏幕同时用，会卡顿或发热很厉害吗？'),
(7, 2, '标配里带充电器吗？用第三方 100W PD 头可以吗？'),
(8, 2, '键盘手感、扬声器和外放相比上一代有感知吗？'),
(9, 2, '买 36G 还是 48G 统一内存？做视频调色和偶尔 3D 够用吗？'),
(16, 3, '穿着舒服吗');

-- ----------------------------
-- 表结构: answer
-- ----------------------------
DROP TABLE IF EXISTS `answer`;
CREATE TABLE `answer` (
  `a_id` int NOT NULL AUTO_INCREMENT COMMENT '回答ID',
  `q_id` int NOT NULL COMMENT '问题ID',
  `content` varchar(500) NOT NULL COMMENT '回答内容',
  `helpful` int DEFAULT NULL COMMENT '觉得有帮助数',
  PRIMARY KEY (`a_id`),
  INDEX `idx_q_id` (`q_id`),
  CONSTRAINT `fk_answer_question` FOREIGN KEY (`q_id`) REFERENCES `question` (`q_id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE = InnoDB AUTO_INCREMENT = 15 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci COMMENT = '商品问答-回答表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- 数据记录: answer
-- ----------------------------
INSERT INTO `answer` (`a_id`, `q_id`, `content`, `helpful`) VALUES
(1, 1, '新款标配数据线，充电器需另购；机身支持最高 27W PD 快充，建议使用官方或认证充电头以获得稳定体验', 1),
(2, 2, '店铺所售均为正规渠道货源，支持验真；订单完成后可在【我的订单】申请电子普通发票或增值税专用发票（以页面说明为准', NULL),
(3, 3, '现货订单一般 48 小时内发出，预售以商品页标注为准；默认合作顺丰 / 京东物流，偏远地区可能转邮政，可在物流详情中查', 2),
(4, 3, '发货挺快的，顺丰快递', NULL),
(5, 4, '商品未激活、包装附件齐全且不影响二次销售的前提下，支持 7 天无理由退货；已激活或人为损坏不适用，具体以售后政策为', NULL),
(6, 5, '重量看你怎么比：跟 Air 比肯定重，跟游戏本比算轻的。续航别信「实验室最长」，我中等亮度、不开独显满载，一天外出基', NULL),
(7, 5, '我每天背地铁 + 走路一共一个多小时，1.6kg 级确实比 14 寸沉一截，但背包里还能接受；续航我开 Chrome + VS Code +', NULL),
(8, 6, '我 M5Max + 48G，双 4K + 内屏开 Figma、Premiere 预览，风扇会转但都不算吵，没有明显卡顿。', NULL),
(9, 7, '包装里只有线（具体以你买的 SKU 为准），充电头要另买或沿用旧的。我用某牌 100W 氮化镓，能正常快充，尽量选带 PD', NULL),
(10, 8, '键盘还是剪刀脚，手感和上一台 16 寸差别不大，习惯就好。扬声器确实顶，视频会议不用外接音箱。', NULL),
(11, 8, '外放低音比想象中足，剪片粗剪时直接外放对白够用；键盘背光均匀，晚上关灯写文档很舒服', NULL),
(12, 8, '别指望「机械键盘手感」，这是笔记本键盘，胜在稳定安静', NULL),
(13, 9, '我 36G，4K 多轨 + 调色插件开一堆，偶尔会吃满，但没爆内存；预算够上 48G 更省心。', 1),
(14, 9, '统一内存不能自己加，建议按「未来三年最重负载」选一档，别卡着下限买', NULL);

SET FOREIGN_KEY_CHECKS = 1;

