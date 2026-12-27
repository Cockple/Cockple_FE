import type { NavigateFunction, NavigateOptions } from "react-router-dom";

/**
 * 주소 검색(/location/search → /location/map)을 연 폼 화면의 히스토리 위치.
 *
 * 검색/지도 페이지에서 선택을 마치고 navigate(returnPath)로 새 기록을 push하면
 * 히스토리에 [폼, 검색, 지도, 폼] 이 쌓여, 폼에서 뒤로가기 할 때 검색/지도 페이지가 다시 뜬다.
 * 그래서 검색을 연 폼의 history idx를 기억해 두었다가, 선택 후에는 그 기록까지 되돌아간 뒤
 * 선택 결과(state)를 담아 그 자리를 교체한다.
 */
let origin: { path: string; idx: number } | null = null;

export const rememberLocationOrigin = (path: string) => {
  const idx = window.history.state?.idx;
  origin = typeof idx === "number" ? { path, idx } : null;
};

export const returnFromLocationSearch = (
  navigate: NavigateFunction,
  returnPath: string,
  options?: NavigateOptions,
) => {
  const currentIdx = window.history.state?.idx;
  const target = origin;
  origin = null;

  if (
    target &&
    target.path === returnPath &&
    typeof currentIdx === "number" &&
    currentIdx > target.idx
  ) {
    window.addEventListener(
      "popstate",
      () => {
        // 라우터가 POP을 처리한 뒤, 되돌아간 폼 기록을 선택 결과로 교체한다.
        setTimeout(() => {
          navigate(returnPath, { ...options, replace: true });
        }, 0);
      },
      { once: true },
    );
    navigate(target.idx - currentIdx);
    return;
  }

  navigate(returnPath, options);
};
