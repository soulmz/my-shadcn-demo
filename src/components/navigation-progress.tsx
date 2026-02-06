// 导航进度条组件
import LoadingBar, {type LoadingBarRef} from "react-top-loading-bar";
import {useEffect, useRef} from "react";
import {useRouterState} from "@tanstack/react-router";

export function NavigationProgress() {
  // 获取路由状态
  const state = useRouterState()
  // 创建进度条引用
  const ref = useRef<LoadingBarRef>(null)

  useEffect(() => {
    if(state.status === 'pending') {
      // 开始连续加载动画
      ref.current?.continuousStart()
    } else {
      // 完成加载动画
      ref.current?.complete()
    }
    // 监听路由状态变化
  }, [state.status]);

  return (
    <LoadingBar
        // 设置进度条颜色为 muted-foreground 变量值
        color='var(--muted-foreground)'
        ref={ref}
        shadow={true}
        height={2}
    />
  )
}