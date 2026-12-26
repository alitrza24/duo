export class ApiError extends Error {
  constructor(message, status = null, code = null) {
    super(message)

    this.name = 'ApiError'
    this.status = status
    this.code = code
  }
}

export function getErrorMessage(error) {
  if (error instanceof ApiError) {
    switch (error.status) {
      case 400:
        return 'اطلاعات ارسال‌شده معتبر نیست.'
      case 401:
        return 'برای ادامه، لطفاً وضعیت ورود خود را بررسی کن.'
      case 403:
        return 'اجازه انجام این کار را نداری.'
      case 404:
        return 'مورد درخواستی پیدا نشد.'
      case 500:
      case 502:
      case 503:
        return 'مشکلی در سرور پیش آمده. دوباره تلاش کن.'
      default:
        return 'در انجام درخواست مشکلی پیش آمد.'
    }
  }

  if (error instanceof TypeError) {
    return 'ارتباط با سرور برقرار نشد. اتصال اینترنتت رو بررسی کن.'
  }

  return 'یک خطای غیرمنتظره رخ داد.'
}