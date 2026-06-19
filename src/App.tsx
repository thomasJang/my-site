import './App.css'

export default function App() {
  return (
    <div className="app-root">
      <header className="app-hero">
        <h1>한신대학교 AI/SW 대학전문가 특강</h1>
        <p className="subtitle">여기에 사이트 소개 문구를 넣으세요.</p>
        <div className="actions">
          <a className="primary" href="#">시작하기</a>
          <a className="ghost" href="#">문서보기</a>
        </div>
      </header>
      <main className="app-main">
        <section>
          <h2>환영합니다</h2>
          <p>이 페이지는 전면 재제작된 초기 인덱스 화면입니다.</p>
        </section>
      </main>
      <footer className="app-footer">© {new Date().getFullYear()} My Site</footer>
    </div>
  )
}
