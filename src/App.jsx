import { useEffect, useRef, useState } from "react";
import NewsCard from "./components/NewsCard/NewsCard";
import MainHeader from "./components/MainHeader";
import { StatusContextProvider } from "./store/status-context";
import MainContent from "./components/MainContent";
function App() {
  const [query, setQuery] = useState("삼성");
  // 특정태그를 참조하여 전달
  // useRef
  // 렌더링이 필요하지않는 값을 참조할때 사용
  // state와 ref 차이
  // state : 1. 값이 변경될때마다 컴포넌트 재실행
  // Ref : 1. 값이 변경되어도 컴포넌트를 재실행 X
  // Dom 요소에 접근할때 사용
  const inputRef = useRef();
  function handleSearch(e) {
    e.preventDefault();
    setQuery(inputRef.current.value);
  }
  /**
   * useEffect
   * 컴포넌트가 렌더링 될때마다 특정작업을 수행
   * 모든 컴포넌트가 렌더링 된 이후 특정작업 수행
   * 의존성배열 : 빈배열 -> 처음 렌더링 될때만 실행
   * 특정 상태가 props : 해당 값이 변경될 때마다 실행
   */

  return (
    <StatusContextProvider>
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-12">
        <MainHeader handleSearch={handleSearch} inputRef={inputRef} />
        <MainContent query={query} />
      </div>
    </StatusContextProvider>
  );
}

export default App;
