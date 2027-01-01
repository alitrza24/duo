import { useEffect, useState } from 'react'
import { Navigate, useLocation, useNavigate, useParams } from 'react-router-dom'

import { useAuth } from '../../app/providers/AuthProvider.jsx'
import { useAccount } from '../../app/providers/AccountProvider.jsx'
import { ROUTES } from '../../app/routes/routePaths.js'

import {
    acceptInvitation,
    getInvitationPreview,
    rejectInvitation,
} from '../../services/invitations/invitationService.js'

function InvitePage() {

    const { token } = useParams()
    const { isAuthenticated, isLoading: isAuthLoading } = useAuth()
    const { refreshAccountState } = useAccount()
    const location = useLocation()
    const [invitation, setInvitation] = useState(null)
    const [isLoading, setIsLoading] = useState(true)
    const [errorMessage, setErrorMessage] = useState('')
    const [isProcessing, setIsProcessing] = useState(false)
    const [actionMessage, setActionMessage] = useState('')
    const navigate = useNavigate()

    useEffect(() => {
        let isMounted = true

        async function loadInvitation() {

            if (isAuthLoading) {
                return
            }

            if (!isAuthenticated) {
                setIsLoading(false)
                return
            }

            if (!token) {
                setErrorMessage('لینک دعوت معتبر نیست.')
                setIsLoading(false)
                return
            }

            try {
                const result = await getInvitationPreview(token)

                if (isMounted) {
                    const preview = Array.isArray(result) ? result[0] : result

                    if (!preview || !preview.invitation_valid) {
                        setErrorMessage('این دعوت‌نامه معتبر نیست یا قبلاً استفاده شده.')
                    } else {
                        setInvitation(preview)
                    }
                }
            } catch (error) {
                if (isMounted) {
                    setErrorMessage(error.message || 'بررسی دعوت‌نامه ناموفق بود.')
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false)
                }
            }
        }

        loadInvitation()

        return () => {
            isMounted = false
        }
    }, [token, isAuthenticated, isAuthLoading],)

    if (isAuthLoading) {
        return (
            <main className="invite-page">
                <section className="invite-card">
                    <p>در حال بررسی وضعیت حساب...</p>
                </section>
            </main>
        )
    }

    if (!isAuthenticated) {
        return (
            <Navigate
                to={ROUTES.LOGIN}
                state={{ from: location.pathname }}
                replace
            />
        )
    }

    async function handleAccept() {
        setIsProcessing(true)
        setActionMessage('')

        try {
            await acceptInvitation(token)
            await refreshAccountState()
            navigate(ROUTES.HOME, { replace: true })
            setActionMessage('دعوت رو پذیرفتی! دنیای دونفره‌تون آماده‌ست ♡')
        } catch (error) {
            setActionMessage(error.message || 'پذیرفتن دعوت ناموفق بود.')
        } finally {
            setIsProcessing(false)
        }
    }

    async function handleReject() {
        setIsProcessing(true)
        setActionMessage('')

        try {
            await rejectInvitation(token)
            setInvitation(null)
            setActionMessage('دعوت‌نامه رد شد.')
        } catch (error) {
            setActionMessage(error.message || 'رد کردن دعوت ناموفق بود.')
        } finally {
            setIsProcessing(false)
        }
    }

    return (
        <main className="invite-page">
            <section className="invite-card">
                <div className="auth-logo">
                    <span>♡</span>
                    <span>DUO</span>
                </div>

                {isLoading ? (
                    <div className="auth-heading">
                        <h1>دعوت به دنیای دونفره ♡</h1>
                        <p>در حال بررسی دعوت‌نامه...</p>
                    </div>
                ) : errorMessage ? (
                    <div className="auth-heading">
                        <h1>دعوت‌نامه نامعتبر است</h1>
                        <p>{errorMessage}</p>
                    </div>
                ) : (
                    <div className="auth-heading">
                        <h1>یک دعوت ویژه داری ♡</h1>

                        <p>
                            {invitation.display_name || 'یک نفر'} تو رو به دنیای دونفره خودش دعوت کرده.
                        </p>

                        {actionMessage && (
                            <p role="status">{actionMessage}</p>
                        )}

                        <div className="auth-actions">
                            <button
                                type="button"
                                className="auth-submit"
                                onClick={handleAccept}
                                disabled={isProcessing}
                            >
                                {isProcessing ? 'در حال انجام...' : 'قبول دعوت ♡'}
                            </button>

                            <button
                                type="button"
                                className="invite-reject-button"
                                onClick={handleReject}
                                disabled={isProcessing}
                            >
                                رد دعوت
                            </button>
                        </div>
                    </div>
                )}
            </section>
        </main>
    )
}

export default InvitePage