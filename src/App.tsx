import { Routes, Route, Navigate } from 'react-router-dom';
import { LoginPage } from '@common/pages/LoginPage';
import { SignupPage } from '@common/pages/SignupPage';
import { AppLayout } from '@common/components/AppLayout';
import { Button } from '@common/components/Button';
import { useAppAccess } from '@common/hooks/useAuth';
import { useAuthStore } from '@common/stores/authStore';
import { useThemeStore } from '@common/stores/themeStore';

const VACCINE_APP = '/vaccine';

const shieldIcon = (size: number) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

function RequireAuth({ children }: { children: React.ReactElement }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  if (!isAuthenticated) {
    window.location.href = '/vaccine/login?redirect=' + encodeURIComponent(window.location.pathname);
    return null;
  }
  return children;
}

/** 준비 중 화면 — 기능이 생기기 전까지 이 한 장. 메뉴 띠는 기능이 들어갈 자리로 비워 둔다 */
function PlaceholderPage() {
  useAppAccess(VACCINE_APP);
  const { theme } = useThemeStore();
  const c = theme.colors;
  return (
    <AppLayout
      title="전용 백신"
      description="전용 백신 관리 — 아직 준비 중인 앱입니다."
      icon={shieldIcon(18)}
      appName="전용 백신"
      sidebarItems={[]}
      version={__APP_VERSION__}
    >
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '10px', textAlign: 'center', paddingBottom: '40px' }}>
        <span style={{ width: '56px', height: '56px', borderRadius: '12px', background: c.surfaceMuted, color: c.textSecondary, display: 'grid', placeItems: 'center', marginBottom: '6px' }}>
          {shieldIcon(26)}
        </span>
        <strong style={{ fontSize: '16px', fontWeight: 600, color: c.text }}>아직 서비스하지 않습니다</strong>
        <span style={{ fontSize: theme.fontSize.base, color: c.textSecondary, lineHeight: 1.7 }}>다른 앱은 머리 띠 오른쪽 앱 목록 단추나 포털에서 고릅니다.</span>
        <div style={{ marginTop: '8px' }}>
          <Button variant="secondary" icon="home" onClick={() => { window.location.href = '/'; }}>
            포털로 가기
          </Button>
        </div>
      </div>
    </AppLayout>
  );
}

export function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage signupUrl="/vaccine/signup" defaultRedirect="/vaccine/" />} />
      <Route path="/signup" element={<SignupPage loginUrl="/vaccine/login" />} />
      <Route path="/" element={<RequireAuth><PlaceholderPage /></RequireAuth>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
