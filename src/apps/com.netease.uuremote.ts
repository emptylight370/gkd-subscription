import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.netease.uuremote',
  name: 'UU远程',
  groups: [
    {
      key: 1,
      name: '评价提示',
      enable: false,
      rules: [
        {
          activityIds: 'com.remote.app.ui.activity.RemoteDeviceDetailActivity',
          matches: ['TextView[text*="好评"]', 'TextView[text="下次再说"]'],
        },
      ],
    },
    {
      key: 2,
      name: '功能弹窗-删除传输记录',
      enable: false,
      activityIds: 'com.remote.app.ui.activity.ComposeMainActivity',
      rules: [
        {
          matches: ['[text^="确定删除这条传输记录吗"]', '@View > [text="确定删除"]'],
        },
        {
          matches: ['[text^="确定清空记录吗"]', '@View > [text="确定清空"]'],
        },
      ],
    },
  ],
});
