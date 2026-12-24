每月 1 日由 GitHub Actions 自动创建。招聘平台有登录墙与反爬，招聘数据不自动抓取，按这张清单每月人工复核一次：

- [ ] 打开 `data/occupations/dtc-site-operator.js`，复核 `trend.signals`（数值、周期、来源链接），有新一期公开数据则更新
- [ ] 打开 `data/occupations/amazon-platform-operator.js`，同样复核 `trend.signals`
- [ ] 复核 `trend.jdChanges` 的「要求在升高 / 在弱化」是否有新证据
- [ ] 有新数据时更新对应文件的 `trend.summary`，并更新 `data/registry.js` 的 `updatedAt`
- [ ] 提交后确认 GitHub Pages 重建完成，站点顶部日期已更新

口径提醒：不同平台（职位量 vs 招聘占比）不可直接相加，只用于判断方向；优先职友集、前程无忧、猎聘、Boss 直聘公开发布的数据报道。

相关文件：`data/occupations/*.js`、`data/registry.js`、`scripts/sources.mjs`（采集关键词与公司名单）。
