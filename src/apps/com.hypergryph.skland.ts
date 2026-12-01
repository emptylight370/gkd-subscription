import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.hypergryph.skland',
  name: '森空岛',
  groups: [
    {
      key: 5,
      name: '更新提示',
      enable: true,
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          fastQuery: true,
          activityIds: '.MainActivity',
          matches: ['[text="立即升级"]', '[text="下次再说"]'],
        },
      ],
    },
    {
      key: 1,
      name: '分段功能-每日签到',
      enable: false,
      activityIds: '.MainActivity',
      matchRoot: true,
      rules: [
        {
          name: '领取签到奖励V1',
          key: 1,
          fastQuery: true,
          matches: '@ViewGroup > TextView[text="领"]',
        },
        {
          name: '关闭签到窗口V1',
          key: 2,
          preKeys: [1],
          actionCd: 200,
          matches: '@ImageView < ViewGroup < ViewGroup + ViewGroup > TextView[text~=".+\\\\*\\\\d+"]',
        },
        {
          name: '领取签到奖励V2',
          key: 4,
          versionCode: { minimum: 105700008 },
          matches: 'TextView[text~="第\\\\d+天"] <2 View',
          snapshotUrls: ['https://i.gkd.li/i/28415151'],
        },
        {
          name: '关闭签到窗口V2',
          key: 5,
          preKeys: [4],
          actionCd: 200,
          versionCode: { minimum: 105700008 },
          matches: '[id="close-button"]',
          snapshotUrls: ['https://i.gkd.li/i/28415154'],
        },
        {
          name: '登录账号',
          key: 3,
          fastQuery: true,
          actionDelay: 1000,
          matches: 'TextView[text="网络开小差，请点击重试"]',
          excludeMatches: 'TextView[text="领"]',
        },
        {
          name: '开启签到提醒',
          key: 6,
          versionCode: { minimum: 105700008 },
          matches: ['[text="开启签到提醒"]', '[text="暂不开启"]'],
          snapshotUrls: ['https://i.gkd.li/i/28415158'],
        },
      ],
    },
    // {
    //   key: 2,
    //   name: '功能类-自动检票',
    //   desc: '因为没办法区分检票前后状态，会一直点击按钮，每次切换app刷新一次次数',
    //   enable: false,
    //   actionMaximum: 1,
    //   resetMatch: 'app',
    //   rules: [
    //     {
    //       fastQuery: true,
    //       activityIds: '.MainActivity',
    //       matches: 'ImageView[vid="check"]',
    //     },
    //   ],
    // },
    {
      key: 3,
      name: '青少年模式',
      enable: true,
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      matchRoot: true,
      forcedTime: 10000,
      rules: [
        {
          versionCode: { maximum: 200000199 },
          fastQuery: true,
          activityIds: '.MainActivity',
          matches: '[text*="未成年人模式"] +2 [text="我知道了"]',
        },
        {
          versionCode: { minimum: 200000200 },
          activityIds: '.MainActivity',
          matches: ['[text*="未成年人模式"]', '@View > [text="我知道了"]'],
        },
      ],
    },
    {
      key: 4,
      name: '分段功能-清理提示消息红点',
      enable: false,
      activityIds: '.MainActivity',
      fastQuery: true,
      rules: [
        {
          key: 1,
          name: '点击红点',
          versionCode: { maximum: 199999999 },
          matches: '@[vid="messageItemArea"] > [vid="messageReddot"]',
        },
        {
          key: 2,
          preKeys: [1],
          name: '返回消息列表',
          matches: '@ImageView < View < View < View < ComposeView < [vid="nav_host_fragment"]',
        },
        {
          key: 3,
          name: '点击红点V2',
          versionCode: { minimum: 200000000 },
          fastQuery: false,
          matches: [
            '[text="消息"][visibleToUser=true]', // 会匹配到首页，进行排除
            '@View[childCount=5] > TextView + View',
          ],
          snapshotUrls: ['https://i.gkd.li/i/35658133'],
          excludeSnapshotUrls: ['https://i.gkd.li/i/35658203'],
        },
        {
          key: 4,
          preKeys: [3],
          name: '返回消息列表V2',
          matches: '@View < View < View < ComposeView < [vid="nav_host_fragment"]',
          snapshotUrls: ['https://i.gkd.li/i/35658346'],
        },
      ],
    },
  ],
});
