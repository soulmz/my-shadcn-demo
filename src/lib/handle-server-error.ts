import { AxiosError } from 'axios'
import type { Router } from '@tanstack/react-router'
import { toast } from 'sonner'

/**
 * 处理通用错误（显示错误提示）
 * @param error Axios错误对象或未知错误
 */
export function handleGenericError(error: unknown) {
  if (import.meta.env.DEV) {
    // eslint-disable-next-line no-console
    console.log(error)
  }

  let errMsg = 'Something went wrong!'

  if (error && typeof error === 'object' && 'status' in error && Number(error.status) === 204) {
    errMsg = 'Content not found.'
  }

  if (error instanceof AxiosError) {
    errMsg = error.response?.data.title
  }

  toast.error(errMsg)
}

// 路由实例的最小类型定义
type RouterInstance = Pick<Router<unknown, unknown, unknown, unknown, unknown>, 'navigate' | 'history'>

/**
 * 处理未认证错误
 * @param _error Axios错误对象（未使用，保留用于未来扩展）
 * @param router 路由对象
 */
export function handleUnauthenticatedError(_error: AxiosError, router: RouterInstance) {
  toast.error('Session expired!')
  // useAuthStore.getState().auth.reset()
  const redirect = `${router.history.location.href}`
  // 跳转到登录页面并携带重定向地址
  router.navigate({ to: '/sign-in', search: { redirect } })
}

/**
 * 处理禁止访问错误
 * @param _error Axios错误对象（未使用，保留用于未来扩展）
 * @param _router 路由对象（未使用，保留用于未来扩展）
 */
export function handleForbiddenError(_error: AxiosError, _router: RouterInstance) {
  // router.navigate("/forbidden", { replace: true });
}

/**
 * 处理服务器错误
 * @param error Axios错误对象或未知错误
 * @param router 路由对象
 */
export function handleServerError(error: unknown, router: RouterInstance) {
  if (!error || !router) return

  // 如果不是AxiosError，则直接返回
  if (!(error instanceof AxiosError)) {
    if (import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.log('Non-AxiosError:', error)
    }
    return
  }

  if (import.meta.env.DEV) {
    // eslint-disable-next-line no-console
    console.log('AxiosError:', error)
  }

  // 获取错误状态码
  const status = error.response?.status
  if (status === 403) {
    handleForbiddenError(error, router)
  }
  if (status === 401) {
    handleUnauthenticatedError(error, router)
  }
  if (status === 500) {
    toast.error('Internal Server Error!')
    // 500 错误通过全局错误组件处理，不需要导航
    // 如果需要显示错误页面，应该在 createRouter 中配置 defaultErrorComponent
  }
}
